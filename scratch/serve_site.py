#!/usr/local/bin/python3
"""
Production-ready Threaded HTTP/1.1 Server for Cognito (Postgrad-English).
Serves allowlisted static assets (with ETag + cached Gzip compression),
Auth & Durable SQLite+Vault User State APIs, Unrelated-Image Reporting,
and Admin Live AI Image Queue.
"""

from __future__ import annotations

import argparse
import functools
import gzip
import hashlib
import http.cookies
import http.server
import json
import mimetypes
import os
import posixpath
import signal
import sys
import threading
import urllib.parse
from pathlib import Path

DEFAULT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
DEFAULT_HOST = "127.0.0.1"
DEFAULT_PORT = 8420

SCRATCH_DIR = os.path.join(DEFAULT_ROOT, "scratch")
if SCRATCH_DIR not in sys.path:
    sys.path.insert(0, SCRATCH_DIR)

from ai_image_engine import AIImageQueueManager, DEFAULT_QUEUE_PATH  # noqa: E402
from cognito_backend import CognitoBackend  # noqa: E402

ALLOWED_DATA_FILES = {
    "/data/exams_bundle.js",
    "/data/vocab_bundle.js",
    "/data/grammar_tips_bundle.js",
    "/data/image_edits.js",
}
ALLOWED_PREFIXES = (
    "/styles/",
    "/js/",
    "/assets/fonts/",
    "/assets/vocab-images/",
)
GZIPPABLE_EXTS = {".html", ".css", ".js", ".json", ".svg"}

_GZIP_CACHE_LOCK = threading.Lock()
_GZIP_CACHE: dict[str, tuple[int, int, bytes, str]] = {}  # abs_path -> (mtime_ns, raw_size, gz_bytes, etag)


def _is_allowed_static_path(url_path: str) -> bool:
    norm = posixpath.normpath(url_path)
    if not norm.startswith("/"):
        norm = "/" + norm
    if "/." in norm or ".." in url_path:
        return False
    if norm in ("/", "/index.html"):
        return True
    if norm in ALLOWED_DATA_FILES:
        return True
    for pfx in ALLOWED_PREFIXES:
        if norm.startswith(pfx) and len(norm) > len(pfx):
            leaf = norm[len(pfx) :]
            if "/" not in leaf and not leaf.startswith("."):
                return True
    return False


def _get_cached_static_asset(abs_path: str, want_gzip: bool) -> tuple[bytes, bool, str, int]:
    st = os.stat(abs_path)
    mtime_ns = st.st_mtime_ns
    raw_size = st.st_size
    ext = os.path.splitext(abs_path)[1].lower()
    etag = f'W/"{mtime_ns:x}-{raw_size:x}"'

    if ext in GZIPPABLE_EXTS and raw_size >= 512:
        with _GZIP_CACHE_LOCK:
            cached = _GZIP_CACHE.get(abs_path)
            if cached and cached[0] == mtime_ns and cached[1] == raw_size:
                gz_bytes, cached_etag = cached[2], cached[3]
            else:
                with open(abs_path, "rb") as f:
                    raw_bytes = f.read()
                gz_bytes = gzip.compress(raw_bytes, compresslevel=6, mtime=0)
                cached_etag = etag
                if len(_GZIP_CACHE) > 64:
                    _GZIP_CACHE.clear()
                _GZIP_CACHE[abs_path] = (mtime_ns, raw_size, gz_bytes, cached_etag)
                if not want_gzip:
                    return raw_bytes, False, cached_etag, mtime_ns

        if want_gzip:
            return gz_bytes, True, etag, mtime_ns

    with open(abs_path, "rb") as f:
        raw_bytes = f.read()
    return raw_bytes, False, etag, mtime_ns


class SiteHTTPRequestHandler(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    timeout = 30

    def __init__(
        self,
        *args,
        directory: str = DEFAULT_ROOT,
        verbose: bool = False,
        ai_queue: AIImageQueueManager | None = None,
        backend: CognitoBackend | None = None,
        **kwargs,
    ):
        self._directory = os.path.abspath(directory)
        self._verbose = verbose
        self._ai_queue = ai_queue
        self._backend = backend
        super().__init__(*args, **kwargs)

    def _client_ip(self) -> str:
        peer = self.client_address[0] if self.client_address else "unknown"
        xff = self.headers.get("X-Forwarded-For") or ""
        if xff and (
            peer.startswith(("127.", "10.", "192.168.", "::1"))
            or any(peer.startswith(f"172.{n}.") for n in range(16, 32))
        ):
            # Take rightmost hop appended by the trusted reverse proxy so client-prepended XFF cannot spoof IP
            parts = [p.strip() for p in xff.split(",") if p.strip()]
            if parts:
                return parts[-1]
        return peer

    def _extract_auth_token(self, body_data: dict | None = None) -> str | None:
        auth_hdr = self.headers.get("Authorization") or ""
        if auth_hdr.lower().startswith("bearer "):
            tok = auth_hdr[7:].strip()
            if tok:
                return tok
        if body_data and isinstance(body_data.get("token"), str) and body_data["token"].strip():
            return body_data["token"].strip()
        raw_cookie = self.headers.get("Cookie") or ""
        if "cognito_session=" in raw_cookie:
            try:
                jar = http.cookies.SimpleCookie()
                jar.load(raw_cookie)
                if "cognito_session" in jar and jar["cognito_session"].value:
                    return jar["cognito_session"].value.strip()
            except Exception:
                pass
        return None

    def _current_user(self, body_data: dict | None = None) -> dict | None:
        if not self._backend:
            return None
        tok = self._extract_auth_token(body_data)
        return self._backend.get_user_by_token(tok)

    def _is_trusted_cors_origin(self, origin: str) -> bool:
        if not origin:
            return False
        try:
            parsed = urllib.parse.urlsplit(origin)
            host = (parsed.hostname or "").lower()
            scheme = (parsed.scheme or "").lower()
        except Exception:
            return False
        if scheme in ("http", "https") and host in ("127.0.0.1", "localhost"):
            return True
        if scheme == "https" and host == "alishamsss.github.io":
            return True
        req_host = (self.headers.get("Host") or "").split(":")[0].strip().lower()
        if req_host and host == req_host:
            return True
        extra = os.environ.get("COGNITO_ALLOWED_ORIGINS") or ""
        if extra:
            allowed_set = {x.strip().rstrip("/").lower() for x in extra.split(",") if x.strip()}
            if origin.rstrip("/").lower() in allowed_set:
                return True
        return False

    def _send_cors_headers(self):
        origin = self.headers.get("Origin") or ""
        if origin and self._is_trusted_cors_origin(origin):
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Vary", "Origin")
            self.send_header("Access-Control-Allow-Credentials", "true")
        else:
            self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, HEAD, OPTIONS")
        self.send_header(
            "Access-Control-Allow-Headers",
            "Content-Type, Accept, Authorization, X-Client-Id",
        )

    def _send_security_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")

    def _send_json(
        self,
        status_code: int,
        payload: dict,
        set_session_cookie: str | None = None,
        clear_session_cookie: bool = False,
    ):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status_code)
        self._send_cors_headers()
        self._send_security_headers()
        is_https = (self.headers.get("X-Forwarded-Proto") or "").strip().lower() == "https"
        sec_attr = "; Secure" if is_https else ""
        if set_session_cookie:
            self.send_header(
                "Set-Cookie",
                f"cognito_session={set_session_cookie}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax{sec_attr}",
            )
        elif clear_session_cookie:
            self.send_header(
                "Set-Cookie",
                f"cognito_session=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax{sec_attr}",
            )
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _read_json_body(self, max_bytes: int = 2 * 1024 * 1024 + 65536) -> tuple[dict | None, str | None, int]:
        try:
            raw_len = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            return None, "Invalid Content-Length", 400
        if raw_len <= 0:
            return None, "Payload size out of bounds", 400
        if raw_len > max_bytes:
            return None, "Payload size out of bounds", 413 if max_bytes > 65536 else 400
        try:
            raw_body = self.rfile.read(raw_len)
            data = json.loads(raw_body.decode("utf-8"))
            if not isinstance(data, dict):
                return None, "JSON object expected", 400
            return data, None, 200
        except Exception as exc:
            return None, f"Invalid JSON: {exc}", 400

    def do_OPTIONS(self):
        self.send_response(204)
        self._send_cors_headers()
        self._send_security_headers()
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_HEAD(self):
        self._handle_get_or_head(head_only=True)

    def do_GET(self):
        self._handle_get_or_head(head_only=False)

    def _handle_get_or_head(self, head_only: bool = False):
        parsed = urllib.parse.urlsplit(self.path)
        route = parsed.path

        if route == "/favicon.ico":
            self.send_response(204)
            self._send_cors_headers()
            self.send_header("Content-Length", "0")
            self.end_headers()
            return

        if route.startswith("/api/"):
            if head_only:
                self.send_response(200)
                self._send_cors_headers()
                self.send_header("Content-Length", "0")
                self.end_headers()
                return
            self._handle_api_get(route, urllib.parse.parse_qs(parsed.query))
            return

        self._serve_static_file(route, parsed.query, head_only=head_only)

    def _serve_static_file(self, url_path: str, query_str: str, head_only: bool = False):
        decoded_path = urllib.parse.unquote(url_path)
        if not _is_allowed_static_path(decoded_path):
            self._send_json(404, {"ok": False, "error": "Not found"})
            return

        rel = "index.html" if decoded_path in ("/", "/index.html") else decoded_path.lstrip("/")
        abs_path = os.path.abspath(os.path.join(self._directory, rel))
        if not abs_path.startswith(self._directory + os.sep) or not os.path.isfile(abs_path):
            self._send_json(404, {"ok": False, "error": "Not found"})
            return

        accept_enc = (self.headers.get("Accept-Encoding") or "").lower()
        want_gzip = "gzip" in accept_enc
        try:
            body_bytes, is_gzipped, etag, _ = _get_cached_static_asset(abs_path, want_gzip)
        except OSError:
            self._send_json(404, {"ok": False, "error": "Not found"})
            return

        is_versioned_img = "/assets/vocab-images/" in decoded_path and "v=" in (query_str or "")
        inm = self.headers.get("If-None-Match")
        if inm and inm.strip() == etag and not is_versioned_img:
            self.send_response(304)
            self._send_cors_headers()
            self._send_security_headers()
            self.send_header("ETag", etag)
            self.end_headers()
            return

        ctype, _ = mimetypes.guess_type(abs_path)
        if not ctype:
            ctype = "application/octet-stream"
        if ctype.startswith("text/") or ctype in ("application/javascript", "application/json"):
            ctype = f"{ctype}; charset=utf-8"

        self.send_response(200)
        self._send_cors_headers()
        self._send_security_headers()
        self.send_header("Content-Type", ctype)
        self.send_header("ETag", etag)
        ext_lower = os.path.splitext(abs_path)[1].lower()
        if is_gzipped:
            self.send_header("Content-Encoding", "gzip")
        if ext_lower in GZIPPABLE_EXTS:
            self.send_header("Vary", "Accept-Encoding")

        if is_versioned_img or rel == "index.html":
            self.send_header("Cache-Control", "no-cache, max-age=0")
        elif rel.startswith("assets/fonts/"):
            self.send_header("Cache-Control", "public, max-age=31536000, immutable")
        elif rel.startswith("assets/vocab-images/"):
            self.send_header("Cache-Control", "public, max-age=86400")
        else:
            self.send_header("Cache-Control", "public, max-age=300, stale-while-revalidate=86400")

        self.send_header("Content-Length", str(len(body_bytes)))
        self.end_headers()
        if not head_only:
            self.wfile.write(body_bytes)

    def _handle_api_get(self, route: str, query: dict[str, list[str]]):
        if route == "/api/health":
            info = self._backend.get_health_info() if self._backend else {"ok": True}
            self._send_json(200, info)
            return

        if route == "/api/auth/me":
            user = self._current_user()
            if not user:
                self._send_json(200, {"ok": True, "authenticated": False})
                return
            self._send_json(
                200,
                {
                    "ok": True,
                    "authenticated": True,
                    "user": {"username": user["username"], "isAdmin": user["isAdmin"]},
                    "state": user["state"],
                    "stateRev": user["stateRev"],
                },
            )
            return

        if route == "/api/user/state":
            user = self._current_user()
            if not user:
                self._send_json(401, {"ok": False, "error": "لطفاً ابتدا وارد حساب کاربری خود شوید."})
                return
            self._send_json(
                200,
                {
                    "ok": True,
                    "user": {"username": user["username"], "isAdmin": user["isAdmin"]},
                    "state": user["state"],
                    "stateRev": user["stateRev"],
                    "updatedAt": user["updatedAt"],
                },
            )
            return

        if route == "/api/image-reports":
            if not self._backend:
                self._send_json(200, {"ok": True, "myReportedIds": []})
                return
            user = self._current_user()
            client_id = (query.get("clientId") or [""])[0] or self.headers.get("X-Client-Id") or ""
            is_admin = bool((user and user.get("isAdmin")) or not self._backend.public_mode)
            snap = self._backend.get_image_reports_snapshot(
                user=user,
                client_id=client_id,
                include_admin_summary=is_admin,
            )
            self._send_json(200, snap)
            return

        if route == "/api/ai-image-queue":
            if self._ai_queue is None:
                self._send_json(200, {"ok": True, "now": 0, "updatedAt": 0, "items": {}})
                return
            try:
                snap = self._ai_queue.get_snapshot()
                self._send_json(200, snap)
            except Exception as exc:
                self._send_json(500, {"ok": False, "error": str(exc)})
            return

        self._send_json(404, {"ok": False, "error": "Not found"})

    def do_POST(self):
        parsed = urllib.parse.urlsplit(self.path)
        route = parsed.path

        if route == "/api/ai-image-queue":
            self._handle_ai_queue_post()
            return

        if not self._backend:
            self._send_json(503, {"ok": False, "error": "سرویس ذخیره‌سازی در دسترس نیست."})
            return

        if route in ("/api/auth/register", "/api/auth/login"):
            client_ip = self._client_ip()
            if not self._backend.check_rate_limit(client_ip, limit=60, window_sec=60.0):
                self._send_json(429, {"ok": False, "error": "تعداد تلاش‌ها بیش از حد مجاز است؛ لطفاً یک دقیقه صبر کنید."})
                return
            data, err, code = self._read_json_body()
            if err or data is None:
                self._send_json(code, {"ok": False, "error": err or "درخواست نامعتبر"})
                return
            if route == "/api/auth/register":
                st, payload = self._backend.register_user(
                    data.get("username"),
                    data.get("password"),
                    initial_state=data.get("state"),
                    admin_boot_key=data.get("adminBootKey"),
                )
            else:
                st, payload = self._backend.login_user(
                    data.get("username"),
                    data.get("password"),
                    guest_state=data.get("guestState"),
                    client_ip=client_ip,
                )
            tok = payload.get("token") if payload.get("ok") else None
            self._send_json(st, payload, set_session_cookie=tok)
            return

        if route == "/api/auth/logout":
            tok = self._extract_auth_token()
            self._backend.logout_token(tok)
            self._send_json(200, {"ok": True}, clear_session_cookie=True)
            return

        if route == "/api/auth/change-password":
            data, err, code = self._read_json_body(max_bytes=65536)
            if err or data is None:
                self._send_json(code, {"ok": False, "error": err or "درخواست نامعتبر"})
                return
            user = self._current_user(data)
            if not user:
                self._send_json(401, {"ok": False, "error": "لطفاً ابتدا وارد حساب کاربری خود شوید."})
                return
            st, payload = self._backend.change_password(
                user["id"],
                data.get("currentPassword"),
                data.get("newPassword"),
            )
            self._send_json(st, payload)
            return

        if route == "/api/user/state":
            data, err, code = self._read_json_body()
            if err or data is None:
                self._send_json(code, {"ok": False, "error": err or "درخواست نامعتبر"})
                return
            user = self._current_user(data)
            if not user:
                self._send_json(401, {"ok": False, "error": "نشست کاربری منقضی شده؛ لطفاً دوباره وارد شوید."})
                return
            st, payload = self._backend.save_and_merge_user_state(
                user["id"],
                data.get("state"),
            )
            self._send_json(st, payload)
            return

        if route == "/api/image-reports":
            data, err, code = self._read_json_body(max_bytes=65536)
            if err or data is None:
                self._send_json(code, {"ok": False, "error": err or "درخواست نامعتبر"})
                return
            user = self._current_user(data)
            st, payload = self._backend.handle_image_report(
                word_id=data.get("wordId"),
                action=str(data.get("action") or "report"),
                user=user,
                client_id=data.get("clientId") or self.headers.get("X-Client-Id"),
                note=data.get("note") or "",
            )
            self._send_json(st, payload)
            return

        self._send_json(404, {"ok": False, "error": "Not found"})

    def _handle_ai_queue_post(self):
        if self._ai_queue is None:
            self._send_json(503, {"ok": False, "error": "AI queue unavailable"})
            return

        data, err, code = self._read_json_body(max_bytes=65536)
        if err or data is None:
            self._send_json(code, {"ok": False, "error": err or "Invalid request"})
            return

        # In public cloud deployment, only authenticated admin can trigger AI regeneration
        if self._backend and self._backend.public_mode:
            user = self._current_user(data)
            if not (user and user.get("isAdmin")):
                self._send_json(403, {"ok": False, "error": "این قابلیت فقط مخصوص مدیر سامانه است."})
                return

        word_id = str(data.get("wordId") or "").strip()
        action = str(data.get("action") or "enqueue").strip().lower()
        if not word_id:
            self._send_json(400, {"ok": False, "error": "Missing wordId"})
            return

        try:
            if action == "cancel":
                rec = self._ai_queue.cancel(word_id)
                snap = self._ai_queue.get_snapshot()
                self._send_json(200, {"ok": True, "action": "cancel", "record": rec, "items": snap["items"]})
            elif action == "enqueue":
                rec = self._ai_queue.enqueue(word_id)
                snap = self._ai_queue.get_snapshot()
                self._send_json(200, {"ok": True, "action": "enqueue", "record": rec, "items": snap["items"]})
            else:
                self._send_json(400, {"ok": False, "error": f"Unsupported action: {action!r}"})
        except ValueError as exc:
            self._send_json(400, {"ok": False, "error": str(exc)})
        except Exception as exc:
            self._send_json(500, {"ok": False, "error": str(exc)})

    def handle(self):
        try:
            super().handle()
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
            self.close_connection = True

    def log_message(self, format, *args):
        if self._verbose:
            super().log_message(format, *args)

    def log_error(self, format, *args):
        if self._verbose or (args and "timed out" not in repr(args[0]).lower()):
            super().log_error(format, *args)


class SiteThreadingHTTPServer(http.server.ThreadingHTTPServer):
    request_queue_size = 128
    daemon_threads = True
    allow_reuse_address = True

    def handle_error(self, request, client_address):
        exc = sys.exc_info()[1]
        if isinstance(exc, (BrokenPipeError, ConnectionResetError, ConnectionAbortedError, TimeoutError)):
            return
        super().handle_error(request, client_address)


def main():
    default_db = os.environ.get("COGNITO_DB_PATH") or os.path.join(SCRATCH_DIR, "cognito_users.db")
    env_public = os.environ.get("COGNITO_PUBLIC_MODE", "").strip().lower() in ("1", "true", "yes")

    parser = argparse.ArgumentParser(description="Serve Cognito static site + Auth/Sync + AI image queue over HTTP/1.1")
    parser.add_argument("--host", default=os.environ.get("HOST") or DEFAULT_HOST)
    parser.add_argument("--port", type=int, default=int(os.environ.get("PORT") or DEFAULT_PORT))
    parser.add_argument("--directory", default=DEFAULT_ROOT)
    parser.add_argument("--queue-file", default=os.environ.get("COGNITO_QUEUE_PATH") or str(DEFAULT_QUEUE_PATH))
    parser.add_argument("--db-file", default=default_db)
    parser.add_argument("--public-mode", action="store_true", default=env_public)
    parser.add_argument("--no-ai-worker", action="store_true")
    parser.add_argument("--verbose", action="store_true")
    args = parser.parse_args()

    directory = os.path.abspath(args.directory)
    bundle_path = os.path.join(directory, "data", "vocab_bundle.js")
    img_dir = os.path.join(directory, "assets", "vocab-images")

    backend = CognitoBackend(
        db_path=args.db_file,
        bundle_path=bundle_path,
        public_mode=args.public_mode,
    )

    ai_queue = AIImageQueueManager(
        queue_path=args.queue_file,
        bundle_path=bundle_path,
        img_dir=img_dir,
        verbose=args.verbose,
    )
    if not args.no_ai_worker:
        ai_queue.start_background_worker(retry_sweep_sec=600.0)

    handler = functools.partial(
        SiteHTTPRequestHandler,
        directory=directory,
        verbose=args.verbose,
        ai_queue=ai_queue,
        backend=backend,
    )
    server = SiteThreadingHTTPServer((args.host, args.port), handler)

    def _shutdown(signum, frame):
        raise SystemExit(0)

    signal.signal(signal.SIGTERM, _shutdown)
    signal.signal(signal.SIGINT, _shutdown)

    try:
        server.serve_forever()
    except (KeyboardInterrupt, SystemExit):
        pass
    finally:
        ai_queue.stop_background_worker(timeout=2.0)
        backend.close()
        server.server_close()


if __name__ == "__main__":
    main()
