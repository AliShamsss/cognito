#!/usr/local/bin/python3
"""
Production-grade Auth, Durable SQLite WAL Persistence, Lossless State Merge,
Unrelated-Image Reporting, and GitHub Private Vault Cloud Backup for Cognito.
"""

from __future__ import annotations

import base64
import contextlib
import gzip
import hashlib
import hmac
import io
import json
import os
import re
import secrets
import sqlite3
import ssl
import tempfile
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

PBKDF2_ITERATIONS = 210_000
SESSION_TTL_MS = 365 * 24 * 3600 * 1000  # 1 year sliding session so students never lose login mid-year
MAX_STATE_BYTES = 2 * 1024 * 1024        # 2 MB safety cap
USERNAME_RE = re.compile(r"^[a-zA-Z0-9_.-]{3,32}$")
RESERVED_ADMIN_USERNAMES = {"admin", "alishams", "alishamsss", "root", "owner", "moderator"}
FORBIDDEN_KEYS = {"__proto__", "constructor", "prototype"}


def _now_ms() -> int:
    return int(time.time() * 1000)


def _build_tls_context() -> ssl.SSLContext:
    ctx = ssl.create_default_context()
    for ca_candidate in ("/etc/ssl/cert.pem", "/etc/ssl/certs/ca-certificates.crt"):
        if os.path.isfile(ca_candidate):
            try:
                ctx.load_verify_locations(cafile=ca_candidate)
                break
            except Exception:
                pass
    try:
        import certifi  # type: ignore
        ctx.load_verify_locations(cafile=certifi.where())
    except Exception:
        pass
    return ctx


_TLS_CTX = _build_tls_context()


def _urlopen_safe(req: urllib.request.Request, timeout: float = 15.0):
    if req.full_url.lower().startswith("https://"):
        return urllib.request.urlopen(req, timeout=timeout, context=_TLS_CTX)
    return urllib.request.urlopen(req, timeout=timeout)


def normalize_digits_ascii(raw: str) -> str:
    """Convert Persian/Arabic digits to ASCII digits so mobile keyboards don't trip users."""
    trans = str.maketrans("۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩", "01234567890123456789")
    return (raw or "").translate(trans)


def validate_username(raw_username: Any) -> tuple[bool, str, str, str]:
    """Returns (ok, display_username, username_norm, error_fa)."""
    if not isinstance(raw_username, str):
        return False, "", "", "لطفاً نام کاربری را وارد کنید."
    cleaned = normalize_digits_ascii(raw_username).strip()
    if not cleaned:
        return False, "", "", "لطفاً نام کاربری را وارد کنید."
    if len(cleaned) < 3:
        return False, "", "", "نام کاربری باید حداقل ۳ حرف یا عدد انگلیسی باشد."
    if len(cleaned) > 32:
        return False, "", "", "نام کاربری نباید بیشتر از ۳۲ کاراکتر باشد."
    if not USERNAME_RE.match(cleaned):
        return (
            False,
            "",
            "",
            "نام کاربری فقط می‌تواند شامل حروف انگلیسی، اعداد و علامت‌های نقطه (.)، خط تیره (-) یا زیرخط (_) بدون فاصله باشد.",
        )
    return True, cleaned, cleaned.lower(), ""


def validate_password(raw_password: Any) -> tuple[bool, str, str]:
    """Returns (ok, normalized_password, error_fa)."""
    if not isinstance(raw_password, str):
        return False, "", "لطفاً رمز عبور را وارد کنید."
    pwd = normalize_digits_ascii(raw_password)
    if len(pwd) < 4:
        return False, "", "رمز عبور باید حداقل ۴ کاراکتر باشد."
    if len(pwd) > 128:
        return False, "", "رمز عبور نباید بیشتر از ۱۲۸ کاراکتر باشد."
    return True, pwd, ""


def hash_password(password: str, salt_hex: str | None = None) -> tuple[str, str]:
    salt = bytes.fromhex(salt_hex) if salt_hex else secrets.token_bytes(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, PBKDF2_ITERATIONS)
    return salt.hex(), dk.hex()


def verify_password(password: str, salt_hex: str, expected_hash_hex: str) -> bool:
    try:
        _, computed = hash_password(password, salt_hex)
        return hmac.compare_digest(computed, expected_hash_hex)
    except Exception:
        return False


def _clean_json_obj(val: Any, depth: int = 0) -> Any:
    if depth > 12:
        return None
    if isinstance(val, dict):
        out = {}
        for k, v in val.items():
            ks = str(k)
            if ks in FORBIDDEN_KEYS or len(ks) > 160:
                continue
            out[ks] = _clean_json_obj(v, depth + 1)
        return out
    if isinstance(val, list):
        return [_clean_json_obj(x, depth + 1) for x in val[:2500]]
    if isinstance(val, (str, int, float, bool)) or val is None:
        if isinstance(val, str) and len(val) > 8192:
            return val[:8192]
        return val
    return None


def _safe_ts(val: Any) -> int:
    if isinstance(val, (int, float)) and val > 0:
        return int(val)
    if isinstance(val, str) and val:
        try:
            # ISO-8601 timestamp fallback
            from datetime import datetime
            s = val.replace("Z", "+00:00")
            return int(datetime.fromisoformat(s).timestamp() * 1000)
        except Exception:
            try:
                return int(float(val))
            except Exception:
                return 0
    return 0


DAY_MS = 24 * 3600 * 1000
DAILY_SLOTS_TARGET = 8
MILESTONE_SLOTS_TARGET = 4
VALID_LEITNER_STAGES = {
    "known_initial",
    "daily",
    "day15",
    "day30",
    "day60",
    "day90",
    "graduated",
}
LEITNER_STAGE_RANK = {
    "daily": 1,
    "day15": 2,
    "day30": 3,
    "day60": 4,
    "day90": 5,
    "graduated": 6,
    "known_initial": 6,
}


def normalize_leitner_record(raw_rec: Any) -> dict[str, Any] | None:
    """Normalizes a Leitner record to the 12-slot schema (8 daily + Day 15/30/60/90 milestones)."""
    if not isinstance(raw_rec, dict):
        return None
    rec = dict(raw_rec)
    now = _now_ms()

    started_at = _safe_ts(rec.get("startedAt"))
    rec["startedAt"] = started_at if started_at > 0 else now
    last_rev = _safe_ts(rec.get("lastReviewedAt"))
    rec["lastReviewedAt"] = last_rev if last_rev > 0 else rec["startedAt"]

    try:
        rec["lapses"] = max(0, int(rec.get("lapses") or 0))
    except Exception:
        rec["lapses"] = 0
    try:
        rec["totalReviews"] = max(1, int(rec.get("totalReviews") or 1))
    except Exception:
        rec["totalReviews"] = 1

    stage = rec.get("stage")
    has_valid_stage = isinstance(stage, str) and stage in VALID_LEITNER_STAGES
    if not has_valid_stage:
        rec["stage"] = "daily"

    raw_daily = rec.get("dailySlots")
    has_valid_daily = isinstance(raw_daily, list)

    raw_ms_list = rec.get("milestoneSlots")
    padded_ms: list[str | None] = []
    if isinstance(raw_ms_list, list):
        for s in raw_ms_list[:MILESTONE_SLOTS_TARGET]:
            padded_ms.append(s if s in ("tick", "cross") else None)
    while len(padded_ms) < MILESTONE_SLOTS_TARGET:
        padded_ms.append(None)

    if has_valid_daily and has_valid_stage:
        rec["dailySlots"] = [s for s in raw_daily if s in ("tick", "cross")][:DAILY_SLOTS_TARGET]
        rec["milestoneSlots"] = padded_ms
    else:
        stg = rec["stage"]
        if stg == "known_initial":
            rec["dailySlots"] = []
            rec["milestoneSlots"] = [None, None, None, None]
        elif stg == "graduated":
            rec["dailySlots"] = ["tick"] * DAILY_SLOTS_TARGET
            rec["milestoneSlots"] = ["tick", "tick", "tick", "tick"]
        elif stg == "day90":
            rec["dailySlots"] = ["tick"] * DAILY_SLOTS_TARGET
            rec["milestoneSlots"] = ["tick", "tick", "tick", "cross" if padded_ms[3] == "cross" else None]
        elif stg == "day60":
            rec["dailySlots"] = ["tick"] * DAILY_SLOTS_TARGET
            rec["milestoneSlots"] = ["tick", "tick", "cross" if padded_ms[2] == "cross" else None, None]
        elif stg == "day30":
            rec["dailySlots"] = ["tick"] * DAILY_SLOTS_TARGET
            rec["milestoneSlots"] = ["tick", "cross" if padded_ms[1] == "cross" else None, None, None]
        elif stg == "day15":
            rec["dailySlots"] = ["tick"] * DAILY_SLOTS_TARGET
            rec["milestoneSlots"] = ["cross" if padded_ms[0] == "cross" else None, None, None, None]
        else:
            rec["stage"] = "daily"
            clean_daily = [s for s in raw_daily if s in ("tick", "cross")][:DAILY_SLOTS_TARGET] if has_valid_daily else []
            if clean_daily:
                rec["dailySlots"] = clean_daily
            else:
                try:
                    succ = max(0, int(rec.get("dailySuccesses") or 0))
                except Exception:
                    succ = 0
                ticks = min(DAILY_SLOTS_TARGET, 1 + succ)
                crosses = min(DAILY_SLOTS_TARGET - ticks, rec["lapses"])
                rec["dailySlots"] = (["tick"] * ticks) + (["cross"] * crosses)
            rec["milestoneSlots"] = [None, None, None, None]

    # Enforce cross-field 12-slot invariants
    stg = rec["stage"]
    if stg == "known_initial":
        rec["dailySlots"] = []
        rec["milestoneSlots"] = [None, None, None, None]
        rec["dailySuccesses"] = DAILY_SLOTS_TARGET
        rec["nextDueAt"] = None
        rec["_normalizedV3"] = True
        return rec

    if stg == "graduated":
        rec["dailySlots"] = ["tick"] * DAILY_SLOTS_TARGET
        rec["milestoneSlots"] = ["tick", "tick", "tick", "tick"]
        rec["dailySuccesses"] = DAILY_SLOTS_TARGET
        rec["nextDueAt"] = None
        rec["_normalizedV3"] = True
        return rec

    if stg == "daily":
        if not rec["dailySlots"]:
            rec["dailySlots"] = ["tick"]
        else:
            rec["dailySlots"][0] = "tick"
        if len(rec["dailySlots"]) == DAILY_SLOTS_TARGET and "cross" not in rec["dailySlots"]:
            rec["stage"] = "day15"
            stg = "day15"
        else:
            rec["milestoneSlots"] = [None, None, None, None]

    ms = rec["milestoneSlots"]
    if stg == "day15":
        rec["dailySlots"] = ["tick"] * DAILY_SLOTS_TARGET
        rec["milestoneSlots"] = ["cross" if ms[0] == "cross" else None, None, None, None]
    elif stg == "day30":
        rec["dailySlots"] = ["tick"] * DAILY_SLOTS_TARGET
        rec["milestoneSlots"] = ["tick", "cross" if ms[1] == "cross" else None, None, None]
    elif stg == "day60":
        rec["dailySlots"] = ["tick"] * DAILY_SLOTS_TARGET
        rec["milestoneSlots"] = ["tick", "tick", "cross" if ms[2] == "cross" else None, None]
    elif stg == "day90":
        rec["dailySlots"] = ["tick"] * DAILY_SLOTS_TARGET
        rec["milestoneSlots"] = ["tick", "tick", "tick", "cross" if ms[3] == "cross" else None]

    rec["dailySuccesses"] = sum(1 for s in rec["dailySlots"] if s == "tick")

    next_due = _safe_ts(rec.get("nextDueAt"))
    if next_due <= 0:
        if stg == "day15":
            next_due = rec["startedAt"] + 14 * DAY_MS
        elif stg == "day30":
            next_due = rec["startedAt"] + 29 * DAY_MS
        elif stg == "day60":
            next_due = rec["startedAt"] + 59 * DAY_MS
        elif stg == "day90":
            next_due = rec["startedAt"] + 89 * DAY_MS
        else:
            next_due = rec["lastReviewedAt"] + DAY_MS
    rec["nextDueAt"] = next_due
    rec["_normalizedV3"] = True
    return rec


def sanitize_user_state(raw: Any) -> dict[str, Any]:
    if not isinstance(raw, dict):
        raw = {}
    cleaned = _clean_json_obj(raw)
    if not isinstance(cleaned, dict):
        cleaned = {}

    theme = cleaned.get("theme")
    if theme not in ("light", "dark"):
        theme = "light"

    p_size = cleaned.get("passageFontSize", 17)
    try:
        p_size = max(14, min(23, int(p_size)))
    except Exception:
        p_size = 17

    p_mode = cleaned.get("passageFontMode")
    if p_mode not in ("serif", "sans"):
        p_mode = "serif"

    def _dict_field(name: str) -> dict[str, Any]:
        v = cleaned.get(name)
        return v if isinstance(v, dict) else {}

    raw_leitner = _dict_field("leitner")
    clean_leitner: dict[str, Any] = {}
    for wid, rec_val in raw_leitner.items():
        norm_rec = normalize_leitner_record(rec_val)
        if norm_rec is not None:
            clean_leitner[wid] = norm_rec

    vyq = _dict_field("vocabYearQuiz")
    vyq_completed = vyq.get("completed") if isinstance(vyq.get("completed"), dict) else {}
    vyq_sessions = vyq.get("sessions") if isinstance(vyq.get("sessions"), dict) else {}

    out: dict[str, Any] = {
        "theme": theme,
        "passageFontSize": p_size,
        "passageFontMode": p_mode,
        "completedSections": _dict_field("completedSections"),
        "inProgressAnswers": _dict_field("inProgressAnswers"),
        "bookmarks": _dict_field("bookmarks"),
        "leitner": clean_leitner,
        "aiPendingMarks": _dict_field("aiPendingMarks"),
        "completedTips": _dict_field("completedTips"),
        "reportedImages": _dict_field("reportedImages"),
        "vocabYearQuiz": {
            "completed": vyq_completed,
            "sessions": vyq_sessions,
        },
        "_updatedAtMap": _dict_field("_updatedAtMap"),
        "_tombstones": _dict_field("_tombstones"),
    }
    return out


def merge_user_states(base_raw: Any, incoming_raw: Any) -> dict[str, Any]:
    """
    Deterministic, conflict-free per-entity state merger.
    Guarantees multi-device / offline-to-online sync never clobbers progress on other items,
    while honoring explicit deletions via _tombstones.
    """
    raw_la = (
        base_raw.get("leitner")
        if isinstance(base_raw, dict) and isinstance(base_raw.get("leitner"), dict)
        else {}
    )
    raw_lb = (
        incoming_raw.get("leitner")
        if isinstance(incoming_raw, dict) and isinstance(incoming_raw.get("leitner"), dict)
        else {}
    )
    a = sanitize_user_state(base_raw)
    b = sanitize_user_state(incoming_raw)

    up_a = a.get("_updatedAtMap") or {}
    up_b = b.get("_updatedAtMap") or {}
    tb_a = a.get("_tombstones") or {}
    tb_b = b.get("_tombstones") or {}

    merged_up: dict[str, int] = {}
    for k in set(up_a.keys()) | set(up_b.keys()):
        ts = max(_safe_ts(up_a.get(k)), _safe_ts(up_b.get(k)))
        if ts > 0:
            merged_up[k] = ts

    merged_tb: dict[str, int] = {}
    for k in set(tb_a.keys()) | set(tb_b.keys()):
        ts = max(_safe_ts(tb_a.get(k)), _safe_ts(tb_b.get(k)))
        if ts > 0:
            merged_tb[k] = ts

    def _pick_pref(field: str, ns_key: str, default_val: Any) -> Any:
        ta = _safe_ts(up_a.get(ns_key))
        tb = _safe_ts(up_b.get(ns_key))
        if tb >= ta and tb > 0:
            return b[field]
        if ta > tb:
            return a[field]
        # Fallback if neither has explicit timestamp: preserve non-default preference
        if b[field] != default_val:
            return b[field]
        if a[field] != default_val:
            return a[field]
        return b[field]

    theme = _pick_pref("theme", "pref:theme", "light")
    p_size = _pick_pref("passageFontSize", "pref:passageFontSize", 17)
    p_mode = _pick_pref("passageFontMode", "pref:passageFontMode", "serif")

    def _reconcile_key(ns_key: str, best_up: int, t_del: int) -> bool:
        """Returns True if entity is deleted by tombstone; keeps merged_up/merged_tb disjoint."""
        if t_del > 0 and t_del >= best_up:
            merged_up.pop(ns_key, None)
            merged_tb[ns_key] = t_del
            return True
        if best_up > t_del:
            merged_tb.pop(ns_key, None)
            if best_up > 0:
                merged_up[ns_key] = best_up
        return False

    # 1. Leitner records per wordId
    leitner_out: dict[str, Any] = {}
    la, lb = a["leitner"], b["leitner"]
    for wid in set(la.keys()) | set(lb.keys()):
        ra = la.get(wid) if isinstance(la.get(wid), dict) else None
        rb = lb.get(wid) if isinstance(lb.get(wid), dict) else None
        ns_w = f"leitner:{wid}"
        t_del = _safe_ts(merged_tb.get(ns_w))
        orig_ra = raw_la.get(wid) if isinstance(raw_la.get(wid), dict) else None
        orig_rb = raw_lb.get(wid) if isinstance(raw_lb.get(wid), dict) else None
        ta = max(
            _safe_ts(orig_ra.get("lastReviewedAt") or orig_ra.get("startedAt")) if orig_ra else 0,
            _safe_ts(up_a.get(ns_w)) if ra else 0,
        )
        tb = max(
            _safe_ts(orig_rb.get("lastReviewedAt") or orig_rb.get("startedAt")) if orig_rb else 0,
            _safe_ts(up_b.get(ns_w)) if rb else 0,
        )
        best_t = max(ta, tb)
        if _reconcile_key(ns_w, best_t, t_del):
            continue
        if ra and rb:
            rev_a = int(ra.get("totalReviews") or 0)
            rev_b = int(rb.get("totalReviews") or 0)
            rk_a = LEITNER_STAGE_RANK.get(str(ra.get("stage") or ""), 0)
            rk_b = LEITNER_STAGE_RANK.get(str(rb.get("stage") or ""), 0)
            if (tb, rev_b, rk_b) >= (ta, rev_a, rk_a):
                leitner_out[wid] = rb
            else:
                leitner_out[wid] = ra
        elif rb is not None:
            leitner_out[wid] = rb
        elif ra is not None:
            leitner_out[wid] = ra

    # 2. Completed exam sections
    comp_sec_out: dict[str, Any] = {}
    csa, csb = a["completedSections"], b["completedSections"]
    for sid in set(csa.keys()) | set(csb.keys()):
        ra = csa.get(sid) if isinstance(csa.get(sid), dict) else None
        rb = csb.get(sid) if isinstance(csb.get(sid), dict) else None
        ns_s = f"sec:{sid}"
        ta = max(_safe_ts(up_a.get(ns_s)) if ra else 0, _safe_ts(ra.get("completedAt")) if ra else 0)
        tb = max(_safe_ts(up_b.get(ns_s)) if rb else 0, _safe_ts(rb.get("completedAt")) if rb else 0)
        t_del = _safe_ts(merged_tb.get(ns_s))
        if _reconcile_key(ns_s, max(ta, tb), t_del):
            continue
        if ra and rb:
            comp_sec_out[sid] = rb if tb >= ta else ra
        elif rb is not None:
            comp_sec_out[sid] = rb
        elif ra is not None:
            comp_sec_out[sid] = ra

    # 3. In-progress exam answers
    inprog_out: dict[str, Any] = {}
    ipa, ipb = a["inProgressAnswers"], b["inProgressAnswers"]
    for sid in set(ipa.keys()) | set(ipb.keys()):
        if sid in comp_sec_out:
            sec_done_ts = max(
                _safe_ts(merged_up.get(f"sec:{sid}")),
                _safe_ts((comp_sec_out.get(sid) or {}).get("completedAt")),
            )
            inprog_ts = max(_safe_ts(up_a.get(f"inprog:{sid}")), _safe_ts(up_b.get(f"inprog:{sid}")))
            if sec_done_ts >= inprog_ts and sec_done_ts > 0:
                continue
        t_sec_del = _safe_ts(merged_tb.get(f"inprog:{sid}"))
        t_sec_up = max(_safe_ts(up_a.get(f"inprog:{sid}")), _safe_ts(up_b.get(f"inprog:{sid}")))
        ma = ipa.get(sid) if isinstance(ipa.get(sid), dict) else {}
        mb = ipb.get(sid) if isinstance(ipb.get(sid), dict) else {}
        q_merged: dict[str, Any] = {}
        for qk in set(ma.keys()) | set(mb.keys()):
            ns = f"inprog:{sid}:{qk}"
            ta = _safe_ts(up_a.get(ns)) if qk in ma else 0
            tb = _safe_ts(up_b.get(ns)) if qk in mb else 0
            # Section-level reset/tombstone also clears older question-level answers
            t_del = max(_safe_ts(merged_tb.get(ns)), t_sec_del)
            if _reconcile_key(ns, max(ta, tb), t_del):
                continue
            if qk in ma and qk in mb:
                q_merged[qk] = mb[qk] if tb >= ta else ma[qk]
            elif qk in mb:
                q_merged[qk] = mb[qk]
            else:
                q_merged[qk] = ma[qk]
        if q_merged or sid in ipb or sid in ipa:
            if not (t_sec_del >= t_sec_up and t_sec_del > 0 and not q_merged):
                inprog_out[sid] = q_merged

    # 4. Boolean maps: bookmarks & completedTips
    def _merge_bool_map(field: str, prefix: str) -> dict[str, bool]:
        ma, mb = a[field], b[field]
        res: dict[str, bool] = {}
        for k in set(ma.keys()) | set(mb.keys()):
            if not (ma.get(k) or mb.get(k)):
                continue
            ns_k = f"{prefix}:{k}"
            ta = _safe_ts(up_a.get(ns_k)) if ma.get(k) else 0
            tb = _safe_ts(up_b.get(ns_k)) if mb.get(k) else 0
            # Legacy entries created before _updatedAtMap have ts == 0 -> treat as 1 so they survive unless tombstoned later
            if ma.get(k) and ta == 0:
                ta = 1
            if mb.get(k) and tb == 0:
                tb = 1
            t_del = _safe_ts(merged_tb.get(ns_k))
            if _reconcile_key(ns_k, max(ta, tb), t_del):
                continue
            res[k] = True
        return res

    bookmarks_out = _merge_bool_map("bookmarks", "bm")
    tips_out = _merge_bool_map("completedTips", "tip")

    # 5. Timestamp maps: reportedImages & aiPendingMarks
    def _merge_ts_map(field: str, prefix: str) -> dict[str, int]:
        ma, mb = a[field], b[field]
        res: dict[str, int] = {}
        for k in set(ma.keys()) | set(mb.keys()):
            ns_k = f"{prefix}:{k}"
            ta = _safe_ts(ma.get(k))
            tb = _safe_ts(mb.get(k))
            best = max(ta, tb)
            if best <= 0:
                continue
            t_del = _safe_ts(merged_tb.get(ns_k))
            if _reconcile_key(ns_k, best, t_del):
                continue
            res[k] = best
        return res

    reported_out = _merge_ts_map("reportedImages", "imgrep")
    ai_marks_out = _merge_ts_map("aiPendingMarks", "aimark")

    # 6. vocabYearQuiz (completed + sessions)
    qca, qcb = a["vocabYearQuiz"]["completed"], b["vocabYearQuiz"]["completed"]
    qcomp_out: dict[str, Any] = {}
    for yr in set(qca.keys()) | set(qcb.keys()):
        ra = qca.get(yr) if isinstance(qca.get(yr), dict) else None
        rb = qcb.get(yr) if isinstance(qcb.get(yr), dict) else None
        ns_q = f"qcomp:{yr}"
        ta = max(_safe_ts(up_a.get(ns_q)) if ra else 0, _safe_ts(ra.get("completedAt")) if ra else 0)
        tb = max(_safe_ts(up_b.get(ns_q)) if rb else 0, _safe_ts(rb.get("completedAt")) if rb else 0)
        t_del = _safe_ts(merged_tb.get(ns_q))
        if _reconcile_key(ns_q, max(ta, tb), t_del):
            continue
        if ra and rb:
            qcomp_out[yr] = rb if tb >= ta else ra
        elif rb is not None:
            qcomp_out[yr] = rb
        elif ra is not None:
            qcomp_out[yr] = ra

    qsa, qsb = a["vocabYearQuiz"]["sessions"], b["vocabYearQuiz"]["sessions"]
    qsess_out: dict[str, Any] = {}
    for yr in set(qsa.keys()) | set(qsb.keys()):
        sa = qsa.get(yr) if isinstance(qsa.get(yr), dict) else None
        sb = qsb.get(yr) if isinstance(qsb.get(yr), dict) else None
        ns_s = f"qsess:{yr}"
        ta = max(_safe_ts(up_a.get(ns_s)) if sa else 0, _safe_ts(sa.get("startedAt")) if sa else 0)
        tb = max(_safe_ts(up_b.get(ns_s)) if sb else 0, _safe_ts(sb.get("startedAt")) if sb else 0)
        t_del = _safe_ts(merged_tb.get(ns_s))
        if _reconcile_key(ns_s, max(ta, tb), t_del):
            continue
        if sa and sb:
            if _safe_ts(sa.get("startedAt")) == _safe_ts(sb.get("startedAt")):
                chosen = dict(sb if tb >= ta else sa)
                merged_ans = dict(sa.get("answers") or {})
                merged_ans.update(sb.get("answers") or {})
                chosen["answers"] = merged_ans
                chosen["finishedScreen"] = bool(sa.get("finishedScreen") or sb.get("finishedScreen"))
                qsess_out[yr] = chosen
            else:
                qsess_out[yr] = sb if tb >= ta else sa
        elif sb is not None:
            qsess_out[yr] = sb
        elif sa is not None:
            qsess_out[yr] = sa

    # Prune old metadata maps if they ever grow past 4,000 keys
    if len(merged_up) > 4000:
        top_keys = sorted(merged_up.keys(), key=lambda k: merged_up[k], reverse=True)[:3500]
        merged_up = {k: merged_up[k] for k in top_keys}
    if len(merged_tb) > 2500:
        top_tb = sorted(merged_tb.keys(), key=lambda k: merged_tb[k], reverse=True)[:2000]
        merged_tb = {k: merged_tb[k] for k in top_tb}

    return {
        "theme": theme,
        "passageFontSize": p_size,
        "passageFontMode": p_mode,
        "completedSections": comp_sec_out,
        "inProgressAnswers": inprog_out,
        "bookmarks": bookmarks_out,
        "leitner": leitner_out,
        "aiPendingMarks": ai_marks_out,
        "completedTips": tips_out,
        "reportedImages": reported_out,
        "vocabYearQuiz": {
            "completed": qcomp_out,
            "sessions": qsess_out,
        },
        "_updatedAtMap": merged_up,
        "_tombstones": merged_tb,
    }


class GitHubVaultReplicator:
    """
    Replicates atomic online SQLite snapshots (gzip-compressed) to a private GitHub repository
    so ephemeral cloud containers (e.g., HuggingFace Spaces free tier) NEVER lose a single byte
    of user accounts or Leitner progress across sleeps, restarts, or full rebuilds.
    """

    def __init__(
        self,
        db_path: Path,
        gh_token: str | None = None,
        gh_repo: str | None = None,
        remote_path: str = "vault/cognito_users.sqlite.gz",
        verbose: bool = False,
    ):
        self.db_path = Path(db_path)
        self.gh_token = (gh_token or os.environ.get("COGNITO_VAULT_GH_TOKEN") or "").strip()
        self.gh_repo = (gh_repo or os.environ.get("COGNITO_VAULT_GH_REPO") or "").strip()
        self.remote_path = (os.environ.get("COGNITO_VAULT_REMOTE_PATH") or remote_path).strip("/")
        self.verbose = verbose

        self._lock = threading.Lock()
        self._wake_event = threading.Event()
        self._stop_event = threading.Event()
        self._dirty = False
        self._urgent = False
        self._remote_sha: str | None = None
        self._boot_restore_pending: bool = False
        self._restored_or_verified_empty: bool = False
        self.last_sync_at: int = 0
        self.last_error: str = ""
        self._worker: threading.Thread | None = None

    @property
    def enabled(self) -> bool:
        return bool(self.gh_token and self.gh_repo and "/" in self.gh_repo)

    def _api_url(self) -> str:
        quoted = "/".join(urllib.parse.quote(seg, safe="") for seg in self.remote_path.split("/"))
        return f"https://api.github.com/repos/{self.gh_repo}/contents/{quoted}"

    def _parent_dir_api_url(self) -> str:
        parts = [seg for seg in self.remote_path.split("/") if seg]
        parent_segs = parts[:-1]
        quoted = "/".join(urllib.parse.quote(seg, safe="") for seg in parent_segs)
        suffix = f"/{quoted}" if quoted else ""
        return f"https://api.github.com/repos/{self.gh_repo}/contents{suffix}"

    def _headers(self, accept: str = "application/vnd.github+json") -> dict[str, str]:
        return {
            "Authorization": f"Bearer {self.gh_token}",
            "Accept": accept,
            "X-GitHub-Api-Version": "2022-11-28",
            "User-Agent": "Cognito-Vault-Replicator/1.0",
        }

    def _lookup_remote_sha_from_dir(self) -> str | None:
        leaf_name = self.remote_path.rsplit("/", 1)[-1]
        req = urllib.request.Request(self._parent_dir_api_url(), headers=self._headers(), method="GET")
        try:
            with _urlopen_safe(req, timeout=15) as resp:
                listing = json.loads(resp.read().decode("utf-8"))
                if isinstance(listing, list):
                    for entry in listing:
                        if isinstance(entry, dict) and entry.get("name") == leaf_name and entry.get("sha"):
                            return str(entry["sha"])
        except Exception:
            pass
        return None

    def fetch_remote_db_state(self) -> tuple[str, bytes | None]:
        """Returns ('ok', sqlite_bytes), ('not_found', None), or ('error', None)."""
        if not self.enabled:
            return "not_found", None
        req = urllib.request.Request(self._api_url(), headers=self._headers(), method="GET")
        need_raw_stream = False
        try:
            with _urlopen_safe(req, timeout=15) as resp:
                meta = json.loads(resp.read().decode("utf-8"))
                self._remote_sha = meta.get("sha")
                b64_content = (meta.get("content") or "").replace("\n", "").strip()
                if b64_content:
                    raw_gz = base64.b64decode(b64_content)
                    return "ok", gzip.decompress(raw_gz)
                download_url = meta.get("download_url")
                if download_url:
                    dl_req = urllib.request.Request(download_url, headers=self._headers(), method="GET")
                    with _urlopen_safe(dl_req, timeout=25) as dl_resp:
                        return "ok", gzip.decompress(dl_resp.read())
                need_raw_stream = True
        except urllib.error.HTTPError as err:
            try:
                if err.code == 404:
                    return "not_found", None
                if err.code == 403:
                    # GitHub Contents JSON API returns 403 too_large above 1 MB -> fall back to raw stream up to 100 MB
                    need_raw_stream = True
                else:
                    self.last_error = f"HTTP {err.code}"
                    return "error", None
            finally:
                err.close()
        except Exception as exc:
            self.last_error = str(exc)
            return "error", None

        if need_raw_stream:
            try:
                dir_sha = self._lookup_remote_sha_from_dir()
                if dir_sha:
                    self._remote_sha = dir_sha
                raw_req = urllib.request.Request(
                    self._api_url(),
                    headers=self._headers(accept="application/vnd.github.raw+json"),
                    method="GET",
                )
                with _urlopen_safe(raw_req, timeout=30) as raw_resp:
                    return "ok", gzip.decompress(raw_resp.read())
            except urllib.error.HTTPError as err:
                try:
                    if err.code == 404:
                        return "not_found", None
                    self.last_error = f"RAW HTTP {err.code}"
                finally:
                    err.close()
                return "error", None
            except Exception as exc:
                self.last_error = str(exc)
                return "error", None

        return "error", None

    def fetch_remote_db_bytes(self) -> bytes | None:
        st, data = self.fetch_remote_db_state()
        return data if st == "ok" else None

    def restore_on_boot_if_needed(self) -> bool:
        """Downloads remote SQLite vault if available; marks _boot_restore_pending on transient errors so pushes never clobber."""
        if not self.enabled:
            return False
        st, remote_bytes = self.fetch_remote_db_state()
        if st == "not_found":
            self._boot_restore_pending = False
            self._restored_or_verified_empty = True
            return False
        if st != "ok" or not remote_bytes:
            self._boot_restore_pending = True
            return False

        # Verify remote SQLite snapshot integrity in a temporary file first
        tmp_fd, tmp_name = tempfile.mkstemp(prefix="cognito_vault_restore_", suffix=".sqlite")
        os.close(tmp_fd)
        tmp_path = Path(tmp_name)
        try:
            tmp_path.write_bytes(remote_bytes)
            os.chmod(tmp_path, 0o600)
            with contextlib.closing(sqlite3.connect(str(tmp_path))) as check_conn:
                ok_row = check_conn.execute("PRAGMA integrity_check").fetchone()
                if not ok_row or ok_row[0] != "ok":
                    raise RuntimeError(f"Remote vault failed integrity_check: {ok_row}")
                remote_users = check_conn.execute("SELECT COUNT(*) FROM users").fetchone()[0]

            if not self.db_path.is_file() or self.db_path.stat().st_size < 4096:
                self.db_path.parent.mkdir(parents=True, exist_ok=True)
                os.replace(str(tmp_path), str(self.db_path))
                self._boot_restore_pending = False
                self._restored_or_verified_empty = True
                self.last_sync_at = _now_ms()
                return True

            # Both local and remote exist: merge any missing users or newer states from remote into local!
            self._merge_remote_sqlite_into_local(tmp_path)
            self._boot_restore_pending = False
            self._restored_or_verified_empty = True
            self.last_sync_at = _now_ms()
            return bool(remote_users >= 0)
        except Exception as exc:
            self._boot_restore_pending = True
            self.last_error = f"Restore error: {exc}"
            return False
        finally:
            if tmp_path.exists():
                try:
                    tmp_path.unlink()
                except OSError:
                    pass

    def _merge_remote_sqlite_into_local(self, remote_sqlite_path: Path) -> None:
        with contextlib.closing(sqlite3.connect(str(remote_sqlite_path))) as rconn, contextlib.closing(
            sqlite3.connect(str(self.db_path), timeout=10.0)
        ) as lconn:
            rconn.row_factory = sqlite3.Row
            lconn.row_factory = sqlite3.Row
            for r_user in rconn.execute("SELECT * FROM users").fetchall():
                l_user = lconn.execute(
                    "SELECT * FROM users WHERE username_norm = ?",
                    (r_user["username_norm"],),
                ).fetchone()
                if not l_user:
                    lconn.execute(
                        """
                        INSERT INTO users (
                            username_norm, display_username, password_salt, password_hash,
                            is_admin, state_json, state_rev, created_at, updated_at
                        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """,
                        (
                            r_user["username_norm"],
                            r_user["display_username"],
                            r_user["password_salt"],
                            r_user["password_hash"],
                            r_user["is_admin"],
                            r_user["state_json"],
                            r_user["state_rev"],
                            r_user["created_at"],
                            r_user["updated_at"],
                        ),
                    )
                else:
                    try:
                        merged = merge_user_states(
                            json.loads(l_user["state_json"] or "{}"),
                            json.loads(r_user["state_json"] or "{}"),
                        )
                        next_rev = max(int(l_user["state_rev"] or 0), int(r_user["state_rev"] or 0))
                        next_upd = max(int(l_user["updated_at"] or 0), int(r_user["updated_at"] or 0))
                        # Take newer password hash if password was updated more recently
                        use_remote_pw = int(r_user["updated_at"] or 0) > int(l_user["updated_at"] or 0)
                        lconn.execute(
                            """
                            UPDATE users
                            SET state_json = ?, state_rev = ?, updated_at = ?,
                                password_salt = ?, password_hash = ?,
                                is_admin = MAX(is_admin, ?)
                            WHERE id = ?
                            """,
                            (
                                json.dumps(merged, ensure_ascii=False, separators=(",", ":")),
                                next_rev,
                                next_upd,
                                r_user["password_salt"] if use_remote_pw else l_user["password_salt"],
                                r_user["password_hash"] if use_remote_pw else l_user["password_hash"],
                                int(r_user["is_admin"] or 0),
                                l_user["id"],
                            ),
                        )
                    except Exception:
                        pass

            # Also preserve sessions (mapping via username_norm) & image_reports
            user_id_map = {}
            for r_u in rconn.execute("SELECT id, username_norm FROM users").fetchall():
                l_u = lconn.execute("SELECT id FROM users WHERE username_norm = ?", (r_u["username_norm"],)).fetchone()
                if l_u:
                    user_id_map[r_u["id"]] = l_u["id"]

            for r_sess in rconn.execute("SELECT * FROM sessions").fetchall():
                mapped_uid = user_id_map.get(r_sess["user_id"])
                if mapped_uid:
                    lconn.execute(
                        """
                        INSERT OR IGNORE INTO sessions (token_hash, user_id, created_at, expires_at, last_seen_at)
                        VALUES (?, ?, ?, ?, ?)
                        """,
                        (
                            r_sess["token_hash"],
                            mapped_uid,
                            r_sess["created_at"],
                            r_sess["expires_at"],
                            r_sess["last_seen_at"],
                        ),
                    )

            for r_rep in rconn.execute("SELECT * FROM image_reports").fetchall():
                lconn.execute(
                    """
                    INSERT OR IGNORE INTO image_reports (word_id, reporter_key, username, note, created_at)
                    VALUES (?, ?, ?, ?, ?)
                    """,
                    (
                        r_rep["word_id"],
                        r_rep["reporter_key"],
                        r_rep["username"],
                        r_rep["note"],
                        r_rep["created_at"],
                    ),
                )
            lconn.commit()

    def push_snapshot_now(self) -> bool:
        if not self.enabled or not self.db_path.is_file():
            return False
        # Safety invariant: NEVER push over an un-merged remote vault if boot restore failed transiently!
        if self._boot_restore_pending or not self._restored_or_verified_empty:
            self.restore_on_boot_if_needed()
            if self._boot_restore_pending:
                return False

        tmp_fd, tmp_name = tempfile.mkstemp(prefix="cognito_vault_snap_", suffix=".sqlite")
        os.close(tmp_fd)
        tmp_path = Path(tmp_name)
        try:
            # Online hot backup safe with concurrent SQLite WAL writers
            with contextlib.closing(sqlite3.connect(str(self.db_path), timeout=8.0)) as src_conn, contextlib.closing(
                sqlite3.connect(str(tmp_path))
            ) as dst_conn:
                src_conn.backup(dst_conn)
            raw_sqlite = tmp_path.read_bytes()
        finally:
            if tmp_path.exists():
                try:
                    tmp_path.unlink()
                except OSError:
                    pass

        gz_buf = io.BytesIO()
        with gzip.GzipFile(fileobj=gz_buf, mode="wb", compresslevel=6, mtime=0) as gz:
            gz.write(raw_sqlite)
        b64_payload = base64.b64encode(gz_buf.getvalue()).decode("ascii")

        for attempt in range(2):
            if self._remote_sha is None:
                # Fetch current SHA if file already exists remotely (including >1MB fallback via dir listing)
                try:
                    get_req = urllib.request.Request(self._api_url(), headers=self._headers(), method="GET")
                    with _urlopen_safe(get_req, timeout=10) as g_resp:
                        self._remote_sha = json.loads(g_resp.read().decode("utf-8")).get("sha")
                except urllib.error.HTTPError as err:
                    try:
                        if err.code == 403:
                            self._remote_sha = self._lookup_remote_sha_from_dir()
                        elif err.code != 404:
                            self.last_error = f"GET SHA HTTP {err.code}"
                    finally:
                        err.close()
                except Exception as exc:
                    self.last_error = str(exc)

            body: dict[str, Any] = {
                "message": f"vault sync {_now_ms()}",
                "content": b64_payload,
            }
            if self._remote_sha:
                body["sha"] = self._remote_sha

            put_req = urllib.request.Request(
                self._api_url(),
                data=json.dumps(body).encode("utf-8"),
                headers={**self._headers(), "Content-Type": "application/json"},
                method="PUT",
            )
            try:
                with _urlopen_safe(put_req, timeout=25) as p_resp:
                    resp_data = json.loads(p_resp.read().decode("utf-8"))
                    content_obj = resp_data.get("content") or {}
                    if content_obj.get("sha"):
                        self._remote_sha = content_obj["sha"]
                    self.last_sync_at = _now_ms()
                    self.last_error = ""
                    return True
            except urllib.error.HTTPError as err:
                try:
                    if err.code in (409, 422) and attempt == 0:
                        # SHA conflict: merge remote updates first so concurrent container writes never clobber!
                        self._remote_sha = None
                        self.restore_on_boot_if_needed()
                        continue
                    self.last_error = f"PUT HTTP {err.code}"
                    return False
                finally:
                    err.close()
            except Exception as exc:
                self.last_error = str(exc)
                return False
        return False

    def mark_dirty(self, immediate: bool = False) -> None:
        if not self.enabled:
            return
        with self._lock:
            self._dirty = True
            if immediate:
                self._urgent = True
        self._wake_event.set()

    def start_background_worker(self) -> None:
        if not self.enabled or (self._worker and self._worker.is_alive()):
            return
        self._stop_event.clear()
        self._worker = threading.Thread(target=self._run_loop, name="cognito-vault-sync", daemon=True)
        self._worker.start()

    def stop_and_flush(self, timeout: float = 5.0) -> None:
        self._stop_event.set()
        self._wake_event.set()
        if self._worker and self._worker.is_alive():
            self._worker.join(timeout=timeout)
        with self._lock:
            still_dirty = self._dirty
            self._dirty = False
        if still_dirty and self.enabled:
            self.push_snapshot_now()

    def _run_loop(self) -> None:
        while not self._stop_event.is_set():
            self._wake_event.wait(timeout=30.0)
            self._wake_event.clear()
            if self._stop_event.is_set():
                break
            with self._lock:
                if not self._dirty:
                    continue
                urgent = self._urgent
            # Coalesce rapid clicks (0.25s for auth, 2.0s for rapid Leitner clicks)
            delay = 0.25 if urgent else 2.0
            self._stop_event.wait(timeout=delay)
            with self._lock:
                self._dirty = False
                self._urgent = False
            ok = self.push_snapshot_now()
            if not ok and not self._stop_event.is_set():
                with self._lock:
                    self._dirty = True


class CognitoBackend:
    """Thread-safe SQLite WAL backend for Auth, Durable User State, and Image Reports."""

    def __init__(
        self,
        db_path: str | Path,
        bundle_path: str | Path | None = None,
        public_mode: bool = False,
        admin_username: str | None = None,
        admin_password: str | None = None,
        vault_replicator: GitHubVaultReplicator | None = None,
    ):
        self.db_path = Path(db_path)
        self.db_path.parent.mkdir(parents=True, exist_ok=True)
        self.public_mode = bool(public_mode)
        self._write_lock = threading.RLock()
        self._rate_lock = threading.Lock()
        self._auth_attempts: dict[str, list[float]] = {}

        self.valid_word_ids: set[str] = set()
        if bundle_path and Path(bundle_path).is_file():
            self._load_valid_word_ids(Path(bundle_path))

        self.vault = vault_replicator or GitHubVaultReplicator(self.db_path)
        if self.vault.enabled:
            self.vault.restore_on_boot_if_needed()

        self._init_schema()

        seed_admin_user = (admin_username or os.environ.get("COGNITO_ADMIN_USERNAME") or "").strip()
        seed_admin_pass = (admin_password or os.environ.get("COGNITO_ADMIN_PASSWORD") or "").strip()
        if seed_admin_user and seed_admin_pass:
            self.ensure_admin_account(seed_admin_user, seed_admin_pass)

        if self.vault.enabled:
            self.vault.start_background_worker()

    def _load_valid_word_ids(self, bundle_path: Path) -> None:
        try:
            raw = bundle_path.read_text(encoding="utf-8")
            s = raw.find("[")
            e = raw.rfind("]")
            if s >= 0 and e > s:
                items = json.loads(raw[s : e + 1])
                self.valid_word_ids = {str(it["id"]) for it in items if isinstance(it, dict) and it.get("id")}
        except Exception:
            self.valid_word_ids = set()

    @contextlib.contextmanager
    def _connect(self):
        conn = sqlite3.connect(str(self.db_path), timeout=10.0)
        try:
            conn.row_factory = sqlite3.Row
            conn.execute("PRAGMA journal_mode=WAL")
            conn.execute("PRAGMA synchronous=FULL")
            conn.execute("PRAGMA foreign_keys=ON")
            conn.execute("PRAGMA busy_timeout=8000")
            yield conn
        finally:
            conn.close()

    def _init_schema(self) -> None:
        with self._write_lock, self._connect() as conn:
            conn.executescript(
                """
                CREATE TABLE IF NOT EXISTS users (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    username_norm TEXT NOT NULL UNIQUE,
                    display_username TEXT NOT NULL,
                    password_salt TEXT NOT NULL,
                    password_hash TEXT NOT NULL,
                    is_admin INTEGER NOT NULL DEFAULT 0,
                    state_json TEXT NOT NULL DEFAULT '{}',
                    state_rev INTEGER NOT NULL DEFAULT 0,
                    created_at INTEGER NOT NULL,
                    updated_at INTEGER NOT NULL
                );

                CREATE TABLE IF NOT EXISTS sessions (
                    token_hash TEXT PRIMARY KEY,
                    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                    created_at INTEGER NOT NULL,
                    expires_at INTEGER NOT NULL,
                    last_seen_at INTEGER NOT NULL
                );

                CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);

                CREATE TABLE IF NOT EXISTS image_reports (
                    word_id TEXT NOT NULL,
                    reporter_key TEXT NOT NULL,
                    username TEXT NOT NULL DEFAULT 'guest',
                    note TEXT NOT NULL DEFAULT '',
                    created_at INTEGER NOT NULL,
                    PRIMARY KEY (word_id, reporter_key)
                );

                CREATE INDEX IF NOT EXISTS idx_image_reports_word ON image_reports(word_id);
                """
            )
            conn.commit()

    def close(self) -> None:
        if self.vault.enabled:
            self.vault.stop_and_flush(timeout=5.0)

    def check_rate_limit(self, client_ip: str, limit: int = 45, window_sec: float = 60.0) -> bool:
        now = time.monotonic()
        key = client_ip or "unknown"
        with self._rate_lock:
            if len(self._auth_attempts) > 2048:
                stale_keys = [
                    k for k, ts_list in self._auth_attempts.items()
                    if not ts_list or (now - ts_list[-1]) >= window_sec
                ]
                for sk in stale_keys:
                    self._auth_attempts.pop(sk, None)
            bucket = [t for t in self._auth_attempts.get(key, []) if now - t < window_sec]
            if len(bucket) >= limit:
                self._auth_attempts[key] = bucket
                return False
            bucket.append(now)
            self._auth_attempts[key] = bucket
            return True

    def check_failed_login_limit(self, client_ip: str, raw_username: Any, window_sec: float = 60.0) -> bool:
        """Blocks password brute-force per (IP, username) and per username even if X-Forwarded-For is rotated."""
        now = time.monotonic()
        norm_u = normalize_digits_ascii(str(raw_username or "")).strip().lower()[:40] or "_"
        ip = client_ip or "unknown"
        with self._rate_lock:
            pair_bucket = [t for t in self._auth_attempts.get(f"fail_ip:{ip}:{norm_u}", []) if now - t < window_sec]
            user_bucket = [t for t in self._auth_attempts.get(f"fail_u:{norm_u}", []) if now - t < window_sec]
            return len(pair_bucket) < 12 and len(user_bucket) < 20

    def record_failed_login(self, client_ip: str, raw_username: Any, window_sec: float = 60.0) -> None:
        now = time.monotonic()
        norm_u = normalize_digits_ascii(str(raw_username or "")).strip().lower()[:40] or "_"
        ip = client_ip or "unknown"
        with self._rate_lock:
            for k in (f"fail_ip:{ip}:{norm_u}", f"fail_u:{norm_u}"):
                bucket = [t for t in self._auth_attempts.get(k, []) if now - t < window_sec]
                bucket.append(now)
                self._auth_attempts[k] = bucket

    def _sync_user_reported_images_in_tx(
        self,
        conn: sqlite3.Connection,
        user_id: int,
        username: str,
        state: dict[str, Any],
    ) -> None:
        """Syncs state.reportedImages & imgrep tombstones into image_reports so offline/pre-signup reports reach Admin."""
        rep_map = state.get("reportedImages") or {}
        tb_map = state.get("tombstones") or state.get("_tombstones") or {}
        reporter_key = f"u:{user_id}"
        uname = str(username or "user")

        for wid, raw_ts in rep_map.items():
            w = str(wid or "").strip()
            if not w or len(w) > 80:
                continue
            if self.valid_word_ids and w not in self.valid_word_ids:
                continue
            ts = _safe_ts(raw_ts) or _now_ms()
            conn.execute(
                """
                INSERT INTO image_reports (word_id, reporter_key, username, note, created_at)
                VALUES (?, ?, ?, '', ?)
                ON CONFLICT(word_id, reporter_key) DO UPDATE SET
                    username = excluded.username,
                    created_at = MAX(image_reports.created_at, excluded.created_at)
                """,
                (w, reporter_key, uname, ts),
            )

        for tb_key, tb_ts in tb_map.items():
            if isinstance(tb_key, str) and tb_key.startswith("imgrep:") and _safe_ts(tb_ts) > 0:
                w = tb_key[7:].strip()
                if w and w not in rep_map:
                    conn.execute(
                        "DELETE FROM image_reports WHERE word_id = ? AND reporter_key = ?",
                        (w, reporter_key),
                    )

    def ensure_admin_account(self, username: str, password: str) -> None:
        ok_u, disp, norm, _ = validate_username(username)
        ok_p, pwd, _ = validate_password(password)
        if not (ok_u and ok_p):
            return
        now = _now_ms()
        with self._write_lock, self._connect() as conn:
            row = conn.execute("SELECT id, password_salt, password_hash FROM users WHERE username_norm = ?", (norm,)).fetchone()
            if not row:
                salt_hex, hash_hex = hash_password(pwd)
                init_state = json.dumps(sanitize_user_state({}), ensure_ascii=False, separators=(",", ":"))
                conn.execute(
                    """
                    INSERT INTO users (
                        username_norm, display_username, password_salt, password_hash,
                        is_admin, state_json, state_rev, created_at, updated_at
                    ) VALUES (?, ?, ?, ?, 1, ?, 1, ?, ?)
                    """,
                    (norm, disp, salt_hex, hash_hex, init_state, now, now),
                )
            else:
                conn.execute("UPDATE users SET is_admin = 1 WHERE id = ?", (row["id"],))
            conn.commit()

    def _issue_session(self, conn: sqlite3.Connection, user_id: int) -> str:
        raw_token = secrets.token_urlsafe(32)
        tok_hash = hashlib.sha256(raw_token.encode("utf-8")).hexdigest()
        now = _now_ms()
        conn.execute(
            """
            INSERT INTO sessions (token_hash, user_id, created_at, expires_at, last_seen_at)
            VALUES (?, ?, ?, ?, ?)
            """,
            (tok_hash, user_id, now, now + SESSION_TTL_MS, now),
        )
        return raw_token

    def get_user_by_token(self, raw_token: str | None) -> dict[str, Any] | None:
        if not raw_token or not isinstance(raw_token, str) or len(raw_token) < 16:
            return None
        tok_hash = hashlib.sha256(raw_token.strip().encode("utf-8")).hexdigest()
        now = _now_ms()
        with self._connect() as conn:
            row = conn.execute(
                """
                SELECT s.token_hash, s.expires_at, s.last_seen_at,
                       u.id, u.username_norm, u.display_username, u.is_admin, u.state_json, u.state_rev, u.updated_at
                FROM sessions s
                JOIN users u ON u.id = s.user_id
                WHERE s.token_hash = ?
                """,
                (tok_hash,),
            ).fetchone()
            if not row:
                return None
            if int(row["expires_at"]) < now:
                with self._write_lock:
                    conn.execute("DELETE FROM sessions WHERE token_hash = ?", (tok_hash,))
                    conn.commit()
                return None

            # Sliding session renewal at most once per hour to avoid unnecessary write amplification
            if now - int(row["last_seen_at"]) > 3600 * 1000:
                with self._write_lock:
                    conn.execute(
                        "UPDATE sessions SET last_seen_at = ?, expires_at = ? WHERE token_hash = ?",
                        (now, now + SESSION_TTL_MS, tok_hash),
                    )
                    conn.commit()

            try:
                parsed_state = sanitize_user_state(json.loads(row["state_json"] or "{}"))
            except Exception:
                parsed_state = sanitize_user_state({})

            return {
                "id": int(row["id"]),
                "username": row["display_username"],
                "usernameNorm": row["username_norm"],
                "isAdmin": bool(row["is_admin"]),
                "state": parsed_state,
                "stateRev": int(row["state_rev"] or 0),
                "updatedAt": int(row["updated_at"] or 0),
            }

    def register_user(
        self,
        raw_username: Any,
        raw_password: Any,
        initial_state: Any = None,
        admin_boot_key: str | None = None,
    ) -> tuple[int, dict[str, Any]]:
        ok_u, disp, norm, err_u = validate_username(raw_username)
        if not ok_u:
            return 400, {"ok": False, "error": err_u}
        ok_p, pwd, err_p = validate_password(raw_password)
        if not ok_p:
            return 400, {"ok": False, "error": err_p}

        expected_boot = (os.environ.get("COGNITO_ADMIN_BOOT_KEY") or "").strip()
        grant_admin = bool(expected_boot and admin_boot_key and hmac.compare_digest(expected_boot, str(admin_boot_key)))
        if norm in RESERVED_ADMIN_USERNAMES and not grant_admin:
            return 409, {"ok": False, "error": "این نام کاربری رزرو شده است؛ لطفاً نام کاربری دیگری انتخاب کنید."}

        clean_state = sanitize_user_state(initial_state)
        state_str = json.dumps(clean_state, ensure_ascii=False, separators=(",", ":"))
        if len(state_str.encode("utf-8")) > MAX_STATE_BYTES:
            return 413, {"ok": False, "error": "حجم اطلاعات بیش از حد مجاز است."}

        salt_hex, hash_hex = hash_password(pwd)
        now = _now_ms()

        with self._write_lock, self._connect() as conn:
            exists = conn.execute("SELECT id FROM users WHERE username_norm = ?", (norm,)).fetchone()
            if exists:
                return 409, {"ok": False, "error": "این نام کاربری قبلاً ثبت شده است. اگر متعلق به شماست، از تب «ورود به حساب» وارد شوید."}

            cur = conn.execute(
                """
                INSERT INTO users (
                    username_norm, display_username, password_salt, password_hash,
                    is_admin, state_json, state_rev, created_at, updated_at
                ) VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?)
                """,
                (norm, disp, salt_hex, hash_hex, 1 if grant_admin else 0, state_str, now, now),
            )
            uid = int(cur.lastrowid)
            self._sync_user_reported_images_in_tx(conn, uid, disp, clean_state)
            token = self._issue_session(conn, uid)
            conn.commit()

        self.vault.mark_dirty(immediate=True)
        return 201, {
            "ok": True,
            "token": token,
            "user": {"username": disp, "isAdmin": grant_admin},
            "state": clean_state,
            "stateRev": 1,
            "serverTime": now,
        }

    def login_user(
        self,
        raw_username: Any,
        raw_password: Any,
        guest_state: Any = None,
        client_ip: str = "unknown",
    ) -> tuple[int, dict[str, Any]]:
        if not self.check_failed_login_limit(client_ip, raw_username):
            return 429, {"ok": False, "error": "تعداد تلاش‌های ناموفق بیش از حد مجاز است؛ لطفاً یک دقیقه صبر کنید."}
        ok_u, _, norm, err_u = validate_username(raw_username)
        if not ok_u:
            return 400, {"ok": False, "error": err_u}
        if not isinstance(raw_password, str) or not raw_password:
            return 400, {"ok": False, "error": "لطفاً رمز عبور را وارد کنید."}
        pwd = normalize_digits_ascii(raw_password)

        now = _now_ms()
        with self._write_lock, self._connect() as conn:
            row = conn.execute(
                "SELECT * FROM users WHERE username_norm = ?",
                (norm,),
            ).fetchone()
            if not row or not verify_password(pwd, row["password_salt"], row["password_hash"]):
                self.record_failed_login(client_ip, norm)
                return 401, {"ok": False, "error": "نام کاربری یا رمز عبور اشتباه است."}

            try:
                stored_state = sanitize_user_state(json.loads(row["state_json"] or "{}"))
            except Exception:
                stored_state = sanitize_user_state({})

            state_rev = int(row["state_rev"] or 0)
            did_merge = False
            if isinstance(guest_state, dict) and guest_state:
                merged = merge_user_states(stored_state, guest_state)
                merged_str = json.dumps(merged, ensure_ascii=False, separators=(",", ":"))
                if len(merged_str.encode("utf-8")) <= MAX_STATE_BYTES and merged != stored_state:
                    stored_state = merged
                    state_rev += 1
                    did_merge = True
                    conn.execute(
                        "UPDATE users SET state_json = ?, state_rev = ?, updated_at = ? WHERE id = ?",
                        (merged_str, state_rev, now, row["id"]),
                    )
                    self._sync_user_reported_images_in_tx(conn, int(row["id"]), row["display_username"], stored_state)

            token = self._issue_session(conn, int(row["id"]))
            conn.commit()

        if did_merge:
            self.vault.mark_dirty(immediate=False)
        else:
            self.vault.mark_dirty(immediate=False)

        return 200, {
            "ok": True,
            "token": token,
            "user": {"username": row["display_username"], "isAdmin": bool(row["is_admin"])},
            "state": stored_state,
            "stateRev": state_rev,
            "serverTime": now,
        }

    def logout_token(self, raw_token: str | None) -> None:
        if not raw_token:
            return
        tok_hash = hashlib.sha256(raw_token.strip().encode("utf-8")).hexdigest()
        with self._write_lock, self._connect() as conn:
            conn.execute("DELETE FROM sessions WHERE token_hash = ?", (tok_hash,))
            conn.commit()

    def change_password(
        self,
        user_id: int,
        current_password: Any,
        new_password: Any,
    ) -> tuple[int, dict[str, Any]]:
        if not isinstance(current_password, str) or not current_password:
            return 400, {"ok": False, "error": "لطفاً رمز عبور فعلی را وارد کنید."}
        ok_new, new_pwd, err_new = validate_password(new_password)
        if not ok_new:
            return 400, {"ok": False, "error": err_new}

        cur_pwd = normalize_digits_ascii(current_password)
        now = _now_ms()
        with self._write_lock, self._connect() as conn:
            row = conn.execute("SELECT password_salt, password_hash FROM users WHERE id = ?", (user_id,)).fetchone()
            if not row or not verify_password(cur_pwd, row["password_salt"], row["password_hash"]):
                return 401, {"ok": False, "error": "رمز عبور فعلی اشتباه است."}
            salt_hex, hash_hex = hash_password(new_pwd)
            conn.execute(
                "UPDATE users SET password_salt = ?, password_hash = ?, updated_at = ? WHERE id = ?",
                (salt_hex, hash_hex, now, user_id),
            )
            conn.commit()

        self.vault.mark_dirty(immediate=True)
        return 200, {"ok": True}

    def save_and_merge_user_state(
        self,
        user_id: int,
        incoming_state: Any,
    ) -> tuple[int, dict[str, Any]]:
        if not isinstance(incoming_state, dict):
            return 400, {"ok": False, "error": "ساختار داده نامعتبر است."}

        now = _now_ms()
        with self._write_lock, self._connect() as conn:
            row = conn.execute("SELECT display_username, state_json, state_rev FROM users WHERE id = ?", (user_id,)).fetchone()
            if not row:
                return 404, {"ok": False, "error": "کاربر یافت نشد."}
            try:
                base_state = sanitize_user_state(json.loads(row["state_json"] or "{}"))
            except Exception:
                base_state = sanitize_user_state({})

            merged = merge_user_states(base_state, incoming_state)
            merged_str = json.dumps(merged, ensure_ascii=False, separators=(",", ":"))
            if len(merged_str.encode("utf-8")) > MAX_STATE_BYTES:
                return 413, {"ok": False, "error": "حجم اطلاعات بیش از حد مجاز است."}

            next_rev = int(row["state_rev"] or 0) + 1
            conn.execute(
                "UPDATE users SET state_json = ?, state_rev = ?, updated_at = ? WHERE id = ?",
                (merged_str, next_rev, now, user_id),
            )
            self._sync_user_reported_images_in_tx(conn, user_id, row["display_username"], merged)
            conn.commit()

        self.vault.mark_dirty(immediate=False)
        return 200, {
            "ok": True,
            "state": merged,
            "stateRev": next_rev,
            "savedAt": now,
        }

    def handle_image_report(
        self,
        word_id: Any,
        action: str,
        user: dict[str, Any] | None = None,
        client_id: Any = None,
        note: Any = "",
    ) -> tuple[int, dict[str, Any]]:
        wid = str(word_id or "").strip()
        if not wid or len(wid) > 80:
            return 400, {"ok": False, "error": "شناسهٔ واژه نامعتبر است."}
        if self.valid_word_ids and wid not in self.valid_word_ids:
            return 400, {"ok": False, "error": "واژهٔ مورد نظر یافت نشد."}

        act = str(action or "report").strip().lower()
        if act not in ("report", "unreport"):
            return 400, {"ok": False, "error": "عملیات نامعتبر است."}

        if user and user.get("id"):
            reporter_key = f"u:{user['id']}"
            uname = str(user.get("username") or "user")
        else:
            cid_raw = str(client_id or "anon").strip()[:120]
            cid_hash = hashlib.sha256(cid_raw.encode("utf-8")).hexdigest()[:20]
            reporter_key = f"c:{cid_hash}"
            uname = "مهمان"

        clean_note = str(note or "").strip()[:240]
        now = _now_ms()

        with self._write_lock, self._connect() as conn:
            if act == "report":
                conn.execute(
                    """
                    INSERT INTO image_reports (word_id, reporter_key, username, note, created_at)
                    VALUES (?, ?, ?, ?, ?)
                    ON CONFLICT(word_id, reporter_key) DO UPDATE SET
                        created_at = excluded.created_at,
                        note = CASE WHEN excluded.note != '' THEN excluded.note ELSE image_reports.note END
                    """,
                    (wid, reporter_key, uname, clean_note, now),
                )
            else:
                conn.execute(
                    "DELETE FROM image_reports WHERE word_id = ? AND reporter_key = ?",
                    (wid, reporter_key),
                )
            total_for_word = conn.execute(
                "SELECT COUNT(*) FROM image_reports WHERE word_id = ?",
                (wid,),
            ).fetchone()[0]
            conn.commit()

        self.vault.mark_dirty(immediate=False)
        return 200, {
            "ok": True,
            "wordId": wid,
            "reported": act == "report",
            "reportCount": int(total_for_word),
        }

    def get_image_reports_snapshot(
        self,
        user: dict[str, Any] | None = None,
        client_id: Any = None,
        include_admin_summary: bool = False,
    ) -> dict[str, Any]:
        if user and user.get("id"):
            reporter_key = f"u:{user['id']}"
        elif client_id:
            cid_hash = hashlib.sha256(str(client_id).strip()[:120].encode("utf-8")).hexdigest()[:20]
            reporter_key = f"c:{cid_hash}"
        else:
            reporter_key = ""

        with self._connect() as conn:
            my_ids = []
            if reporter_key:
                rows = conn.execute(
                    "SELECT word_id FROM image_reports WHERE reporter_key = ?",
                    (reporter_key,),
                ).fetchall()
                my_ids = [r["word_id"] for r in rows]

            out: dict[str, Any] = {"ok": True, "myReportedIds": my_ids}
            if include_admin_summary:
                agg = conn.execute(
                    """
                    SELECT word_id,
                           COUNT(*) AS cnt,
                           MAX(created_at) AS last_at,
                           GROUP_CONCAT(DISTINCT username) AS reporters
                    FROM image_reports
                    GROUP BY word_id
                    ORDER BY cnt DESC, last_at DESC
                    LIMIT 300
                    """
                ).fetchall()
                out["summary"] = [
                    {
                        "wordId": r["word_id"],
                        "count": int(r["cnt"]),
                        "lastReportedAt": int(r["last_at"]),
                        "reporters": (r["reporters"] or "").split(",")[:10],
                    }
                    for r in agg
                ]
                out["totalReportedWords"] = len(out["summary"])
            return out

    def get_health_info(self) -> dict[str, Any]:
        with self._connect() as conn:
            users_cnt = conn.execute("SELECT COUNT(*) FROM users").fetchone()[0]
            reports_cnt = conn.execute("SELECT COUNT(*) FROM image_reports").fetchone()[0]
        return {
            "ok": True,
            "publicMode": self.public_mode,
            "usersCount": int(users_cnt),
            "imageReportsCount": int(reports_cnt),
            "vaultEnabled": self.vault.enabled,
            "lastVaultSyncAt": self.vault.last_sync_at,
        }
