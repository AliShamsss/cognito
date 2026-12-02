#!/usr/local/bin/python3
"""
AI Vocabulary Image Queue, Concrete Scene Prompt Builder, Multi-Provider AI Generator,
and Instant + Periodic Background Worker for Postgrad-English.

Guarantees:
- Thread-safe + atomic persistence in scratch/ai_image_queue.json
- Concrete, tangible real-world photography prompts (zero chess, zero text/diagrams, modest attire)
- Primary instant generation via FLUX.1-schnell, fallback to SD-3.5-Large-Turbo and AI Horde
- Full validation & corpus-wide dHash deduplication via scratch/image_replacement_lib.py
- Automatic detection of externally applied images (e.g. via process_ai_image_queue.py --apply)
"""

from __future__ import annotations

import fcntl
import hashlib
import io
import json
import os
import random
import re
import ssl
import sys
import tempfile
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any, Callable

ROOT = Path(__file__).resolve().parent.parent
SCRATCH_DIR = ROOT / "scratch"
DEFAULT_BUNDLE_PATH = ROOT / "data" / "vocab_bundle.js"
DEFAULT_IMG_DIR = ROOT / "assets" / "vocab-images"
DEFAULT_QUEUE_PATH = SCRATCH_DIR / "ai_image_queue.json"

if str(SCRATCH_DIR) not in sys.path:
    sys.path.insert(0, str(SCRATCH_DIR))

import image_replacement_lib as img_lib  # noqa: E402

CA_BUNDLE = "/etc/ssl/cert.pem"
SSL_CTX = (
    ssl.create_default_context(cafile=CA_BUNDLE)
    if os.path.exists(CA_BUNDLE)
    else ssl.create_default_context()
)
HTTP_UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) PostgradEnglishAI/1.0"

NEGATIVE_PROMPT_DEFAULT = (
    "chess, chessboard, chess piece, pawn, king, queen, rook, bishop, knight, checker, board game, "
    "text, letters, words, typography, watermark, logo, caption, subtitle, label, sign, poster, "
    "book page, newspaper, diagram, chart, graph, schematic, infographic, cartoon, meme, sketch, "
    "engraving, woodcut, monochrome icon, nude, nudity, swimwear, bikini, lingerie, blurry, deformed"
)

# Varied real-world photography styles so repeat clicks produce genuinely distinct tangible scenes
_SCENE_VARIATIONS = (
    "Candid natural-light DSLR photograph, 50mm lens, shallow depth of field, authentic everyday setting",
    "Crisp editorial documentary photograph, warm golden-hour daylight, clear real-world action and context",
    "High-detail close-up real-world photograph in a bright tangible environment, cinematic natural lighting",
    "Clear wide-angle real-life photograph showing concrete physical interaction in a realistic setting",
    "Vibrant National Geographic style real-world photograph, sharp focus on tangible subject, natural colors",
)

_CHESS_SANITIZE_RE = re.compile(
    r"\b(?:chess(?:board|men|man|piece|pieces)?|checkmate|stalemate|pawn|pawns|checkerboard)\b",
    re.IGNORECASE,
)


def _now_ms() -> int:
    return int(time.time() * 1000)


def _sha256_path(path: Path) -> str | None:
    if not path.is_file():
        return None
    h = hashlib.sha256()
    try:
        with open(path, "rb") as f:
            for chunk in iter(lambda: f.read(65536), b""):
                h.update(chunk)
        return h.hexdigest()
    except OSError:
        return None


def _sanitize_scene_text(text: str) -> str:
    if not text:
        return ""
    cleaned = _CHESS_SANITIZE_RE.sub("competition", str(text))
    cleaned = re.sub(r"<[^>]+>", " ", cleaned)
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    return cleaned


def build_ai_scene_prompt(entry: dict[str, Any], attempt_num: int = 1) -> str:
    """
    Build a concrete, tangible, zero-chess, text-free real-world photographic prompt
    that visually conveys the exact English definition and example context of `entry`.
    Note: Avoids mentioning forbidden objects in the positive prompt so T5/CLIP encoders
    never attend to them.
    """
    word = _sanitize_scene_text(entry.get("word", ""))
    pos = _sanitize_scene_text(entry.get("pos", ""))
    def_en = _sanitize_scene_text(entry.get("defEn", ""))
    examples = entry.get("examples") or []
    ex_en = ""
    if isinstance(examples, list) and examples:
        pick_idx = (max(1, attempt_num) - 1) % len(examples)
        picked_ex = examples[pick_idx]
        if isinstance(picked_ex, dict):
            ex_en = _sanitize_scene_text(picked_ex.get("en", ""))

    style = _SCENE_VARIATIONS[(max(1, attempt_num) - 1) % len(_SCENE_VARIATIONS)]
    scene_clause = f" Visual real-world scene depicting: '{ex_en}'." if ex_en else ""

    prompt = (
        f"{style}. Memorable, crystal-clear visual illustration of the English vocabulary word "
        f"'{word}' ({pos}), meaning: {def_en}.{scene_clause} "
        f"Depict a specific, unmistakable concrete action, expressive human gesture, or tangible "
        f"real-world object that immediately communicates '{word}' at a glance, with modest attire "
        f"and clean unlabelled surfaces with zero written letters."
    )
    return prompt


def _gradio_space_generate(
    space_base_url: str,
    data_payload: list[Any],
    timeout_sec: float = 45.0,
) -> bytes:
    """Invoke a Gradio 5 `/gradio_api/call/infer` endpoint and download the generated image bytes."""
    call_url = f"{space_base_url.rstrip('/')}/gradio_api/call/infer"
    body = json.dumps({"data": data_payload}).encode("utf-8")
    headers = {"Content-Type": "application/json", "User-Agent": HTTP_UA}
    hf_tok = os.environ.get("HF_TOKEN") or os.environ.get("HUGGINGFACE_TOKEN")
    if hf_tok:
        headers["Authorization"] = f"Bearer {hf_tok}"

    req = urllib.request.Request(call_url, data=body, headers=headers, method="POST")
    with urllib.request.urlopen(req, timeout=15, context=SSL_CTX) as resp:
        call_info = json.loads(resp.read().decode("utf-8"))

    event_id = call_info.get("event_id")
    if not event_id:
        raise RuntimeError(f"Missing event_id from {call_url}: {call_info}")

    stream_url = f"{call_url}/{event_id}"
    stream_headers = {"User-Agent": HTTP_UA}
    if hf_tok:
        stream_headers["Authorization"] = f"Bearer {hf_tok}"
    stream_req = urllib.request.Request(stream_url, headers=stream_headers)
    with urllib.request.urlopen(stream_req, timeout=timeout_sec, context=SSL_CTX) as resp:
        raw_sse = resp.read().decode("utf-8", "replace")

    file_url = None
    last_error = None
    current_event = ""
    for line in raw_sse.splitlines():
        if line.startswith("event:"):
            current_event = line.split(":", 1)[1].strip()
        elif line.startswith("data:"):
            data_str = line.split(":", 1)[1].strip()
            if current_event == "error":
                last_error = data_str
            elif current_event == "complete":
                parsed = json.loads(data_str)
                if isinstance(parsed, list) and parsed:
                    first = parsed[0]
                    if isinstance(first, dict):
                        if first.get("url"):
                            file_url = first["url"]
                        elif first.get("path"):
                            file_url = (
                                f"{space_base_url.rstrip('/')}/gradio_api/file={first['path']}"
                            )

    if not file_url:
        raise RuntimeError(
            f"Gradio generation did not return an image URL (error={last_error!r})"
        )

    dl_req = urllib.request.Request(file_url, headers=stream_headers)
    with urllib.request.urlopen(dl_req, timeout=25, context=SSL_CTX) as dl_resp:
        img_bytes = dl_resp.read()

    if len(img_bytes) < 4000:
        raise RuntimeError(f"Downloaded image too small ({len(img_bytes)} bytes)")
    return img_bytes


def _sleep_with_abort(seconds: float, abort_check: Callable[[], bool] | None = None) -> None:
    deadline = time.time() + max(0.0, seconds)
    while time.time() < deadline:
        if abort_check and abort_check():
            raise InterruptedError("AI generation aborted (cancelled or externally completed)")
        time.sleep(min(0.35, max(0.05, deadline - time.time())))


def _pollinations_flux_generate(
    prompt: str,
    seed: int,
    abort_check: Callable[[], bool] | None = None,
    timeout_sec: float = 35.0,
) -> bytes:
    """
    Fast keyless FLUX generator via Pollinations (~4-6s per 768x768 image).
    Handles transient 502/503 and anonymous 45s per-IP cooldown cleanly (with abort_check),
    and crops the bottom 40px margin so any corner attribution strip is 100% removed.
    """
    from PIL import Image

    compact_prompt = prompt[:900]
    encoded = urllib.parse.quote(compact_prompt, safe="")
    url = (
        f"https://image.pollinations.ai/prompt/{encoded}"
        f"?width=768&height=768&seed={int(seed)}&nologo=true&model=flux"
    )
    headers = {"User-Agent": HTTP_UA}
    poll_key = os.environ.get("POLLINATIONS_API_KEY")
    if poll_key:
        headers["Authorization"] = f"Bearer {poll_key}"

    raw_bytes: bytes | None = None
    last_exc: Exception | None = None

    for attempt in range(2):
        if abort_check and abort_check():
            raise InterruptedError("AI generation aborted before Pollinations call")
        req = urllib.request.Request(url, headers=headers)
        try:
            with urllib.request.urlopen(req, timeout=timeout_sec, context=SSL_CTX) as resp:
                ct = (resp.headers.get("Content-Type") or "").lower()
                body = resp.read()
            if "image" not in ct and len(body) < 4000:
                raise RuntimeError(f"Pollinations non-image response (ct={ct!r}, len={len(body)})")
            raw_bytes = body
            break
        except urllib.error.HTTPError as err:
            err_body = ""
            try:
                err_body = err.read().decode("utf-8", "replace")
            finally:
                err.close()
            last_exc = RuntimeError(f"HTTP {err.code}: {err_body[:180]}")
            if attempt == 0 and err.code in (402, 429):
                m = re.search(r"Retry after\s+(\d+)\s*s", err_body, re.IGNORECASE)
                wait_s = float(m.group(1)) + 1.5 if m else 20.0
                if wait_s <= 52.0:
                    _sleep_with_abort(wait_s, abort_check)
                    continue
            elif attempt == 0 and err.code in (500, 502, 503, 504):
                _sleep_with_abort(2.0, abort_check)
                continue
            raise last_exc from err
        except Exception as exc:
            last_exc = exc
            if attempt == 0:
                _sleep_with_abort(1.5, abort_check)
                continue
            raise

    if not raw_bytes:
        raise RuntimeError(f"Pollinations returned empty payload ({last_exc})")

    # Strip bottom 5.2% margin (square crop) so any anonymous corner watermark is eliminated
    with Image.open(io.BytesIO(raw_bytes)) as im:
        rgb = im.convert("RGB")
        w, h = rgb.size
        if w < 384 or h < 384:
            raise RuntimeError(f"Pollinations image too small: {w}x{h}")
        trim_b = max(24, int(round(h * 0.055)))
        side = min(w, h - trim_b)
        left = max(0, (w - side) // 2)
        cropped = rgb.crop((left, 0, left + side, side))
        out_buf = io.BytesIO()
        cropped.save(out_buf, format="JPEG", quality=93)
        return out_buf.getvalue()


def _aihorde_generate(
    prompt: str,
    negative_prompt: str = NEGATIVE_PROMPT_DEFAULT,
    timeout_sec: float = 180.0,
    abort_check: Callable[[], bool] | None = None,
) -> bytes:
    """Unlimited free fallback generator via StableHorde distributed cluster with instant abort."""
    if abort_check and abort_check():
        raise InterruptedError("AI generation aborted before StableHorde submit")

    submit_url = "https://stablehorde.net/api/v2/generate/async"
    horde_headers = {
        "Content-Type": "application/json",
        "apikey": os.environ.get("STABLEHORDE_API_KEY") or "0000000000",
        "Client-Agent": "CognitoStudyApp:1.0:github.com/cognito",
        "User-Agent": "CognitoStudyApp/1.0",
    }
    full_prompt = f"{prompt} ### {negative_prompt}"
    payload = json.dumps(
        {
            "prompt": full_prompt,
            "params": {
                "width": 512,
                "height": 512,
                "steps": 16,
                "n": 1,
                "cfg_scale": 7.0,
            },
            "models": [
                "AbsoluteReality",
                "ICBINP - I Can't Believe It's Not Photography",
                "Deliberate",
                "Realistic Vision",
                "Edge Of Realism",
            ],
            "nsfw": False,
            "censor_nsfw": True,
            "r2": True,
        }
    ).encode("utf-8")
    req = urllib.request.Request(submit_url, data=payload, headers=horde_headers, method="POST")
    with urllib.request.urlopen(req, timeout=15, context=SSL_CTX) as resp:
        job = json.loads(resp.read().decode("utf-8"))
    job_id = job.get("id")
    if not job_id:
        raise RuntimeError(f"StableHorde missing job id: {job}")

    deadline = time.time() + timeout_sec
    status_url = f"https://stablehorde.net/api/v2/generate/status/{job_id}"
    poll_headers = {
        "Client-Agent": "CognitoStudyApp:1.0:github.com/cognito",
        "User-Agent": "CognitoStudyApp/1.0",
    }
    try:
        while time.time() < deadline:
            _sleep_with_abort(3.5, abort_check)
            sreq = urllib.request.Request(status_url, headers=poll_headers)
            with urllib.request.urlopen(sreq, timeout=15, context=SSL_CTX) as sresp:
                st = json.loads(sresp.read().decode("utf-8"))
            if st.get("faulted"):
                raise RuntimeError("StableHorde job faulted")
            if st.get("done"):
                gens = st.get("generations") or []
                if not gens:
                    raise RuntimeError("StableHorde completed with empty generations")
                img_field = gens[0].get("img", "")
                if img_field.startswith("http"):
                    dreq = urllib.request.Request(img_field, headers=poll_headers)
                    with urllib.request.urlopen(dreq, timeout=20, context=SSL_CTX) as dresp:
                        return dresp.read()
                import base64

                return base64.b64decode(img_field)
    except InterruptedError:
        try:
            creq = urllib.request.Request(status_url, headers=poll_headers, method="DELETE")
            with urllib.request.urlopen(creq, timeout=5, context=SSL_CTX):
                pass
        except Exception:
            pass
        raise
    raise TimeoutError("StableHorde generation timed out")


def generate_ai_image_bytes(
    prompt: str,
    negative_prompt: str = NEGATIVE_PROMPT_DEFAULT,
    seed: int | None = None,
    abort_check: Callable[[], bool] | None = None,
) -> tuple[bytes, str]:
    """
    Generate raw image bytes using multi-provider fallback:
    1. FLUX.1-schnell HF Space (768x768, ~4-6s; uses HF_TOKEN if present)
    2. Stable Diffusion 3.5 Large Turbo (when HF_TOKEN is set)
    3. Pollinations FLUX (768x768 watermark-trimmed, ~5s, keyless!)
    4. StableHorde photorealistic cluster (zero daily quota cap, with instant cancel abort)
    Returns (raw_image_bytes, provider_name).
    """
    chosen_seed = int(seed if seed is not None else random.randint(1, 2_147_483_000))
    errors: list[str] = []

    if abort_check and abort_check():
        raise InterruptedError("AI generation aborted")

    # Provider 1: Black Forest Labs FLUX.1-schnell
    try:
        raw = _gradio_space_generate(
            "https://black-forest-labs-flux-1-schnell.hf.space",
            [prompt, chosen_seed, False, 768, 768, 4],
            timeout_sec=35.0,
        )
        return raw, "flux-1-schnell"
    except Exception as exc:
        errors.append(f"flux-1-schnell: {exc}")

    if abort_check and abort_check():
        raise InterruptedError("AI generation aborted")

    # Provider 2: Stability AI SD-3.5-Large-Turbo (when HF_TOKEN is configured)
    if os.environ.get("HF_TOKEN") or os.environ.get("HUGGINGFACE_TOKEN"):
        try:
            raw = _gradio_space_generate(
                "https://stabilityai-stable-diffusion-3-5-large-turbo.hf.space",
                [prompt, negative_prompt, chosen_seed, False, 768, 768, 0.0, 4],
                timeout_sec=40.0,
            )
            return raw, "sd-3.5-large-turbo"
        except Exception as exc:
            errors.append(f"sd-3.5-large-turbo: {exc}")

    if abort_check and abort_check():
        raise InterruptedError("AI generation aborted")

    # Provider 3: Pollinations FLUX (keyless ~5s generation + watermark-safe crop)
    try:
        raw = _pollinations_flux_generate(
            prompt, seed=chosen_seed, abort_check=abort_check, timeout_sec=35.0
        )
        return raw, "pollinations-flux"
    except InterruptedError:
        raise
    except Exception as exc:
        errors.append(f"pollinations-flux: {exc}")

    if abort_check and abort_check():
        raise InterruptedError("AI generation aborted")

    # Provider 4: StableHorde photorealistic cluster
    try:
        raw = _aihorde_generate(
            prompt, negative_prompt=negative_prompt, timeout_sec=180.0, abort_check=abort_check
        )
        return raw, "stablehorde"
    except InterruptedError:
        raise
    except Exception as exc:
        errors.append(f"stablehorde: {exc}")

    raise RuntimeError("All AI image providers failed: " + " | ".join(errors))


class AIImageQueueManager:
    """Thread-safe queue manager + background instant/periodic AI generation worker."""

    def __init__(
        self,
        queue_path: str | Path = DEFAULT_QUEUE_PATH,
        bundle_path: str | Path = DEFAULT_BUNDLE_PATH,
        img_dir: str | Path = DEFAULT_IMG_DIR,
        generator_fn: Callable[[str, str, int | None], tuple[bytes, str]] | None = None,
        verbose: bool = False,
    ):
        self.queue_path = Path(queue_path)
        self.bundle_path = Path(bundle_path)
        self.img_dir = Path(img_dir)
        self.generator_fn = generator_fn or generate_ai_image_bytes
        self.verbose = verbose

        self._lock = threading.RLock()
        self._cond = threading.Condition(self._lock)
        self._stop_event = threading.Event()
        self._worker_thread: threading.Thread | None = None

        self._vocab_by_id: dict[str, dict[str, Any]] = {}
        self._load_vocab_index()

    def _log(self, msg: str) -> None:
        if self.verbose:
            sys.stderr.write(f"[AIQueue] {msg}\n")
            sys.stderr.flush()

    def _load_vocab_index(self) -> None:
        if not self.bundle_path.is_file():
            return
        try:
            entries = img_lib.load_vocab(self.bundle_path)
            self._vocab_by_id = {str(item["id"]): item for item in entries if "id" in item}
        except Exception as exc:
            self._log(f"Failed loading vocab bundle: {exc}")

    def get_vocab_entry(self, word_id: str) -> dict[str, Any] | None:
        if not self._vocab_by_id:
            self._load_vocab_index()
        return self._vocab_by_id.get(str(word_id))

    def _read_queue_unlocked(self) -> dict[str, Any]:
        if not self.queue_path.is_file():
            return {"updatedAt": 0, "items": {}}
        try:
            raw = self.queue_path.read_text(encoding="utf-8")
            data = json.loads(raw)
            if not isinstance(data, dict) or not isinstance(data.get("items"), dict):
                return {"updatedAt": 0, "items": {}}
            return data
        except Exception:
            return {"updatedAt": 0, "items": {}}

    def _write_queue_unlocked(self, data: dict[str, Any]) -> None:
        self.queue_path.parent.mkdir(parents=True, exist_ok=True)
        data["updatedAt"] = _now_ms()
        serialized = json.dumps(data, ensure_ascii=False, indent=2)
        fd, tmp_path = tempfile.mkstemp(
            prefix=".ai_queue_", suffix=".json", dir=str(self.queue_path.parent)
        )
        try:
            with os.fdopen(fd, "w", encoding="utf-8") as f:
                f.write(serialized)
                f.flush()
                os.fsync(f.fileno())
            os.chmod(tmp_path, 0o644)
            os.replace(tmp_path, self.queue_path)
        except Exception:
            if os.path.exists(tmp_path):
                try:
                    os.unlink(tmp_path)
                except OSError:
                    pass
            raise

    def _reconcile_external_updates_unlocked(self, data: dict[str, Any]) -> bool:
        """
        Detect if an external process (e.g., Antigravity generate_image + --apply)
        updated assets/vocab-images/{wid}.jpg on disk for a pending/processing/retry item.
        """
        changed = False
        items = data.get("items") or {}
        for wid, item in items.items():
            if item.get("status") not in ("pending", "processing", "retry"):
                continue
            img_path = self.img_dir / f"{wid}.jpg"
            cur_sha = _sha256_path(img_path)
            prev_sha = item.get("prevSha256")
            if cur_sha and prev_sha and cur_sha != prev_sha:
                try:
                    mtime_ms = int(img_path.stat().st_mtime * 1000)
                except OSError:
                    mtime_ms = _now_ms()
                now = _now_ms()
                item["status"] = "completed"
                item["newSha256"] = cur_sha
                item["completedAt"] = now
                item["updatedAt"] = now
                item["imageVersion"] = max(now, mtime_ms)
                item["provider"] = item.get("provider") or "external-agent"
                item["error"] = None
                changed = True
        return changed

    def get_snapshot(self) -> dict[str, Any]:
        with self._lock:
            data = self._read_queue_unlocked()
            if self._reconcile_external_updates_unlocked(data):
                self._write_queue_unlocked(data)
            return {
                "ok": True,
                "now": _now_ms(),
                "updatedAt": data.get("updatedAt", 0),
                "items": data.get("items", {}),
            }

    def enqueue(self, word_id: str) -> dict[str, Any]:
        wid = str(word_id or "").strip()
        entry = self.get_vocab_entry(wid)
        if not entry:
            raise ValueError(f"Unknown vocabulary id: {wid!r}")

        with self._lock:
            data = self._read_queue_unlocked()
            items = data.setdefault("items", {})
            existing = items.get(wid) or {}

            # If already actively processing right now, return current state idempotently
            if existing.get("status") == "processing":
                return dict(existing)

            now = _now_ms()
            prev_attempts = int(existing.get("generationCount") or 0) + 1
            img_path = self.img_dir / f"{wid}.jpg"
            prev_sha = _sha256_path(img_path)
            prompt = build_ai_scene_prompt(entry, attempt_num=prev_attempts)

            rec = {
                "wordId": wid,
                "word": entry.get("word", wid),
                "pos": entry.get("pos", ""),
                "meaningFa": entry.get("meaningFa", ""),
                "defEn": entry.get("defEn", ""),
                "status": "pending",
                "requestedAt": now,
                "updatedAt": now,
                "completedAt": None,
                "attempts": 0,
                "generationCount": prev_attempts,
                "imageVersion": existing.get("imageVersion") or 0,
                "prevSha256": prev_sha,
                "newSha256": None,
                "provider": None,
                "prompt": prompt,
                "error": None,
            }
            items[wid] = rec
            self._write_queue_unlocked(data)
            self._cond.notify_all()
            return dict(rec)

    def cancel(self, word_id: str) -> dict[str, Any] | None:
        wid = str(word_id or "").strip()
        with self._lock:
            data = self._read_queue_unlocked()
            items = data.get("items") or {}
            if wid in items:
                items.pop(wid, None)
                self._write_queue_unlocked(data)
                self._cond.notify_all()
            return None

    def apply_image_bytes_or_path(
        self,
        word_id: str,
        raw_bytes_or_path: bytes | str | Path,
        provider: str = "manual-ai",
    ) -> dict[str, Any]:
        """Validate, deduplicate against corpus, atomically write {wid}.jpg, and mark completed."""
        wid = str(word_id or "").strip()
        entry = self.get_vocab_entry(wid)
        if not entry:
            raise ValueError(f"Unknown vocabulary id: {wid!r}")

        hash_index = img_lib.build_corpus_hash_index(
            exclude_id=wid,
            img_dir=self.img_dir,
            vocab=list(self._vocab_by_id.values()) if self._vocab_by_id else None,
        )
        saved_meta = img_lib.validate_and_save_image(
            raw_bytes_or_path,
            wid,
            hash_index=hash_index,
            out_dir=self.img_dir,
        )
        dst_path = Path(saved_meta["path"])
        new_sha = _sha256_path(dst_path)
        now = _now_ms()

        with self._lock:
            data = self._read_queue_unlocked()
            items = data.setdefault("items", {})
            rec = items.get(wid) or {
                "wordId": wid,
                "word": entry.get("word", wid),
                "pos": entry.get("pos", ""),
                "meaningFa": entry.get("meaningFa", ""),
                "defEn": entry.get("defEn", ""),
                "requestedAt": now,
                "attempts": 1,
                "generationCount": 1,
                "prevSha256": None,
                "prompt": build_ai_scene_prompt(entry, 1),
            }
            rec["status"] = "completed"
            rec["updatedAt"] = now
            rec["completedAt"] = now
            rec["imageVersion"] = now
            rec["newSha256"] = new_sha
            rec["provider"] = provider
            rec["error"] = None
            items[wid] = rec
            self._write_queue_unlocked(data)
            out_rec = dict(rec)

        # Keep the corresponding contact sheet & visual_audit_manifest.json fresh on production corpus
        self.sync_manifest_for_word(wid, new_sha)
        self._push_image_to_public_github_async(wid, dst_path)
        return out_rec

    def _push_image_to_public_github_async(self, wid: str, dst_path: Path) -> None:
        """When running in public cloud mode (e.g. HF Space), persist updated {wid}.jpg to GitHub Pages repo."""
        try:
            if os.environ.get("COGNITO_PUBLIC_MODE", "").strip().lower() not in ("1", "true", "yes"):
                return
            gh_tok = (os.environ.get("COGNITO_VAULT_GH_TOKEN") or "").strip()
            gh_repo = (os.environ.get("COGNITO_PUBLIC_GH_REPO") or "").strip()
            if not (gh_tok and gh_repo and dst_path.is_file()):
                return
            if self.img_dir.resolve() != DEFAULT_IMG_DIR.resolve():
                return
            img_bytes = dst_path.read_bytes()
        except Exception:
            return

        def _worker() -> None:
            import base64

            api_url = f"https://api.github.com/repos/{gh_repo}/contents/assets/vocab-images/{wid}.jpg"
            headers = {
                "Authorization": f"Bearer {gh_tok}",
                "Accept": "application/vnd.github+json",
                "User-Agent": "Cognito-CloudImageSync/1.0",
                "X-GitHub-Api-Version": "2022-11-28",
            }
            cur_sha = None
            try:
                get_req = urllib.request.Request(api_url, headers=headers, method="GET")
                with urllib.request.urlopen(get_req, timeout=20, context=SSL_CTX) as resp:
                    meta = json.loads(resp.read().decode("utf-8"))
                    if isinstance(meta, dict):
                        cur_sha = meta.get("sha")
            except urllib.error.HTTPError as err:
                err.close()
                if err.code != 404:
                    self._log(f"GitHub image lookup HTTP {err.code} for {wid}")
                    return
            except Exception as exc:
                self._log(f"GitHub image lookup error for {wid}: {exc}")
                return

            body: dict[str, Any] = {
                "message": f"chore(vocab-image): persist admin AI image for {wid}",
                "content": base64.b64encode(img_bytes).decode("ascii"),
                "branch": "main",
            }
            if cur_sha:
                body["sha"] = cur_sha
            try:
                put_req = urllib.request.Request(
                    api_url,
                    data=json.dumps(body).encode("utf-8"),
                    headers=dict(headers, **{"Content-Type": "application/json"}),
                    method="PUT",
                )
                with urllib.request.urlopen(put_req, timeout=30, context=SSL_CTX) as resp:
                    _ = resp.read()
                self._log(f"Persisted updated {wid}.jpg to GitHub repo {gh_repo}")
            except Exception as exc:
                self._log(f"GitHub image persist warning for {wid}: {exc}")

        threading.Thread(target=_worker, name=f"gh-img-sync-{wid}", daemon=True).start()

    def sync_manifest_for_word(self, wid: str, new_sha: str | None = None) -> None:
        """If operating on DEFAULT_IMG_DIR, regenerate the single affected final sheet and update manifest."""
        try:
            if self.img_dir.resolve() != DEFAULT_IMG_DIR.resolve():
                return
            final_dir = SCRATCH_DIR / "audit_sheets" / "final"
            manifest_path = final_dir / "visual_audit_manifest.json"
            sheet_script = SCRATCH_DIR / "generate_audit_sheets.py"
            if not (manifest_path.is_file() and sheet_script.is_file()):
                return

            entries = img_lib.load_vocab(self.bundle_path)
            idx = next((i for i, e in enumerate(entries) if str(e.get("id")) == wid), -1)
            if idx < 0:
                return

            sheet_num = (idx // 20) + 1
            start_i = (idx // 20) * 20
            end_i = min(len(entries) - 1, start_i + 19)
            sheet_fn = f"final_{sheet_num:02d}.jpg"

            import datetime
            import subprocess

            lock_path = final_dir / ".visual_audit_manifest.lock"
            with self._lock, open(lock_path, "a+", encoding="utf-8") as lock_file:
                fcntl.flock(lock_file.fileno(), fcntl.LOCK_EX)
                try:
                    subprocess.run(
                        [
                            sys.executable,
                            str(sheet_script),
                            "--start-idx",
                            str(start_i),
                            "--end-idx",
                            str(end_i),
                            "--out-dir",
                            str(final_dir),
                            "--prefix",
                            "final_",
                            "--workers",
                            "1",
                        ],
                        capture_output=True,
                        text=True,
                        timeout=35,
                    )

                    img_sha = new_sha or _sha256_path(self.img_dir / f"{wid}.jpg")
                    sheet_sha = _sha256_path(final_dir / sheet_fn)
                    if not (img_sha and sheet_sha):
                        return

                    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
                    manifest.setdefault("images", {})[wid] = img_sha
                    manifest.setdefault("sheets", {})[sheet_fn] = sheet_sha
                    manifest["generated_at_utc"] = datetime.datetime.now(
                        datetime.timezone.utc
                    ).strftime("%Y-%m-%dT%H:%M:%SZ")
                    fd, tmp_m = tempfile.mkstemp(
                        prefix=".manifest_", suffix=".json", dir=str(final_dir)
                    )
                    try:
                        with os.fdopen(fd, "w", encoding="utf-8") as mf:
                            mf.write(json.dumps(manifest, indent=2))
                            mf.flush()
                            os.fsync(mf.fileno())
                        os.chmod(tmp_m, 0o644)
                        os.replace(tmp_m, manifest_path)
                    except Exception:
                        if os.path.exists(tmp_m):
                            os.unlink(tmp_m)
                        raise
                finally:
                    fcntl.flock(lock_file.fileno(), fcntl.LOCK_UN)
        except Exception as exc:
            self._log(f"Manifest sync warning for {wid}: {exc}")

    def _is_claim_still_active_unlocked(
        self, data: dict[str, Any], wid: str, claimed_req_at: int
    ) -> bool:
        if self._reconcile_external_updates_unlocked(data):
            self._write_queue_unlocked(data)
        rec = (data.get("items") or {}).get(wid)
        if not rec:
            return False
        if rec.get("status") != "processing":
            return False
        if int(rec.get("requestedAt") or 0) != int(claimed_req_at):
            return False
        return True

    def process_next_pending(self, include_retry: bool = False) -> dict[str, Any] | None:
        """Claim and process a single pending (or retry) item if one exists."""
        claimed_wid: str | None = None
        claimed_prompt: str = ""
        claimed_entry: dict[str, Any] | None = None
        claimed_req_at: int = 0
        attempt_idx = 1

        with self._lock:
            data = self._read_queue_unlocked()
            if self._reconcile_external_updates_unlocked(data):
                self._write_queue_unlocked(data)
            items = data.get("items") or {}
            allowed_statuses = ("pending", "retry") if include_retry else ("pending",)
            candidates = [
                rec
                for rec in items.values()
                if rec.get("status") in allowed_statuses
            ]
            if not candidates:
                return None

            candidates.sort(key=lambda r: int(r.get("requestedAt") or 0))
            target = candidates[0]
            claimed_wid = target["wordId"]
            claimed_req_at = int(target.get("requestedAt") or 0)
            claimed_entry = self.get_vocab_entry(claimed_wid)
            target["status"] = "processing"
            target["attempts"] = int(target.get("attempts") or 0) + 1
            target["updatedAt"] = _now_ms()
            attempt_idx = int(target.get("generationCount") or 1) + target["attempts"] - 1
            claimed_prompt = target.get("prompt") or (
                build_ai_scene_prompt(claimed_entry, attempt_idx) if claimed_entry else ""
            )
            self._write_queue_unlocked(data)

        if not claimed_wid or not claimed_entry:
            return None

        self._log(f"Generating AI image for '{claimed_wid}'...")
        last_err: Exception | None = None

        def _should_abort_claim() -> bool:
            if self._stop_event.is_set():
                return True
            with self._lock:
                chk_data = self._read_queue_unlocked()
                return not self._is_claim_still_active_unlocked(
                    chk_data, claimed_wid, claimed_req_at
                )

        import inspect

        try:
            accepts_abort = len(inspect.signature(self.generator_fn).parameters) >= 4
        except (TypeError, ValueError):
            accepts_abort = False

        # Up to 2 seeds in case a generated image hits a rare dHash collision
        for seed_try in range(2):
            if _should_abort_claim():
                self._log(
                    f"Claim for '{claimed_wid}' was cancelled or externally completed; skipping."
                )
                with self._lock:
                    cur_data = self._read_queue_unlocked()
                    return (cur_data.get("items") or {}).get(claimed_wid) or {
                        "wordId": claimed_wid,
                        "status": "cancelled",
                    }
            try:
                prompt_to_use = (
                    claimed_prompt
                    if seed_try == 0
                    else build_ai_scene_prompt(claimed_entry, attempt_idx + seed_try + 1)
                )
                seed_val = random.randint(1, 2_147_483_000)
                if accepts_abort:
                    raw_bytes, provider = self.generator_fn(
                        prompt_to_use, NEGATIVE_PROMPT_DEFAULT, seed_val, _should_abort_claim
                    )
                else:
                    raw_bytes, provider = self.generator_fn(
                        prompt_to_use, NEGATIVE_PROMPT_DEFAULT, seed_val
                    )
                with self._lock:
                    cur_data = self._read_queue_unlocked()
                    if not self._is_claim_still_active_unlocked(
                        cur_data, claimed_wid, claimed_req_at
                    ):
                        self._log(
                            f"Discarding late provider result for '{claimed_wid}' (cancelled or externally completed)."
                        )
                        return (cur_data.get("items") or {}).get(claimed_wid) or {
                            "wordId": claimed_wid,
                            "status": "cancelled",
                        }
                completed_rec = self.apply_image_bytes_or_path(
                    claimed_wid, raw_bytes, provider=provider
                )
                self._log(
                    f"Completed AI image for '{claimed_wid}' via {provider} "
                    f"(version={completed_rec['imageVersion']})"
                )
                return completed_rec
            except InterruptedError as exc:
                self._log(f"Aborted generation for '{claimed_wid}': {exc}")
                with self._lock:
                    cur_data = self._read_queue_unlocked()
                    return (cur_data.get("items") or {}).get(claimed_wid) or {
                        "wordId": claimed_wid,
                        "status": "cancelled",
                    }
            except Exception as exc:
                last_err = exc
                self._log(f"Attempt {seed_try + 1} failed for '{claimed_wid}': {exc}")

        with self._lock:
            data = self._read_queue_unlocked()
            if self._is_claim_still_active_unlocked(data, claimed_wid, claimed_req_at):
                rec = data["items"][claimed_wid]
                # Keep in 'retry' so the 10-minute schedule / periodic sweep picks it up automatically
                rec["status"] = "retry"
                rec["updatedAt"] = _now_ms()
                rec["error"] = str(last_err)
                self._write_queue_unlocked(data)
                return dict(rec)
            return (data.get("items") or {}).get(claimed_wid) or {
                "wordId": claimed_wid,
                "status": "cancelled",
            }

    def process_all_pending(self, include_retry: bool = True) -> list[dict[str, Any]]:
        processed: list[dict[str, Any]] = []
        seen_in_pass: set[str] = set()
        while not self._stop_event.is_set():
            # Prevent infinite loop if an item transitions to 'retry' and include_retry=True
            with self._lock:
                data = self._read_queue_unlocked()
                items = data.get("items") or {}
                allowed = ("pending", "retry") if include_retry else ("pending",)
                avail = [
                    w
                    for w, r in items.items()
                    if r.get("status") in allowed and w not in seen_in_pass
                ]
                if not avail:
                    break
                next_wid = avail[0]
                seen_in_pass.add(next_wid)
                if items[next_wid].get("status") == "retry":
                    items[next_wid]["status"] = "pending"
                    self._write_queue_unlocked(data)

            res = self.process_next_pending(include_retry=False)
            if res:
                processed.append(res)
            else:
                break
        return processed

    def start_background_worker(self, retry_sweep_sec: float = 600.0) -> None:
        with self._lock:
            if self._worker_thread and self._worker_thread.is_alive():
                return
            self._stop_event.clear()
            self._worker_thread = threading.Thread(
                target=self._worker_loop,
                args=(retry_sweep_sec,),
                name="AIImageQueueWorker",
                daemon=True,
            )
            self._worker_thread.start()

    def stop_background_worker(self, timeout: float = 3.0) -> None:
        self._stop_event.set()
        with self._lock:
            self._cond.notify_all()
        if self._worker_thread and self._worker_thread.is_alive():
            self._worker_thread.join(timeout=timeout)

    def _worker_loop(self, retry_sweep_sec: float) -> None:
        last_retry_sweep = time.time()
        while not self._stop_event.is_set():
            try:
                now_s = time.time()
                do_retry = (now_s - last_retry_sweep) >= retry_sweep_sec
                if do_retry:
                    last_retry_sweep = now_s
                    self.process_all_pending(include_retry=True)
                else:
                    while not self._stop_event.is_set():
                        res = self.process_next_pending(include_retry=False)
                        if res is None:
                            break
            except Exception as exc:
                self._log(f"Worker loop error: {exc}")

            with self._lock:
                if not self._stop_event.is_set():
                    # Wake immediately on enqueue() OR check disk queue every 4s
                    self._cond.wait(timeout=4.0)
