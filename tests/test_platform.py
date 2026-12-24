"""Tests for the E Learning Platform.

Built by Abdalmahmoud Adil Alnoor Suliman / عبدالمحمود عادل النور سليمان.
Run with: python3 -m unittest discover -s tests -v
"""
import json
import sys
import tempfile
import threading
import unittest
import urllib.request
from http.server import ThreadingHTTPServer
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from learning import service
from learning.auth import hash_password, verify_password
from learning.certificates import certificate_html, certificate_text
from learning.db import init_db
from learning.seed import seed_demo
from learning.server import make_handler


class PlatformTestCase(unittest.TestCase):
    def setUp(self):
        self.conn = init_db(":memory:")
        seed_demo(self.conn)
        self.student = self.conn.execute(
            "SELECT * FROM users WHERE email='student@demo.local'").fetchone()
        self.instructor = self.conn.execute(
            "SELECT * FROM users WHERE email='instructor@demo.local'").fetchone()
        self.admin = self.conn.execute(
            "SELECT * FROM users WHERE email='admin@demo.local'").fetchone()

    def tearDown(self):
        self.conn.close()


class TestAuth(PlatformTestCase):
    def test_password_hash_round_trip(self):
        stored = hash_password("secret123")
        self.assertTrue(verify_password("secret123", stored))
        self.assertFalse(verify_password("wrong", stored))

    def test_seed_is_idempotent_and_labelled_demo(self):
        result = seed_demo(self.conn)
        self.assertFalse(result["seeded"])
        courses = service.list_courses(self.conn)
        self.assertEqual(len(courses), 8)
        self.assertTrue(all(c["is_demo"] for c in courses))
        self.assertTrue(all(c["is_demo_label"] == "Demo course" for c in courses))

    def test_login_demo_accounts_and_roles(self):
        for email, password, role in [
            ("student@demo.local", "student123", "student"),
            ("instructor@demo.local", "instructor123", "instructor"),
            ("admin@demo.local", "admin123", "admin"),
        ]:
            result = service.login(self.conn, email, password)
            self.assertEqual(result["user"]["role"], role)
            self.assertNotIn("password_hash", result["user"])

    def test_login_rejects_wrong_password(self):
        with self.assertRaises(service.ServiceError) as ctx:
            service.login(self.conn, "student@demo.local", "nope")
        self.assertEqual(ctx.exception.status, 401)

    def test_register_student_then_login(self):
        result = service.register(self.conn, "New Learner", "new@example.com", "learn123")
        self.assertEqual(result["user"]["role"], "student")
        again = service.login(self.conn, "new@example.com", "learn123")
        self.assertTrue(again["token"])

    def test_register_rejects_duplicate_email_and_admin_role(self):
        with self.assertRaises(service.ServiceError):
            service.register(self.conn, "Copy", "student@demo.local", "learn123")
        with self.assertRaises(service.ServiceError) as ctx:
            service.register(self.conn, "Sneaky", "sneaky@example.com", "learn123", role="admin")
        self.assertEqual(ctx.exception.status, 403)

    def test_require_user_enforces_roles(self):
        token = service.login(self.conn, "student@demo.local", "student123")["token"]
        with self.assertRaises(service.ServiceError) as ctx:
            service.require_user(self.conn, token, roles=("admin",))
        self.assertEqual(ctx.exception.status, 403)
        with self.assertRaises(service.ServiceError):
            service.require_user(self.conn, "bad-token")


class TestCatalog(PlatformTestCase):
    def test_search_matches_english_and_arabic(self):
        self.assertTrue(service.list_courses(self.conn, q="python"))
        arabic = service.list_courses(self.conn, q="بايثون")
        self.assertEqual(arabic[0]["title"], "Python for Data Analysis")

    def test_category_and_level_filters(self):
        data = service.list_courses(self.conn, category="Data Science")
        self.assertEqual(len(data), 3)
        beginners = service.list_courses(self.conn, level="Beginner")
        self.assertTrue(all(c["level"] == "Beginner" for c in beginners))

    def test_price_filter_and_sorting(self):
        cheap = service.list_courses(self.conn, max_price=100, sort="price-low")
        self.assertTrue(all(c["price"] <= 100 for c in cheap))
        prices = [c["price"] for c in cheap]
        self.assertEqual(prices, sorted(prices))

    def test_invalid_filters_rejected(self):
        with self.assertRaises(service.ServiceError):
            service.list_courses(self.conn, level="Expert")
        with self.assertRaises(service.ServiceError):
            service.list_courses(self.conn, sort="random")

    def test_categories_have_counts(self):
        categories = service.list_categories(self.conn)
        self.assertEqual(len(categories), 6)
        self.assertEqual(sum(c["course_count"] for c in categories), 8)

    def test_course_detail_has_curriculum_quiz_assignment_reviews(self):
        detail = service.course_detail(self.conn, 1, self.student["id"])
        self.assertEqual(len(detail["modules"]), 3)
        self.assertEqual(detail["lesson_count"], 9)
        self.assertIsNotNone(detail["quiz"])
        self.assertEqual(len(detail["assignments"]), 1)
        self.assertEqual(len(detail["reviews"]), 2)
        self.assertTrue(detail["enrolled"])
        self.assertEqual(detail["progress"]["completed_lessons"], 4)


class TestLearningFlow(PlatformTestCase):
    def test_enroll_is_idempotent_and_awards_points(self):
        before = self.conn.execute("SELECT points FROM users WHERE id=?",
                                   (self.student["id"],)).fetchone()["points"]
        first = service.enroll(self.conn, self.student, 3)
        second = service.enroll(self.conn, self.student, 3)
        self.assertFalse(first["already_enrolled"])
        self.assertTrue(second["already_enrolled"])
        after = self.conn.execute("SELECT points FROM users WHERE id=?",
                                  (self.student["id"],)).fetchone()["points"]
        self.assertEqual(after, before + 10)

    def test_complete_lesson_progress_and_no_double_points(self):
        service.enroll(self.conn, self.student, 3)
        lesson = self.conn.execute(
            "SELECT id FROM lessons WHERE course_id=3 ORDER BY position LIMIT 1").fetchone()
        result = service.complete_lesson(self.conn, self.student, lesson["id"])
        self.assertEqual(result["progress"]["completed_lessons"], 1)
        points = result["points"]
        again = service.complete_lesson(self.conn, self.student, lesson["id"])
        self.assertTrue(again["already_completed"])
        self.assertEqual(again["points"], points)

    def test_complete_lesson_requires_enrollment(self):
        lesson = self.conn.execute(
            "SELECT id FROM lessons WHERE course_id=3 AND is_preview=0 ORDER BY position LIMIT 1").fetchone()
        with self.assertRaises(service.ServiceError) as ctx:
            service.complete_lesson(self.conn, self.student, lesson["id"])
        self.assertEqual(ctx.exception.status, 403)

    def test_quiz_hides_answers_and_scores_attempt(self):
        quiz = service.get_quiz(self.conn, 1)
        self.assertNotIn("correct_index", quiz["questions"][0])
        full = service.get_quiz(self.conn, 1, include_answers=True)
        answers = [q["correct_index"] for q in full["questions"]]
        result = service.attempt_quiz(self.conn, self.student, quiz["id"], answers)
        self.assertEqual(result["score"], 100)
        self.assertTrue(result["passed"])
        badges = [r["code"] for r in self.conn.execute(
            "SELECT code FROM badges WHERE user_id=?", (self.student["id"],)).fetchall()]
        self.assertIn("quiz-master", badges)

    def test_quiz_wrong_answers_fail_with_feedback(self):
        quiz = service.get_quiz(self.conn, 1, include_answers=True)
        answers = [(q["correct_index"] + 1) % len(q["options"]) for q in quiz["questions"]]
        result = service.attempt_quiz(self.conn, self.student, quiz["id"], answers)
        self.assertEqual(result["score"], 0)
        self.assertFalse(result["passed"])
        self.assertTrue(all(f["explanation"] for f in result["feedback"]))

    def test_quiz_requires_all_answers(self):
        quiz = service.get_quiz(self.conn, 1)
        with self.assertRaises(service.ServiceError):
            service.attempt_quiz(self.conn, self.student, quiz["id"], [1])

    def test_assignment_submission_metadata_and_points(self):
        assignment = service.list_assignments(self.conn, 1)[0]
        submission = service.submit_assignment(
            self.conn, self.student, assignment["id"],
            {"title": "Sales analysis", "notes": "Done", "file_name": "report.pdf",
             "file_size_kb": 240})
        self.assertEqual(submission["status"], "submitted")
        self.assertEqual(len(service.my_submissions(self.conn, self.student)), 1)

    def test_assignment_rejects_oversized_metadata(self):
        assignment = service.list_assignments(self.conn, 1)[0]
        with self.assertRaises(service.ServiceError):
            service.submit_assignment(self.conn, self.student, assignment["id"],
                                      {"title": "Big", "file_size_kb": 999999})

    def test_certificate_after_completing_course(self):
        # Course 5 has six lessons and the demo student finished all of them.
        cert = service.issue_certificate(self.conn, self.student, 5)
        self.assertEqual(cert["student_name"], "Demo Student")
        self.assertIn("Demo Student", cert["text"])
        self.assertIn("Abdalmahmoud Adil Alnoor Suliman", cert["html"])
        verified = service.verify_certificate(self.conn, cert["code"])
        self.assertEqual(verified["course_title"], "Business Analytics for Managers")
        again = service.issue_certificate(self.conn, self.student, 5)
        self.assertEqual(again["code"], cert["code"])

    def test_certificate_blocked_before_completion(self):
        with self.assertRaises(service.ServiceError) as ctx:
            service.issue_certificate(self.conn, self.student, 1)
        self.assertEqual(ctx.exception.status, 403)

    def test_certificate_escapes_html(self):
        html = certificate_html("<script>x</script>", "Course", "CERT-1", "2026-01-01")
        self.assertNotIn("<script>x</script>", html)
        self.assertIn("&lt;script&gt;", html)
        text = certificate_text("Amina", "Python", "CERT-2", "2026-01-01")
        self.assertIn("Amina", text)


class TestSocialAndDashboards(PlatformTestCase):
    def test_review_updates_rating(self):
        result = service.add_review(self.conn, self.student, 3, 5, "Excellent demo course")
        self.assertEqual(result["rating"], 5.0)
        updated = service.add_review(self.conn, self.student, 3, 4, "Still great")
        self.assertEqual(updated["rating"], 4.0)
        self.assertEqual(updated["review_count"], 1)

    def test_review_rejects_bad_rating(self):
        with self.assertRaises(service.ServiceError):
            service.add_review(self.conn, self.student, 3, 9, "Too much")

    def test_wishlist_toggle(self):
        self.assertTrue(service.toggle_wishlist(self.conn, self.student, 4)["wishlisted"])
        self.assertFalse(service.toggle_wishlist(self.conn, self.student, 4)["wishlisted"])
        wished = service.my_wishlist(self.conn, self.student)
        self.assertEqual({c["id"] for c in wished}, {3, 6})

    def test_notifications_list_and_mark_read(self):
        notes = service.list_notifications(self.conn, self.student)
        self.assertGreaterEqual(notes["unread"], 2)
        service.mark_notifications_read(self.conn, self.student)
        self.assertEqual(service.list_notifications(self.conn, self.student)["unread"], 0)

    def test_student_dashboard_gamification(self):
        dashboard = service.student_dashboard(self.conn, self.student)
        self.assertEqual(dashboard["points"], 260)
        self.assertEqual(dashboard["streak"], 5)
        self.assertEqual(dashboard["level"], 2)
        self.assertGreaterEqual(len(dashboard["badges"]), 3)
        self.assertEqual(dashboard["enrolled_count"], 4)

    def test_leaderboard_orders_by_points(self):
        board = service.leaderboard(self.conn)
        self.assertEqual(board[0]["email"] if "email" in board[0] else board[0]["name"],
                         "Demo Student")
        points = [row["points"] for row in board]
        self.assertEqual(points, sorted(points, reverse=True))

    def test_instructor_creates_course_module_and_lesson(self):
        course = service.create_course(self.conn, self.instructor, {
            "title": "Data Storytelling Studio", "title_ar": "استوديو سرد البيانات",
            "subtitle": "Tell stories with charts", "category": "Data Science",
            "level": "Intermediate", "price": 119, "duration_hours": 6,
            "first_module": "Story basics", "first_lesson": "Find the story",
        })
        self.assertEqual(course["lesson_count"], 1)
        module = service.add_module(self.conn, self.instructor, course["id"], "Charts")
        lesson = service.add_lesson(self.conn, self.instructor, course["id"], {
            "module_id": module["id"], "title": "Choose the right chart",
            "content": "Match chart to question", "duration_minutes": 14,
            "lesson_type": "lab",
        })
        self.assertEqual(lesson["lesson_type"], "lab")
        detail = service.course_detail(self.conn, course["id"])
        self.assertEqual(detail["lesson_count"], 2)

    def test_instructor_cannot_edit_others_course(self):
        other = self.conn.execute(
            "SELECT * FROM users WHERE email='mentor@demo.local'").fetchone()
        with self.assertRaises(service.ServiceError) as ctx:
            service.add_module(self.conn, other, 1, "Hijack module")
        self.assertEqual(ctx.exception.status, 403)

    def test_instructor_dashboard_totals(self):
        dashboard = service.instructor_dashboard(self.conn, self.instructor)
        self.assertEqual(dashboard["course_count"], 4)
        self.assertGreater(dashboard["student_count"], 0)
        self.assertGreater(dashboard["revenue"], 0)

    def test_admin_analytics_charts_and_totals(self):
        analytics = service.admin_analytics(self.conn)
        self.assertEqual(analytics["totals"]["courses"], 8)
        self.assertEqual(analytics["totals"]["enrollments"], 12)
        self.assertGreater(analytics["totals"]["revenue"], 0)
        self.assertGreater(analytics["totals"]["completion_rate"], 0)
        self.assertEqual(len(analytics["by_category"]), 6)
        self.assertGreaterEqual(len(analytics["monthly"]), 4)
        self.assertEqual(len(analytics["top_courses"]), 5)
        self.assertIn("demo", analytics["note"].lower())


class TestHttpApi(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), make_handler(str(Path(cls.tmp.name) / "test.db")))
        cls.port = cls.server.server_address[1]
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        cls.tmp.cleanup()

    def request(self, path, method="GET", payload=None, token=None):
        data = json.dumps(payload).encode() if payload is not None else None
        req = urllib.request.Request(
            f"http://127.0.0.1:{self.port}{path}", data=data, method=method,
            headers={"Content-Type": "application/json",
                     **({"Authorization": f"Bearer {token}"} if token else {})})
        try:
            with urllib.request.urlopen(req, timeout=5) as response:
                return response.status, json.loads(response.read().decode())
        except urllib.error.HTTPError as exc:
            return exc.code, json.loads(exc.read().decode())

    def test_health_and_catalog(self):
        status, body = self.request("/api/health")
        self.assertEqual(status, 200)
        self.assertTrue(body["ok"])
        status, body = self.request("/api/courses?q=python")
        self.assertEqual(status, 200)
        self.assertGreaterEqual(body["count"], 1)

    def test_login_enroll_and_dashboard_flow(self):
        status, body = self.request("/api/auth/login", "POST",
                                    {"email": "student@demo.local", "password": "student123"})
        self.assertEqual(status, 200)
        token = body["token"]
        status, body = self.request("/api/enrollments", "POST", {"course_id": 3}, token)
        self.assertEqual(status, 201)
        status, body = self.request("/api/student/dashboard", token=token)
        self.assertEqual(status, 200)
        self.assertGreaterEqual(body["enrolled_count"], 4)

    def test_admin_analytics_requires_admin(self):
        _, body = self.request("/api/auth/login", "POST",
                               {"email": "student@demo.local", "password": "student123"})
        status, _ = self.request("/api/admin/analytics", token=body["token"])
        self.assertEqual(status, 403)
        _, body = self.request("/api/auth/login", "POST",
                               {"email": "admin@demo.local", "password": "admin123"})
        status, analytics = self.request("/api/admin/analytics", token=body["token"])
        self.assertEqual(status, 200)
        self.assertIn("monthly", analytics)

    def test_unknown_route_is_404(self):
        status, _ = self.request("/api/unknown")
        self.assertEqual(status, 404)


if __name__ == "__main__":
    unittest.main()
