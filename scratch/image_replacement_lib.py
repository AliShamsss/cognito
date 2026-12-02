#!/usr/bin/env python3
"""
Reusable vocabulary image validation, perceptual deduplication, normalization,
and safe external search library for Postgrad-English (M1-M6).

Enforces ORIGINAL_REQUEST.md R1-R3 and PROJECT.md contracts:
- Valid RGB JPEG, EXIF-normalized (orientation == 1)
- max(width, height) <= 800, min(width, height) >= 200, size >= 4000 bytes
- Zero 400x400 gradient monograms
- Corpus-wide 64-bit dHash duplicate prevention (dist <= 4 across orig, flipLR, rot90/180/270)
- Negative filters rejecting chess, scans, engravings, diagrams, rulers, and immodest imagery
"""

from __future__ import annotations

import io
import json
import os
import re
import ssl
import tempfile
import time
import unicodedata
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

import numpy as np
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
BUNDLE_PATH = ROOT / "data" / "vocab_bundle.js"
IMG_DIR = ROOT / "assets" / "vocab-images"

CA_BUNDLE = "/etc/ssl/cert.pem"
SSL_CTX = (
    ssl.create_default_context(cafile=CA_BUNDLE)
    if os.path.exists(CA_BUNDLE)
    else ssl.create_default_context()
)
USER_AGENT = "PostgradEnglishVocabAudit/2.0 (https://localhost; study@cognito.local)"

DHASH_DUPLICATE_THRESHOLD = 4
NCC_DUPLICATE_THRESHOLD = 0.985
MIN_DIM = 200
MAX_DIM = 800
MIN_BYTES = 4000

# Forbidden extensions / URL fragments
BAD_URL_FRAGMENTS = (
    ".svg",
    ".pdf",
    ".djvu",
    ".webm",
    ".ogv",
    ".ogg",
    ".gif",
    ".tif",
    ".tiff",
)

# Negative keywords checked with boundary awareness so legitimate words
# like "landscape" (contains "scan") or "remember" (contains "meme") are not falsely rejected.
NEGATIVE_TERMS = (
    # Chess (R3: zero chess anywhere)
    "chess",
    "chessman",
    "chessmen",
    "chessset",
    "chesspiece",
    "chesspieces",
    "chessboard",
    "chessboards",
    "chess board",
    "chess piece",
    "chess pieces",
    "chess clock",
    "chess player",
    "chess players",
    "checkerboard",
    "checkerboards",
    "king (chess)",
    "king_(chess)",
    "queen (chess)",
    "queen_(chess)",
    "knight (chess)",
    "knight_(chess)",
    "rook (chess)",
    "bishop (chess)",
    "pawn",
    "pawns",
    "checkmate",
    "stalemate",
    "schach",
    "ajedrez",
    "echecs",
    "scacchi",
    # Forbidden image types (R3)
    "woodcut",
    "woodcuts",
    "engraving",
    "engravings",
    "engraved",
    "etching",
    "etchings",
    "lithograph",
    "lithographs",
    "sketch",
    "sketches",
    "sketchbook",
    "sketching",
    "manuscript",
    "manuscripts",
    "scan",
    "scans",
    "scanned",
    "newspaper",
    "newspapers",
    "poster",
    "posters",
    "meme",
    "memes",
    "diagram",
    "diagrams",
    "diagrammatic",
    "chart",
    "charts",
    "schematic",
    "schematics",
    "flowchart",
    "flowcharts",
    "ruler",
    "rulers",
    "scale bar",
    "scale_bar",
    "monogram",
    "monograms",
    "infographic",
    "infographics",
    "parchment",
    "caricature",
    "caricatures",
    "playbill",
    "playbills",
    "broadside",
    "herbarium",
    "coat of arms",
    "coat_of_arms",
    "coats of arms",
    "book cover",
    "book_cover",
    "drop cap",
    "drop_cap",
    "screenshot",
    "screenshots",
    "sheet music",
    # Modesty (R3)
    "bikini",
    "bikinis",
    "swimwear",
    "swimsuit",
    "swimsuits",
    "lingerie",
    "nude",
    "nudity",
    "naked",
    "boudoir",
    "erotic",
    "underwear",
    "corset",
    "pin-up",
    "glamour",
)

_NEGATIVE_PATTERN_PARTS = [
    re.escape(t) for t in sorted(NEGATIVE_TERMS, key=len, reverse=True)
] + [r"chess[a-z]*"]

_NEGATIVE_REGEX = re.compile(
    r"(?<![a-z0-9])(?:" + "|".join(_NEGATIVE_PATTERN_PARTS) + r")(?![a-z0-9])",
    re.IGNORECASE,
)

# Monogram gradient top-row colors from scripts/compile_full_vocab.py
_MONOGRAM_TOP_COLORS = (
    (72, 46, 160),
    (10, 84, 164),
    (180, 85, 25),
)


def load_vocab(bundle_path: str | Path = BUNDLE_PATH) -> list[dict[str, Any]]:
    """Load all 1,147 vocabulary entries from data/vocab_bundle.js."""
    p = Path(bundle_path)
    text = p.read_text(encoding="utf-8")
    start = text.find("[")
    end = text.rfind("]")
    if start == -1 or end == -1 or end <= start:
        raise ValueError(f"Could not locate JSON array in {p}")
    data = json.loads(text[start : end + 1])
    if not isinstance(data, list):
        raise ValueError(f"Expected JSON list in {p}, got {type(data).__name__}")
    return data


def to_rgb_white_bg(im: Image.Image) -> Image.Image:
    """
    Convert an image to RGB, compositing any alpha channel (RGBA, LA, PA, RGBa)
    or palette/scalar transparency ("transparency" in im.info) onto an opaque
    white (255, 255, 255) background via Image.alpha_composite.
    """
    if im.mode in ("RGBA", "LA", "PA", "RGBa") or (
        im.mode in ("P", "L", "RGB") and "transparency" in im.info
    ):
        rgba = im if im.mode == "RGBA" else im.convert("RGBA")
        white_bg = Image.new("RGBA", rgba.size, (255, 255, 255, 255))
        return Image.alpha_composite(white_bg, rgba).convert("RGB")
    if im.mode == "RGB":
        return im.copy()
    return im.convert("RGB")


def is_monogram_placeholder(im: Image.Image) -> bool:
    """Detect 400x400 compile_full_vocab.py gradient monogram placeholders."""
    if im.size != (400, 400):
        return False
    rgb = to_rgb_white_bg(im)
    p0 = rgb.getpixel((10, 4))
    p1 = rgb.getpixel((200, 4))
    p2 = rgb.getpixel((389, 4))
    flat_row = (
        max(abs(p0[0] - p1[0]), abs(p0[1] - p1[1]), abs(p0[2] - p1[2])) <= 3
        and max(abs(p0[0] - p2[0]), abs(p0[1] - p2[1]), abs(p0[2] - p2[2])) <= 3
    )
    if not flat_row:
        return False
    for target in _MONOGRAM_TOP_COLORS:
        if all(abs(p0[c] - target[c]) <= 8 for c in range(3)):
            return True
    return False


def _dhash64_gray(gray_img: Image.Image) -> int:
    arr = np.asarray(gray_img.resize((9, 8), Image.Resampling.LANCZOS), dtype=np.int16)
    bits = (arr[:, 1:] > arr[:, :-1]).reshape(-1)
    val = 0
    for b in bits:
        val = (val << 1) | int(bool(b))
    return val


def compute_dhash_variants(img: Image.Image | str | Path) -> dict[str, int]:
    """
    Compute 64-bit dHash and geometric variants (orig, flipLR, rot90, rot180, rot270)
    using numpy + PIL after EXIF orientation and white-bg RGB normalization.
    """
    if isinstance(img, (str, Path)):
        with Image.open(img) as opened:
            opened.load()
            return compute_dhash_variants(opened)

    normalized = to_rgb_white_bg(ImageOps.exif_transpose(img)).convert("L")
    return {
        "orig": _dhash64_gray(normalized),
        "flipLR": _dhash64_gray(normalized.transpose(Image.Transpose.FLIP_LEFT_RIGHT)),
        "rot90": _dhash64_gray(normalized.transpose(Image.Transpose.ROTATE_90)),
        "rot180": _dhash64_gray(normalized.transpose(Image.Transpose.ROTATE_180)),
        "rot270": _dhash64_gray(normalized.transpose(Image.Transpose.ROTATE_270)),
    }


def hamming_distance(h1: int, h2: int) -> int:
    """Bit-count Hamming distance between two 64-bit integer hashes."""
    return (int(h1) ^ int(h2)).bit_count()


def min_variant_distance(
    variants_a: dict[str, int] | int, variants_b: dict[str, int] | int
) -> tuple[int, str]:
    """Return (min_hamming_distance, transform_label) across orientation variants."""
    va = {"orig": variants_a} if isinstance(variants_a, int) else variants_a
    vb = {"orig": variants_b} if isinstance(variants_b, int) else variants_b

    best_dist = 65
    best_label = "orig"
    # Check orig of A against all variants of B, and orig of B against all variants of A
    a_orig = va["orig"]
    for label, b_hash in vb.items():
        d = hamming_distance(a_orig, b_hash)
        if d < best_dist:
            best_dist = d
            best_label = label
    b_orig = vb["orig"]
    for label, a_hash in va.items():
        d = hamming_distance(a_hash, b_orig)
        if d < best_dist:
            best_dist = d
            best_label = label
    return best_dist, best_label


def build_corpus_hash_index(
    exclude_id: str | None = None,
    img_dir: str | Path = IMG_DIR,
    vocab: list[dict[str, Any]] | None = None,
) -> dict[str, dict[str, int]]:
    """
    Build {vocab_id: dhash_variants_dict} across all current corpus images.
    If vocab is None and img_dir == IMG_DIR, loads vocab_bundle.js to index all 1,147 IDs;
    otherwise indexes vocab IDs (if provided) or *.jpg files in img_dir.
    """
    dir_path = Path(img_dir)
    if vocab is None and dir_path.resolve() == IMG_DIR.resolve() and BUNDLE_PATH.exists():
        vocab = load_vocab(BUNDLE_PATH)

    if vocab is not None:
        ids = [item["id"] for item in vocab]
    else:
        ids = sorted(p.stem for p in dir_path.glob("*.jpg"))

    index: dict[str, dict[str, int]] = {}
    for wid in ids:
        if exclude_id is not None and wid == exclude_id:
            continue
        fpath = dir_path / f"{wid}.jpg"
        if not fpath.is_file():
            continue
        try:
            with Image.open(fpath) as im:
                im.load()
                index[wid] = compute_dhash_variants(im)
        except Exception:
            continue
    return index


def find_dhash_duplicate(
    candidate_variants: dict[str, int] | int,
    hash_index: dict[str, dict[str, int] | int],
    exclude_id: str | None = None,
    max_dist: int = DHASH_DUPLICATE_THRESHOLD,
) -> tuple[str, int, str] | None:
    """Return (matching_id, distance, variant_label) if distance <= max_dist, else None."""
    best: tuple[str, int, str] | None = None
    for other_id, other_variants in hash_index.items():
        if exclude_id is not None and other_id == exclude_id:
            continue
        dist, label = min_variant_distance(candidate_variants, other_variants)
        if dist <= max_dist:
            if best is None or dist < best[1]:
                best = (other_id, dist, label)
    return best


def _rgb_ncc16_vec(rgb_img: Image.Image) -> np.ndarray:
    arr = np.asarray(
        rgb_img.resize((16, 16), Image.Resampling.LANCZOS), dtype=np.float32
    ).reshape(-1)
    arr = arr - arr.mean()
    norm = float(np.linalg.norm(arr))
    if norm <= 1e-8:
        return np.zeros_like(arr)
    return arr / norm


def compute_rgb_ncc_variants(img: Image.Image | str | Path) -> dict[str, np.ndarray]:
    """
    Compute zero-mean L2-normalized 16x16 RGB vectors across geometric variants
    (orig, flipLR, rot90, rot180, rot270) after EXIF + white-bg RGB normalization.
    """
    if isinstance(img, (str, Path)):
        with Image.open(img) as opened:
            opened.load()
            return compute_rgb_ncc_variants(opened)

    rgb = to_rgb_white_bg(ImageOps.exif_transpose(img))
    return {
        "orig": _rgb_ncc16_vec(rgb),
        "flipLR": _rgb_ncc16_vec(rgb.transpose(Image.Transpose.FLIP_LEFT_RIGHT)),
        "rot90": _rgb_ncc16_vec(rgb.transpose(Image.Transpose.ROTATE_90)),
        "rot180": _rgb_ncc16_vec(rgb.transpose(Image.Transpose.ROTATE_180)),
        "rot270": _rgb_ncc16_vec(rgb.transpose(Image.Transpose.ROTATE_270)),
    }


def max_variant_ncc(
    variants_a: dict[str, np.ndarray] | np.ndarray,
    variants_b: dict[str, np.ndarray] | np.ndarray,
) -> tuple[float, str]:
    """Return (max_ncc, transform_label) across orientation variants."""
    va = {"orig": variants_a} if isinstance(variants_a, np.ndarray) else variants_a
    vb = {"orig": variants_b} if isinstance(variants_b, np.ndarray) else variants_b

    best_ncc = -1.0
    best_label = "orig"
    a_orig = va["orig"]
    for label, b_vec in vb.items():
        score = float(np.dot(a_orig, b_vec))
        if score > best_ncc:
            best_ncc = score
            best_label = label
    b_orig = vb["orig"]
    for label, a_vec in va.items():
        score = float(np.dot(a_vec, b_orig))
        if score > best_ncc:
            best_ncc = score
            best_label = label
    return best_ncc, best_label


def find_ncc_duplicate(
    candidate_variants: dict[str, np.ndarray] | np.ndarray,
    ncc_index: dict[str, dict[str, np.ndarray] | np.ndarray],
    exclude_id: str | None = None,
    min_ncc: float = NCC_DUPLICATE_THRESHOLD,
) -> tuple[str, float, str] | None:
    """Return (matching_id, ncc, variant_label) if ncc >= min_ncc, else None."""
    best: tuple[str, float, str] | None = None
    for other_id, other_variants in ncc_index.items():
        if exclude_id is not None and other_id == exclude_id:
            continue
        score, label = max_variant_ncc(candidate_variants, other_variants)
        if score >= min_ncc:
            if best is None or score > best[1]:
                best = (other_id, score, label)
    return best


def _strip_accents(text: str) -> str:
    decomposed = unicodedata.normalize("NFKD", text)
    return "".join(ch for ch in decomposed if unicodedata.category(ch) != "Mn")


def is_allowed_candidate(
    title: str = "",
    url: str = "",
    description: str = "",
    categories: list[str] | tuple[str, ...] | str | None = None,
) -> tuple[bool, str | None]:
    """
    Check whether a candidate image passes chess/forbidden/modesty negative filters.
    Returns (True, None) if clean, or (False, reason) if rejected.
    """
    raw_url = str(url or "")
    unquoted_url = urllib.parse.unquote(urllib.parse.unquote(raw_url))
    url_low = unquoted_url.lower().split("?")[0]
    for ext in BAD_URL_FRAGMENTS:
        if url_low.endswith(ext) or ext in url_low:
            return False, f"forbidden_format:{ext}"

    if isinstance(categories, (list, tuple)):
        cat_str = " | ".join(str(c) for c in categories)
    else:
        cat_str = str(categories or "")

    # Unquote URL, strip accents/diacritics (e.g. Échecs -> Echecs), split CamelCase,
    # and separate underscores/slashes/hyphens for boundary-aware token matching.
    raw_blob = " ".join([str(title or ""), raw_url, unquoted_url, str(description or ""), cat_str])
    ascii_blob = _strip_accents(raw_blob)
    camel_blob = re.sub(r"([a-z0-9])([A-Z])", r"\1 \2", ascii_blob)
    camel_blob = re.sub(r"([A-Z]+)([A-Z][a-z])", r"\1 \2", camel_blob)
    normalized_blob = re.sub(r"[_\-/]+", " ", camel_blob)

    for text in (raw_blob, normalized_blob):
        m = _NEGATIVE_REGEX.search(text)
        if m:
            return False, f"negative_keyword:{m.group(0).lower()}"

    return True, None


def _http_get_bytes(url: str, timeout: int = 20, retries: int = 3) -> bytes:
    last_err: Exception | None = None
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(req, timeout=timeout, context=SSL_CTX) as resp:
                return resp.read()
        except Exception as exc:
            last_err = exc
            if "429" in str(exc):
                time.sleep(2.5 * (attempt + 1))
            else:
                time.sleep(0.5 * (attempt + 1))
    raise RuntimeError(f"GET failed for {url}: {last_err}") from last_err


def _http_get_json(url: str, timeout: int = 20) -> dict[str, Any]:
    raw = _http_get_bytes(url, timeout=timeout)
    return json.loads(raw.decode("utf-8"))


def download_image_bytes(url: str, timeout: int = 20) -> bytes:
    """Download raw image bytes via urllib + /etc/ssl/cert.pem."""
    return _http_get_bytes(url, timeout=timeout)


def _strip_html(raw: str) -> str:
    return re.sub(r"<[^>]+>", " ", raw or "").strip()


def _fetch_commons_file_metadata(filename: str) -> dict[str, str]:
    """Fetch Commons imageinfo extmetadata for File:{filename}, returning {} on miss/error."""
    if not filename:
        return {}
    file_title = filename if filename.startswith("File:") else f"File:{filename}"
    params = urllib.parse.urlencode(
        {
            "action": "query",
            "titles": file_title,
            "prop": "imageinfo",
            "iiprop": "url|mime|extmetadata",
            "format": "json",
        }
    )
    url = f"https://commons.wikimedia.org/w/api.php?{params}"
    try:
        data = _http_get_json(url)
    except Exception:
        return {}
    pages = (data.get("query") or {}).get("pages") or {}
    for page in pages.values():
        if "missing" in page:
            continue
        infos = page.get("imageinfo") or []
        if not infos:
            continue
        info = infos[0]
        meta = info.get("extmetadata") or {}
        return {
            "url": str(info.get("url") or ""),
            "mime": str(info.get("mime") or "").lower(),
            "description": _strip_html((meta.get("ImageDescription") or {}).get("value", "")),
            "object_name": _strip_html((meta.get("ObjectName") or {}).get("value", "")),
            "categories": _strip_html((meta.get("Categories") or {}).get("value", "")),
        }
    return {}


def search_wikimedia_commons(query: str, limit: int = 10) -> list[dict[str, Any]]:
    """
    Search Wikimedia Commons bitmap files, filtering out chess/forbidden/modesty hits
    and non-photo formats.
    """
    fetch_limit = min(50, max(limit * 3, 15))
    params = urllib.parse.urlencode(
        {
            "action": "query",
            "generator": "search",
            "gsrnamespace": "6",
            "gsrsearch": f"{query} filetype:bitmap",
            "gsrlimit": str(fetch_limit),
            "prop": "imageinfo",
            "iiprop": "url|size|mime|extmetadata",
            "iiurlwidth": "800",
            "format": "json",
        }
    )
    url = f"https://commons.wikimedia.org/w/api.php?{params}"
    data = _http_get_json(url)
    pages = (data.get("query") or {}).get("pages") or {}
    results: list[dict[str, Any]] = []

    for page in sorted(pages.values(), key=lambda p: p.get("index", 9999)):
        title = page.get("title", "")
        infos = page.get("imageinfo") or []
        if not infos:
            continue
        info = infos[0]
        mime = (info.get("mime") or "").lower()
        if mime not in ("image/jpeg", "image/jpg", "image/png", "image/webp"):
            continue
        w = int(info.get("width") or 0)
        h = int(info.get("height") or 0)
        if w < MIN_DIM or h < MIN_DIM:
            continue

        img_url = info.get("thumburl") or info.get("url") or ""
        orig_url = info.get("url") or img_url
        meta = info.get("extmetadata") or {}
        desc = _strip_html((meta.get("ImageDescription") or {}).get("value", ""))
        obj_name = _strip_html((meta.get("ObjectName") or {}).get("value", ""))
        cats = _strip_html((meta.get("Categories") or {}).get("value", ""))

        ok, _ = is_allowed_candidate(
            title=f"{title} {obj_name}",
            url=orig_url,
            description=desc,
            categories=cats,
        )
        if not ok:
            continue

        results.append(
            {
                "source": "wikimedia_commons",
                "title": title,
                "url": img_url,
                "original_url": orig_url,
                "width": int(info.get("thumbwidth") or w),
                "height": int(info.get("thumbheight") or h),
                "mime": mime,
                "description": desc,
                "categories": cats,
            }
        )
        if len(results) >= limit:
            break
    return results


def search_wikipedia_pageimage(title: str) -> dict[str, Any] | None:
    """
    Fetch the lead pageimage thumbnail (<=800px) for an English Wikipedia article title,
    verifying article categories and Commons file extmetadata against chess/forbidden/modesty hits.
    """
    params = urllib.parse.urlencode(
        {
            "action": "query",
            "titles": title,
            "redirects": "1",
            "prop": "pageimages|extracts|categories",
            "piprop": "thumbnail|name",
            "pithumbsize": "800",
            "cllimit": "max",
            "exintro": "1",
            "explaintext": "1",
            "exchars": "300",
            "format": "json",
        }
    )
    url = f"https://en.wikipedia.org/w/api.php?{params}"
    data = _http_get_json(url)
    pages = (data.get("query") or {}).get("pages") or {}
    for page in pages.values():
        if "missing" in page:
            continue
        thumb = page.get("thumbnail") or {}
        src = thumb.get("source")
        if not src:
            continue
        w = int(thumb.get("width") or 0)
        h = int(thumb.get("height") or 0)
        if w < MIN_DIM or h < MIN_DIM:
            continue
        page_title = page.get("title", title)
        pageimage_name = page.get("pageimage", "")
        extract = page.get("extract", "")
        page_cats = [
            c.get("title", "")
            for c in (page.get("categories") or [])
            if isinstance(c, dict) and c.get("title")
        ]
        ok, _ = is_allowed_candidate(
            title=f"{page_title} {pageimage_name}",
            url=src,
            description=extract,
            categories=page_cats,
        )
        if not ok:
            return None

        commons_meta = _fetch_commons_file_metadata(pageimage_name)
        if commons_meta:
            c_mime = commons_meta.get("mime", "")
            if c_mime and c_mime not in ("image/jpeg", "image/jpg", "image/png", "image/webp"):
                return None
            ok_commons, _ = is_allowed_candidate(
                title=f"{page_title} {pageimage_name} {commons_meta.get('object_name', '')}",
                url=commons_meta.get("url") or src,
                description=f"{extract} {commons_meta.get('description', '')}".strip(),
                categories=page_cats + ([commons_meta["categories"]] if commons_meta.get("categories") else []),
            )
            if not ok_commons:
                return None

        return {
            "source": "wikipedia_pageimage",
            "title": page_title,
            "pageimage": pageimage_name,
            "url": src,
            "width": w,
            "height": h,
            "description": extract,
            "categories": page_cats,
        }
    return None


def search_openverse(query: str, limit: int = 10) -> list[dict[str, Any]]:
    """Search Openverse CC-licensed images with negative chess/forbidden/modesty filtering."""
    fetch_limit = min(50, max(limit * 2, 15))
    params = urllib.parse.urlencode(
        {
            "q": query,
            "page_size": str(fetch_limit),
            "mature": "false",
        }
    )
    url = f"https://api.openverse.org/v1/images/?{params}"
    data = _http_get_json(url)
    results: list[dict[str, Any]] = []
    for item in data.get("results") or []:
        img_url = item.get("url") or ""
        thumb_url = item.get("thumbnail") or img_url
        if not img_url:
            continue
        w = int(item.get("width") or 0)
        h = int(item.get("height") or 0)
        if (w and w < MIN_DIM) or (h and h < MIN_DIM):
            continue
        tags = [t.get("name", "") for t in (item.get("tags") or []) if isinstance(t, dict)]
        ok, _ = is_allowed_candidate(
            title=item.get("title", ""),
            url=img_url,
            description=item.get("attribution", ""),
            categories=tags + ([item.get("category")] if item.get("category") else []),
        )
        if not ok:
            continue
        results.append(
            {
                "source": "openverse",
                "title": item.get("title", ""),
                "url": img_url,
                "thumbnail": thumb_url,
                "width": w,
                "height": h,
                "license": item.get("license", ""),
                "tags": tags,
            }
        )
        if len(results) >= limit:
            break
    return results


def search_nasa(query: str, limit: int = 10) -> list[dict[str, Any]]:
    """Search NASA Image and Video Library with negative filtering."""
    params = urllib.parse.urlencode(
        {
            "q": query,
            "media_type": "image",
            "page_size": str(min(50, max(limit * 2, 15))),
        }
    )
    url = f"https://images-api.nasa.gov/search?{params}"
    data = _http_get_json(url)
    items = ((data.get("collection") or {}).get("items")) or []
    results: list[dict[str, Any]] = []
    for item in items:
        meta_list = item.get("data") or []
        links = item.get("links") or []
        if not meta_list or not links:
            continue
        meta = meta_list[0]
        img_url = next(
            (lnk.get("href") for lnk in links if lnk.get("rel") == "preview" and lnk.get("href")),
            links[0].get("href", ""),
        )
        if not img_url:
            continue
        keywords = meta.get("keywords") or []
        title = meta.get("title", "")
        desc = meta.get("description", "")
        ok, _ = is_allowed_candidate(
            title=title,
            url=img_url,
            description=desc,
            categories=keywords,
        )
        if not ok:
            continue
        results.append(
            {
                "source": "nasa",
                "title": title,
                "url": img_url,
                "description": desc,
                "keywords": keywords,
                "nasa_id": meta.get("nasa_id", ""),
            }
        )
        if len(results) >= limit:
            break
    return results


def validate_and_save_image(
    raw_bytes_or_path: bytes | bytearray | str | Path,
    vocab_id: str,
    hash_index: dict[str, dict[str, int]] | None = None,
    out_dir: str | Path = IMG_DIR,
    max_dhash_dist: int = DHASH_DUPLICATE_THRESHOLD,
) -> dict[str, Any]:
    """
    Validate, EXIF-normalize, convert to RGB (compositing transparency onto white),
    resize <= 800px, reject monograms/small/duplicates, and atomically write JPEG
    (quality=90) to {out_dir}/{vocab_id}.jpg.
    """
    if not vocab_id or not re.fullmatch(r"[a-z0-9_-]+", vocab_id):
        raise ValueError(f"Invalid vocab_id: {vocab_id!r}")

    if isinstance(raw_bytes_or_path, (bytes, bytearray)):
        raw_stream: Any = io.BytesIO(raw_bytes_or_path)
    elif isinstance(raw_bytes_or_path, (str, Path)):
        raw_stream = Path(raw_bytes_or_path)
    else:
        raise TypeError(f"Unsupported raw_bytes_or_path type: {type(raw_bytes_or_path).__name__}")

    with Image.open(raw_stream) as opened:
        opened.load()
        im = ImageOps.exif_transpose(opened)
        if is_monogram_placeholder(im):
            raise ValueError(f"Rejected monogram placeholder for {vocab_id}")
        rgb = to_rgb_white_bg(im)

    rgb.thumbnail((MAX_DIM, MAX_DIM), Image.Resampling.LANCZOS)
    w, h = rgb.size
    if min(w, h) < MIN_DIM:
        raise ValueError(
            f"Image too small for {vocab_id}: {w}x{h} (min dimension must be >= {MIN_DIM})"
        )
    if max(w, h) > MAX_DIM:
        raise ValueError(f"Image exceeds max dimension {MAX_DIM} for {vocab_id}: {w}x{h}")

    if hash_index is None:
        hash_index = build_corpus_hash_index(exclude_id=vocab_id, img_dir=out_dir)

    candidate_variants = compute_dhash_variants(rgb)
    dup = find_dhash_duplicate(
        candidate_variants,
        hash_index,
        exclude_id=vocab_id,
        max_dist=max_dhash_dist,
    )
    if dup is not None:
        other_id, dist, variant = dup
        raise ValueError(
            f"Perceptual duplicate rejected for {vocab_id}: matches {other_id!r} "
            f"(dHash dist={dist}, variant={variant})"
        )

    buf = io.BytesIO()
    rgb.save(buf, format="JPEG", quality=90, optimize=True)
    jpeg_bytes = buf.getvalue()
    if len(jpeg_bytes) < MIN_BYTES:
        raise ValueError(
            f"Encoded JPEG too small for {vocab_id}: {len(jpeg_bytes)} bytes (< {MIN_BYTES})"
        )

    # Re-check post-JPEG compression hashes before writing
    with Image.open(io.BytesIO(jpeg_bytes)) as encoded_im:
        encoded_im.load()
        saved_variants = compute_dhash_variants(encoded_im)

    dup_post = find_dhash_duplicate(
        saved_variants,
        hash_index,
        exclude_id=vocab_id,
        max_dist=max_dhash_dist,
    )
    if dup_post is not None:
        other_id, dist, variant = dup_post
        raise ValueError(
            f"Post-JPEG duplicate rejected for {vocab_id}: matches {other_id!r} "
            f"(dHash dist={dist}, variant={variant})"
        )

    target_dir = Path(out_dir)
    target_dir.mkdir(parents=True, exist_ok=True)
    dst_path = target_dir / f"{vocab_id}.jpg"

    fd, tmp_name = tempfile.mkstemp(prefix=f".{vocab_id}.", suffix=".tmp.jpg", dir=str(target_dir))
    try:
        with os.fdopen(fd, "wb") as f:
            f.write(jpeg_bytes)
            f.flush()
            os.fsync(f.fileno())
        os.chmod(tmp_name, 0o644)
        os.replace(tmp_name, dst_path)
    except Exception:
        if os.path.exists(tmp_name):
            os.unlink(tmp_name)
        raise

    hash_index[vocab_id] = saved_variants
    return {
        "id": vocab_id,
        "path": str(dst_path),
        "width": w,
        "height": h,
        "bytes": len(jpeg_bytes),
        "dhash": saved_variants["orig"],
        "dhash_variants": saved_variants,
    }
