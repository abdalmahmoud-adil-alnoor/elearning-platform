"""HTTP server and REST API for the E Learning Platform.

Built by Abdalmahmoud Adil Alnoor Suliman / عبدالمحمود عادل النور سليمان.
Standard library http.server only, with JSON responses and static files.
"""
from __future__ import annotations

import json
import mimetypes
import re
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

from . import service
from .db import init_db
from .seed import seed_demo

ROOT = Path(__file__).resolve().parent.parent
WEB = ROOT / "web"
LIVE_DEMO = ROOT / "live-demo"


def make_handler(db_path=None):
    class Handler(BaseHTTPRequestHandler):
        server_version = "ELearningPlatform/1.0"

        def log_message(self, fmt, *args):  # keep test and demo output clean
            pass

        # ------------------------------------------------------------ util
        def _conn(self):
            conn = init_db(db_path)
            seed_demo(conn)
            return conn

        def _send_json(self, payload, status=200):
            body = json.dumps(payload, ensure_ascii=False).encode()
            self.send_response(status)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def _send_text(self, text, status=200, content_type="text/plain; charset=utf-8"):
            body = text.encode()
            self.send_response(status)
            self.send_header("Content-Type", content_type)
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def _body(self):
            length = int(self.headers.get("Content-Length") or 0)
            if not length:
                return {}
            raw = self.rfile.read(length)
            try:
                return json.loads(raw.decode() or "{}")
            except json.JSONDecodeError:
                raise service.ServiceError("Request body must be valid JSON.")

        def _token(self):
            auth = self.headers.get("Authorization") or ""
            return auth[7:].strip() if auth.lower().startswith("bearer ") else ""

        def _serve_file(self, base: Path, relative: str):
            target = (base / relative).resolve()
            if base.resolve() not in target.parents and target != base.resolve():
                self._send_json({"error": "Not found."}, 404)
                return
            if target.is_dir():
                target = target / "index.html"
            if not target.exists():
                self._send_json({"error": "Not found."}, 404)
                return
            data = target.read_bytes()
            content_type = mimetypes.guess_type(str(target))[0] or "application/octet-stream"
            if content_type.startswith("text/") or content_type == "application/javascript":
                content_type += "; charset=utf-8"
            self.send_response(200)
            self.send_header("Content-Type", content_type)
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)

        # ------------------------------------------------------------ routes
        def do_GET(self):
            parsed = urlparse(self.path)
            path = parsed.path.rstrip("/") or "/"
            query = {k: v[0] for k, v in parse_qs(parsed.query).items()}
            conn = self._conn()
            try:
                if path == "/":
                    return self._serve_file(WEB, "index.html")
                if path.startswith("/static/"):
                    return self._serve_file(WEB, path[len("/static/"):])
                if path == "/live-demo" or path.startswith("/live-demo/"):
                    rel = path[len("/live-demo/"):] if path.startswith("/live-demo/") else "index.html"
                    return self._serve_file(LIVE_DEMO, rel or "index.html")
                if path == "/api/health":
                    return self._send_json({"ok": True, "service": "E Learning Platform",
                                            "credit": "Abdalmahmoud Adil Alnoor Suliman"})
                if path == "/api/categories":
                    return self._send_json({"categories": service.list_categories(conn)})
                if path == "/api/courses":
                    user = service.user_for_token(conn, self._token())
                    courses = service.list_courses(
                        conn, q=query.get("q", ""), category=query.get("category", ""),
                        level=query.get("level", ""), max_price=query.get("max-price") or query.get("max_price"),
                        sort=query.get("sort", "popular"),
                        user_id=user["id"] if user else None)
                    return self._send_json({"courses": courses, "count": len(courses)})
                match = re.fullmatch(r"/api/courses/(\d+)", path)
                if match:
                    user = service.user_for_token(conn, self._token())
                    return self._send_json({"course": service.course_detail(
                        conn, int(match.group(1)), user["id"] if user else None)})
                match = re.fullmatch(r"/api/courses/(\d+)/quiz", path)
                if match:
                    return self._send_json({"quiz": service.get_quiz(conn, int(match.group(1)))})
                match = re.fullmatch(r"/api/courses/(\d+)/assignments", path)
                if match:
                    return self._send_json({"assignments": service.list_assignments(conn, int(match.group(1)))})
                if path == "/api/auth/me":
                    user = service.require_user(conn, self._token())
                    return self._send_json({"user": service.public_user(user)})
                if path == "/api/my/learning":
                    user = service.require_user(conn, self._token())
                    return self._send_json({"courses": service.my_learning(conn, user)})
                if path == "/api/my/wishlist":
                    user = service.require_user(conn, self._token())
                    return self._send_json({"courses": service.my_wishlist(conn, user)})
                if path == "/api/my/certificates":
                    user = service.require_user(conn, self._token())
                    return self._send_json({"certificates": service.my_certificates(conn, user)})
                if path == "/api/my/submissions":
                    user = service.require_user(conn, self._token())
                    return self._send_json({"submissions": service.my_submissions(conn, user)})
                if path == "/api/notifications":
                    user = service.require_user(conn, self._token())
                    return self._send_json(service.list_notifications(conn, user))
                if path == "/api/student/dashboard":
                    user = service.require_user(conn, self._token())
                    return self._send_json(service.student_dashboard(conn, user))
                if path == "/api/instructor/dashboard":
                    user = service.require_user(conn, self._token(), roles=("instructor", "admin"))
                    return self._send_json(service.instructor_dashboard(conn, user))
                if path == "/api/admin/analytics":
                    service.require_user(conn, self._token(), roles=("admin",))
                    return self._send_json(service.admin_analytics(conn))
                if path == "/api/leaderboard":
                    return self._send_json({"leaderboard": service.leaderboard(conn)})
                match = re.fullmatch(r"/api/certificates/verify/([A-Za-z0-9-]+)", path)
                if match:
                    return self._send_json({"certificate": service.verify_certificate(conn, match.group(1))})
                match = re.fullmatch(r"/api/certificates/([A-Za-z0-9-]+)\.(html|txt)", path)
                if match:
                    cert = service.verify_certificate(conn, match.group(1))
                    row = conn.execute("SELECT * FROM certificates WHERE code=?",
                                       (cert["code"],)).fetchone()
                    payload = service.certificate_payload(conn, row)
                    if match.group(2) == "html":
                        return self._send_text(payload["html"], content_type="text/html; charset=utf-8")
                    return self._send_text(payload["text"])
                return self._send_json({"error": "Route not found."}, 404)
            except service.ServiceError as exc:
                return self._send_json({"error": str(exc)}, exc.status)
            finally:
                conn.close()

        def do_POST(self):
            parsed = urlparse(self.path)
            path = parsed.path.rstrip("/") or "/"
            conn = self._conn()
            try:
                payload = self._body()
                if path == "/api/auth/register":
                    result = service.register(conn, payload.get("name"), payload.get("email"),
                                              payload.get("password"), payload.get("role", "student"))
                    return self._send_json(result, 201)
                if path == "/api/auth/login":
                    return self._send_json(service.login(conn, payload.get("email"), payload.get("password")))
                if path == "/api/auth/logout":
                    return self._send_json(service.logout(conn, self._token()))
                if path == "/api/courses":
                    user = service.require_user(conn, self._token(), roles=("instructor", "admin"))
                    return self._send_json({"course": service.create_course(conn, user, payload)}, 201)
                match = re.fullmatch(r"/api/courses/(\d+)/modules", path)
                if match:
                    user = service.require_user(conn, self._token(), roles=("instructor", "admin"))
                    return self._send_json({"module": service.add_module(
                        conn, user, int(match.group(1)), payload.get("title"))}, 201)
                match = re.fullmatch(r"/api/courses/(\d+)/lessons", path)
                if match:
                    user = service.require_user(conn, self._token(), roles=("instructor", "admin"))
                    return self._send_json({"lesson": service.add_lesson(
                        conn, user, int(match.group(1)), payload)}, 201)
                if path == "/api/enrollments":
                    user = service.require_user(conn, self._token())
                    return self._send_json(service.enroll(conn, user, int(payload.get("course_id"))), 201)
                match = re.fullmatch(r"/api/lessons/(\d+)/complete", path)
                if match:
                    user = service.require_user(conn, self._token())
                    return self._send_json(service.complete_lesson(conn, user, int(match.group(1))))
                match = re.fullmatch(r"/api/quizzes/(\d+)/attempt", path)
                if match:
                    user = service.require_user(conn, self._token())
                    return self._send_json(service.attempt_quiz(
                        conn, user, int(match.group(1)), payload.get("answers")))
                match = re.fullmatch(r"/api/assignments/(\d+)/submit", path)
                if match:
                    user = service.require_user(conn, self._token())
                    return self._send_json({"submission": service.submit_assignment(
                        conn, user, int(match.group(1)), payload)}, 201)
                match = re.fullmatch(r"/api/courses/(\d+)/certificate", path)
                if match:
                    user = service.require_user(conn, self._token())
                    return self._send_json({"certificate": service.issue_certificate(
                        conn, user, int(match.group(1)))}, 201)
                match = re.fullmatch(r"/api/courses/(\d+)/reviews", path)
                if match:
                    user = service.require_user(conn, self._token())
                    return self._send_json(service.add_review(
                        conn, user, int(match.group(1)), payload.get("rating"), payload.get("comment")), 201)
                match = re.fullmatch(r"/api/courses/(\d+)/wishlist", path)
                if match:
                    user = service.require_user(conn, self._token())
                    return self._send_json(service.toggle_wishlist(conn, user, int(match.group(1))))
                if path == "/api/notifications/read":
                    user = service.require_user(conn, self._token())
                    return self._send_json(service.mark_notifications_read(conn, user))
                return self._send_json({"error": "Route not found."}, 404)
            except service.ServiceError as exc:
                return self._send_json({"error": str(exc)}, exc.status)
            except (TypeError, ValueError):
                return self._send_json({"error": "Invalid numeric identifier in request."}, 400)
            finally:
                conn.close()

    return Handler


def serve(host="127.0.0.1", port=8000, db_path=None):
    conn = init_db(db_path)
    seed_demo(conn)
    conn.close()
    server = ThreadingHTTPServer((host, port), make_handler(db_path))
    print(f"E Learning Platform running at http://{host}:{port}")
    print("Built by Abdalmahmoud Adil Alnoor Suliman / عبدالمحمود عادل النور سليمان")
    print("Demo accounts: student@demo.local / student123, "
          "instructor@demo.local / instructor123, admin@demo.local / admin123")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
    finally:
        server.server_close()
