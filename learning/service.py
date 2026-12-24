"""Business logic for the E Learning Platform.

Built by Abdalmahmoud Adil Alnoor Suliman / عبدالمحمود عادل النور سليمان.
The service layer is framework free so it can be unit tested directly and
reused by the HTTP server, the CLI and future integrations.
"""
from __future__ import annotations

import json
import re
import secrets
import sqlite3
from datetime import date, timedelta

from .auth import hash_password, new_token, verify_password
from .certificates import certificate_html, certificate_text

ROLES = ("student", "instructor", "admin")
LEVELS = ("Beginner", "Intermediate", "Advanced", "All levels")
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")

BADGE_RULES = [
    ("first-steps", "First Steps", "➤"),
    ("scholar", "Scholar", "✦"),
    ("quiz-master", "Quiz Master", "◎"),
    ("graduate", "Graduate", "🎓"),
    ("rising-star", "Rising Star", "★"),
    ("legend", "Legend", "♛"),
]


class ServiceError(Exception):
    def __init__(self, message: str, status: int = 400):
        super().__init__(message)
        self.status = status


def row_to_dict(row):
    return dict(row) if row is not None else None


def public_user(row) -> dict:
    data = dict(row)
    data.pop("password_hash", None)
    return data


# ---------------------------------------------------------------- auth
def register(conn, name, email, password, role="student"):
    name = (name or "").strip()
    email = (email or "").strip().lower()
    if len(name) < 2:
        raise ServiceError("Please enter your full name.")
    if not EMAIL_RE.match(email):
        raise ServiceError("Please enter a valid email address.")
    if role not in ROLES:
        raise ServiceError("Role must be student, instructor or admin.")
    if role == "admin":
        raise ServiceError("Admin accounts are created by an administrator only.", 403)
    try:
        password_hash = hash_password(password or "")
    except ValueError as exc:
        raise ServiceError(str(exc)) from exc
    try:
        cur = conn.execute(
            "INSERT INTO users(name,email,password_hash,role) VALUES(?,?,?,?)",
            (name, email, password_hash, role),
        )
    except sqlite3.IntegrityError as exc:
        raise ServiceError("An account with this email already exists.", 409) from exc
    user_id = cur.lastrowid
    notify(conn, user_id, "Welcome to E Learning Platform",
           "Explore the catalog and enrol in your first course.", "welcome")
    conn.commit()
    return login(conn, email, password)


def login(conn, email, password):
    row = conn.execute("SELECT * FROM users WHERE email=? COLLATE NOCASE",
                       ((email or "").strip(),)).fetchone()
    if row is None or not verify_password(password or "", row["password_hash"]):
        raise ServiceError("Email or password is incorrect.", 401)
    token = new_token()
    conn.execute("INSERT INTO sessions(token,user_id) VALUES(?,?)", (token, row["id"]))
    conn.commit()
    return {"token": token, "user": public_user(row)}


def user_for_token(conn, token):
    if not token:
        return None
    row = conn.execute(
        "SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token=?",
        (token,),
    ).fetchone()
    return row


def require_user(conn, token, roles=None):
    user = user_for_token(conn, token)
    if user is None:
        raise ServiceError("Please sign in to continue.", 401)
    if roles and user["role"] not in roles:
        raise ServiceError("Your role cannot perform this action.", 403)
    return user


def logout(conn, token):
    conn.execute("DELETE FROM sessions WHERE token=?", (token,))
    conn.commit()
    return {"ok": True}


# ---------------------------------------------------------------- helpers
def notify(conn, user_id, title, body="", kind="info"):
    conn.execute("INSERT INTO notifications(user_id,title,body,kind) VALUES(?,?,?,?)",
                 (user_id, title, body, kind))


def award_points(conn, user_id, points, reason):
    conn.execute("UPDATE users SET points=points+? WHERE id=?", (points, user_id))
    conn.execute("INSERT INTO points_log(user_id,points,reason) VALUES(?,?,?)",
                 (user_id, points, reason))
    touch_streak(conn, user_id)
    check_badges(conn, user_id)


def touch_streak(conn, user_id, today=None):
    today = today or date.today()
    row = conn.execute("SELECT streak,last_active_date FROM users WHERE id=?", (user_id,)).fetchone()
    last = row["last_active_date"]
    if last == today.isoformat():
        return row["streak"]
    if last == (today - timedelta(days=1)).isoformat():
        streak = row["streak"] + 1
    else:
        streak = 1
    conn.execute("UPDATE users SET streak=?,last_active_date=? WHERE id=?",
                 (streak, today.isoformat(), user_id))
    return streak


def grant_badge(conn, user_id, code):
    title, icon = next((t, i) for c, t, i in BADGE_RULES if c == code)
    cur = conn.execute(
        "INSERT OR IGNORE INTO badges(user_id,code,title,icon) VALUES(?,?,?,?)",
        (user_id, code, title, icon),
    )
    if cur.rowcount:
        notify(conn, user_id, f"Badge earned: {title}", "Keep learning to unlock the next badge.", "badge")
    return bool(cur.rowcount)


def check_badges(conn, user_id):
    points = conn.execute("SELECT points FROM users WHERE id=?", (user_id,)).fetchone()["points"]
    if points >= 200:
        grant_badge(conn, user_id, "rising-star")
    if points >= 500:
        grant_badge(conn, user_id, "legend")


def course_rating(conn, course_id):
    row = conn.execute(
        "SELECT COUNT(*) n, COALESCE(AVG(rating),0) avg FROM reviews WHERE course_id=?",
        (course_id,),
    ).fetchone()
    return round(row["avg"], 2), row["n"]


def course_progress(conn, user_id, course_id):
    total = conn.execute("SELECT COUNT(*) c FROM lessons WHERE course_id=?", (course_id,)).fetchone()["c"]
    done = conn.execute(
        "SELECT COUNT(*) c FROM lesson_progress WHERE user_id=? AND course_id=?",
        (user_id, course_id),
    ).fetchone()["c"]
    percent = round(done * 100 / total) if total else 0
    return {"total_lessons": total, "completed_lessons": done, "percent": percent}


def enrich_course(conn, row, user_id=None):
    data = dict(row)
    try:
        data["outcomes"] = json.loads(data.get("outcomes") or "[]")
    except json.JSONDecodeError:
        data["outcomes"] = []
    rating, review_count = course_rating(conn, data["id"])
    data["rating"] = rating
    data["review_count"] = review_count
    data["lesson_count"] = conn.execute(
        "SELECT COUNT(*) c FROM lessons WHERE course_id=?", (data["id"],)).fetchone()["c"]
    data["enrollment_count"] = conn.execute(
        "SELECT COUNT(*) c FROM enrollments WHERE course_id=?", (data["id"],)).fetchone()["c"]
    data["is_demo_label"] = "Demo course" if data.get("is_demo") else ""
    if user_id:
        data["enrolled"] = bool(conn.execute(
            "SELECT 1 FROM enrollments WHERE user_id=? AND course_id=?",
            (user_id, data["id"])).fetchone())
        data["wishlisted"] = bool(conn.execute(
            "SELECT 1 FROM wishlist WHERE user_id=? AND course_id=?",
            (user_id, data["id"])).fetchone())
        data["progress"] = course_progress(conn, user_id, data["id"])
    return data


COURSE_SELECT = """
SELECT c.*, cat.name AS category, cat.name_ar AS category_ar, cat.icon AS category_icon,
       cat.color AS category_color, u.name AS instructor_name
FROM courses c
JOIN categories cat ON cat.id=c.category_id
JOIN users u ON u.id=c.instructor_id
"""


def get_course_row(conn, course_id):
    row = conn.execute(COURSE_SELECT + " WHERE c.id=?", (course_id,)).fetchone()
    if row is None:
        raise ServiceError("Course not found.", 404)
    return row


# ---------------------------------------------------------------- catalog
def list_categories(conn):
    rows = conn.execute(
        "SELECT cat.*, COUNT(c.id) course_count FROM categories cat "
        "LEFT JOIN courses c ON c.category_id=cat.id AND c.is_published=1 "
        "GROUP BY cat.id ORDER BY cat.name"
    ).fetchall()
    return [dict(r) for r in rows]


def list_courses(conn, q="", category="", level="", max_price=None, sort="popular", user_id=None):
    clauses = ["c.is_published=1"]
    params: list = []
    if q:
        clauses.append("(c.title LIKE ? OR c.title_ar LIKE ? OR c.subtitle LIKE ? OR c.description LIKE ?)")
        params += [f"%{q}%"] * 4
    if category:
        clauses.append("(cat.name=? OR cat.name_ar=?)")
        params += [category, category]
    if level:
        if level not in LEVELS:
            raise ServiceError("Unknown level filter.")
        clauses.append("c.level=?")
        params.append(level)
    if max_price is not None:
        try:
            clauses.append("c.price<=?")
            params.append(float(max_price))
        except (TypeError, ValueError) as exc:
            raise ServiceError("Maximum price must be a number.") from exc
    order = {
        "popular": "(SELECT COUNT(*) FROM enrollments e WHERE e.course_id=c.id) DESC, c.id",
        "newest": "c.id DESC",
        "price-low": "c.price ASC, c.id",
        "price-high": "c.price DESC, c.id",
        "rating": "(SELECT COALESCE(AVG(rating),0) FROM reviews r WHERE r.course_id=c.id) DESC, c.id",
        "title": "c.title ASC",
    }.get(sort)
    if order is None:
        raise ServiceError("Unknown sort option.")
    rows = conn.execute(
        COURSE_SELECT + " WHERE " + " AND ".join(clauses) + f" ORDER BY {order}", params
    ).fetchall()
    return [enrich_course(conn, r, user_id) for r in rows]


def course_detail(conn, course_id, user_id=None):
    course = enrich_course(conn, get_course_row(conn, course_id), user_id)
    modules = []
    completed = set()
    if user_id:
        completed = {r["lesson_id"] for r in conn.execute(
            "SELECT lesson_id FROM lesson_progress WHERE user_id=? AND course_id=?",
            (user_id, course_id)).fetchall()}
    for module in conn.execute(
            "SELECT * FROM modules WHERE course_id=? ORDER BY position,id", (course_id,)).fetchall():
        lessons = []
        for lesson in conn.execute(
                "SELECT * FROM lessons WHERE module_id=? ORDER BY position,id", (module["id"],)).fetchall():
            item = dict(lesson)
            item["completed"] = lesson["id"] in completed
            lessons.append(item)
        modules.append({**dict(module), "lessons": lessons})
    course["modules"] = modules
    course["reviews"] = [dict(r) for r in conn.execute(
        "SELECT r.*, u.name AS student_name FROM reviews r JOIN users u ON u.id=r.user_id "
        "WHERE r.course_id=? ORDER BY r.id DESC", (course_id,)).fetchall()]
    quiz = conn.execute("SELECT id,title,pass_score FROM quizzes WHERE course_id=?", (course_id,)).fetchone()
    course["quiz"] = dict(quiz) if quiz else None
    course["assignments"] = [dict(r) for r in conn.execute(
        "SELECT * FROM assignments WHERE course_id=? ORDER BY id", (course_id,)).fetchall()]
    return course


def create_course(conn, instructor, payload):
    title = (payload.get("title") or "").strip()
    if len(title) < 4:
        raise ServiceError("Course title is too short.")
    category_name = (payload.get("category") or "").strip()
    category = conn.execute("SELECT * FROM categories WHERE name=? OR name_ar=?",
                            (category_name, category_name)).fetchone()
    if category is None:
        raise ServiceError("Please choose a valid category.")
    level = payload.get("level") or "Beginner"
    if level not in LEVELS:
        raise ServiceError("Please choose a valid level.")
    try:
        price = float(payload.get("price") or 0)
        hours = float(payload.get("duration_hours") or 0)
    except (TypeError, ValueError) as exc:
        raise ServiceError("Price and duration must be numbers.") from exc
    if price < 0 or hours < 0:
        raise ServiceError("Price and duration cannot be negative.")
    outcomes = payload.get("outcomes") or []
    if isinstance(outcomes, str):
        outcomes = [line.strip() for line in outcomes.splitlines() if line.strip()]
    cur = conn.execute(
        "INSERT INTO courses(title,title_ar,subtitle,description,category_id,instructor_id,level,"
        "language,price,duration_hours,cover_gradient,outcomes,is_demo) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,0)",
        (title, (payload.get("title_ar") or "").strip(),
         (payload.get("subtitle") or "").strip(), (payload.get("description") or "").strip(),
         category["id"], instructor["id"], level, payload.get("language") or "English",
         price, hours, payload.get("cover_gradient") or "linear-gradient(135deg,#6d5df6,#00c2a8)",
         json.dumps(outcomes)),
    )
    course_id = cur.lastrowid
    module_title = (payload.get("first_module") or "Getting started").strip()
    mcur = conn.execute("INSERT INTO modules(course_id,title,position) VALUES(?,?,1)",
                        (course_id, module_title))
    lesson_title = (payload.get("first_lesson") or "").strip()
    if lesson_title:
        conn.execute(
            "INSERT INTO lessons(module_id,course_id,title,content,duration_minutes,lesson_type,position,is_preview)"
            " VALUES(?,?,?,?,10,'video',1,1)",
            (mcur.lastrowid, course_id, lesson_title,
             (payload.get("first_lesson_content") or "Welcome to the course.").strip()),
        )
    conn.commit()
    return course_detail(conn, course_id, instructor["id"])


def add_module(conn, instructor, course_id, title):
    course = get_course_row(conn, course_id)
    _assert_can_edit(instructor, course)
    title = (title or "").strip()
    if len(title) < 3:
        raise ServiceError("Module title is too short.")
    position = conn.execute("SELECT COALESCE(MAX(position),0)+1 p FROM modules WHERE course_id=?",
                            (course_id,)).fetchone()["p"]
    cur = conn.execute("INSERT INTO modules(course_id,title,position) VALUES(?,?,?)",
                       (course_id, title, position))
    conn.commit()
    return {"id": cur.lastrowid, "course_id": course_id, "title": title, "position": position}


def add_lesson(conn, instructor, course_id, payload):
    course = get_course_row(conn, course_id)
    _assert_can_edit(instructor, course)
    module_id = payload.get("module_id")
    module = conn.execute("SELECT * FROM modules WHERE id=? AND course_id=?",
                          (module_id, course_id)).fetchone()
    if module is None:
        raise ServiceError("Module not found for this course.", 404)
    title = (payload.get("title") or "").strip()
    if len(title) < 3:
        raise ServiceError("Lesson title is too short.")
    lesson_type = payload.get("lesson_type") or "video"
    if lesson_type not in ("video", "reading", "lab", "live"):
        raise ServiceError("Unknown lesson type.")
    try:
        minutes = int(payload.get("duration_minutes") or 10)
    except (TypeError, ValueError) as exc:
        raise ServiceError("Duration must be a whole number of minutes.") from exc
    if minutes <= 0:
        raise ServiceError("Duration must be positive.")
    position = conn.execute("SELECT COALESCE(MAX(position),0)+1 p FROM lessons WHERE course_id=?",
                            (course_id,)).fetchone()["p"]
    cur = conn.execute(
        "INSERT INTO lessons(module_id,course_id,title,content,duration_minutes,lesson_type,position,is_preview)"
        " VALUES(?,?,?,?,?,?,?,?)",
        (module_id, course_id, title, (payload.get("content") or "").strip(), minutes,
         lesson_type, position, 1 if payload.get("is_preview") else 0),
    )
    conn.commit()
    return dict(conn.execute("SELECT * FROM lessons WHERE id=?", (cur.lastrowid,)).fetchone())


def _assert_can_edit(user, course):
    if user["role"] == "admin":
        return
    if user["role"] != "instructor" or course["instructor_id"] != user["id"]:
        raise ServiceError("Only the course instructor can edit this course.", 403)


# ---------------------------------------------------------------- learning
def enroll(conn, user, course_id):
    course = get_course_row(conn, course_id)
    existing = conn.execute("SELECT * FROM enrollments WHERE user_id=? AND course_id=?",
                            (user["id"], course_id)).fetchone()
    if existing:
        return {"enrolled": True, "already_enrolled": True,
                "progress": course_progress(conn, user["id"], course_id)}
    conn.execute("INSERT INTO enrollments(user_id,course_id,price_paid) VALUES(?,?,?)",
                 (user["id"], course_id, course["price"]))
    award_points(conn, user["id"], 10, f"Enrolled in {course['title']}")
    grant_badge(conn, user["id"], "first-steps")
    notify(conn, user["id"], "Enrollment confirmed",
           f"You are enrolled in {course['title']}. Start with the first lesson.", "enrollment")
    if course["instructor_id"] != user["id"]:
        notify(conn, course["instructor_id"], "New enrollment",
               f"{user['name']} enrolled in {course['title']}.", "enrollment")
    conn.commit()
    return {"enrolled": True, "already_enrolled": False,
            "progress": course_progress(conn, user["id"], course_id)}


def my_learning(conn, user):
    rows = conn.execute(
        COURSE_SELECT + " JOIN enrollments e ON e.course_id=c.id WHERE e.user_id=? "
        "ORDER BY e.enrolled_at DESC", (user["id"],)).fetchall()
    return [enrich_course(conn, r, user["id"]) for r in rows]


def complete_lesson(conn, user, lesson_id):
    lesson = conn.execute("SELECT * FROM lessons WHERE id=?", (lesson_id,)).fetchone()
    if lesson is None:
        raise ServiceError("Lesson not found.", 404)
    enrolled = conn.execute("SELECT 1 FROM enrollments WHERE user_id=? AND course_id=?",
                            (user["id"], lesson["course_id"])).fetchone()
    if not enrolled and not lesson["is_preview"]:
        raise ServiceError("Enrol in the course before completing this lesson.", 403)
    cur = conn.execute(
        "INSERT OR IGNORE INTO lesson_progress(user_id,lesson_id,course_id) VALUES(?,?,?)",
        (user["id"], lesson_id, lesson["course_id"]),
    )
    already = cur.rowcount == 0
    if not already:
        award_points(conn, user["id"], 20, f"Completed lesson {lesson['title']}")
        done = conn.execute("SELECT COUNT(*) c FROM lesson_progress WHERE user_id=?",
                            (user["id"],)).fetchone()["c"]
        if done >= 3:
            grant_badge(conn, user["id"], "scholar")
    progress = course_progress(conn, user["id"], lesson["course_id"])
    if progress["percent"] == 100:
        conn.execute("UPDATE enrollments SET completed_at=datetime('now') "
                     "WHERE user_id=? AND course_id=? AND completed_at IS NULL",
                     (user["id"], lesson["course_id"]))
        notify(conn, user["id"], "Course complete",
               "You finished every lesson. Your certificate is ready to claim.", "certificate")
    conn.commit()
    fresh = conn.execute("SELECT points,streak FROM users WHERE id=?", (user["id"],)).fetchone()
    return {"completed": True, "already_completed": already, "progress": progress,
            "points": fresh["points"], "streak": fresh["streak"]}


def get_quiz(conn, course_id, include_answers=False):
    quiz = conn.execute("SELECT * FROM quizzes WHERE course_id=?", (course_id,)).fetchone()
    if quiz is None:
        raise ServiceError("This course has no quiz yet.", 404)
    questions = []
    for q in conn.execute("SELECT * FROM questions WHERE quiz_id=? ORDER BY position,id",
                          (quiz["id"],)).fetchall():
        item = {"id": q["id"], "prompt": q["prompt"], "options": json.loads(q["options"])}
        if include_answers:
            item["correct_index"] = q["correct_index"]
            item["explanation"] = q["explanation"]
        questions.append(item)
    return {"id": quiz["id"], "course_id": quiz["course_id"], "title": quiz["title"],
            "pass_score": quiz["pass_score"], "questions": questions}


def attempt_quiz(conn, user, quiz_id, answers):
    quiz = conn.execute("SELECT * FROM quizzes WHERE id=?", (quiz_id,)).fetchone()
    if quiz is None:
        raise ServiceError("Quiz not found.", 404)
    enrolled = conn.execute("SELECT 1 FROM enrollments WHERE user_id=? AND course_id=?",
                            (user["id"], quiz["course_id"])).fetchone()
    if not enrolled:
        raise ServiceError("Enrol in the course before taking its quiz.", 403)
    questions = conn.execute("SELECT * FROM questions WHERE quiz_id=? ORDER BY position,id",
                             (quiz_id,)).fetchall()
    if not isinstance(answers, list) or len(answers) != len(questions):
        raise ServiceError("Please answer every question.")
    feedback = []
    correct = 0
    for question, answer in zip(questions, answers):
        options = json.loads(question["options"])
        if not isinstance(answer, int) or answer < 0 or answer >= len(options):
            raise ServiceError("One of the answers is not a valid option.")
        is_correct = answer == question["correct_index"]
        correct += int(is_correct)
        feedback.append({"question_id": question["id"], "correct": is_correct,
                         "correct_index": question["correct_index"],
                         "explanation": question["explanation"]})
    score = round(correct * 100 / len(questions)) if questions else 0
    passed = score >= quiz["pass_score"]
    previous_pass = conn.execute(
        "SELECT 1 FROM quiz_attempts WHERE user_id=? AND quiz_id=? AND passed=1",
        (user["id"], quiz_id)).fetchone()
    conn.execute(
        "INSERT INTO quiz_attempts(user_id,quiz_id,course_id,score,passed,answers) VALUES(?,?,?,?,?,?)",
        (user["id"], quiz_id, quiz["course_id"], score, int(passed), json.dumps(answers)),
    )
    if passed and not previous_pass:
        award_points(conn, user["id"], 50, f"Passed quiz {quiz['title']}")
        grant_badge(conn, user["id"], "quiz-master")
        notify(conn, user["id"], "Quiz passed", f"You scored {score} percent. Well done.", "quiz")
    conn.commit()
    return {"score": score, "passed": passed, "correct": correct,
            "total": len(questions), "feedback": feedback}


def list_assignments(conn, course_id):
    return [dict(r) for r in conn.execute(
        "SELECT * FROM assignments WHERE course_id=? ORDER BY id", (course_id,)).fetchall()]


def submit_assignment(conn, user, assignment_id, payload):
    assignment = conn.execute("SELECT * FROM assignments WHERE id=?", (assignment_id,)).fetchone()
    if assignment is None:
        raise ServiceError("Assignment not found.", 404)
    enrolled = conn.execute("SELECT 1 FROM enrollments WHERE user_id=? AND course_id=?",
                            (user["id"], assignment["course_id"])).fetchone()
    if not enrolled:
        raise ServiceError("Enrol in the course before submitting.", 403)
    title = (payload.get("title") or "").strip()
    if len(title) < 3:
        raise ServiceError("Please give your submission a title.")
    try:
        size_kb = int(payload.get("file_size_kb") or 0)
    except (TypeError, ValueError) as exc:
        raise ServiceError("File size must be a number.") from exc
    if size_kb < 0 or size_kb > 51200:
        raise ServiceError("File size metadata must be between 0 and 51200 KB.")
    first = conn.execute("SELECT 1 FROM submissions WHERE user_id=? AND assignment_id=?",
                         (user["id"], assignment_id)).fetchone() is None
    cur = conn.execute(
        "INSERT INTO submissions(assignment_id,user_id,title,notes,file_name,file_size_kb)"
        " VALUES(?,?,?,?,?,?)",
        (assignment_id, user["id"], title, (payload.get("notes") or "").strip(),
         (payload.get("file_name") or "").strip(), size_kb),
    )
    if first:
        award_points(conn, user["id"], 30, f"Submitted {assignment['title']}")
    notify(conn, user["id"], "Assignment submitted",
           f"Your submission for {assignment['title']} was received.", "assignment")
    conn.commit()
    return dict(conn.execute("SELECT * FROM submissions WHERE id=?", (cur.lastrowid,)).fetchone())


def my_submissions(conn, user):
    return [dict(r) for r in conn.execute(
        "SELECT s.*, a.title AS assignment_title, c.title AS course_title FROM submissions s "
        "JOIN assignments a ON a.id=s.assignment_id JOIN courses c ON c.id=a.course_id "
        "WHERE s.user_id=? ORDER BY s.id DESC", (user["id"],)).fetchall()]


def issue_certificate(conn, user, course_id):
    course = get_course_row(conn, course_id)
    progress = course_progress(conn, user["id"], course_id)
    if progress["percent"] < 100:
        raise ServiceError("Complete every lesson before claiming your certificate.", 403)
    existing = conn.execute("SELECT * FROM certificates WHERE user_id=? AND course_id=?",
                            (user["id"], course_id)).fetchone()
    if existing:
        return certificate_payload(conn, existing)
    code = "CERT-" + secrets.token_hex(4).upper()
    cur = conn.execute("INSERT INTO certificates(user_id,course_id,code) VALUES(?,?,?)",
                       (user["id"], course_id, code))
    award_points(conn, user["id"], 100, f"Certificate for {course['title']}")
    grant_badge(conn, user["id"], "graduate")
    notify(conn, user["id"], "Certificate issued",
           f"Your certificate for {course['title']} is ready.", "certificate")
    conn.commit()
    row = conn.execute("SELECT * FROM certificates WHERE id=?", (cur.lastrowid,)).fetchone()
    return certificate_payload(conn, row)


def certificate_payload(conn, row):
    user = conn.execute("SELECT name FROM users WHERE id=?", (row["user_id"],)).fetchone()
    course = conn.execute("SELECT title FROM courses WHERE id=?", (row["course_id"],)).fetchone()
    data = dict(row)
    data["student_name"] = user["name"]
    data["course_title"] = course["title"]
    data["text"] = certificate_text(user["name"], course["title"], row["code"], row["issued_at"])
    data["html"] = certificate_html(user["name"], course["title"], row["code"], row["issued_at"])
    return data


def my_certificates(conn, user):
    rows = conn.execute("SELECT * FROM certificates WHERE user_id=? ORDER BY id DESC",
                        (user["id"],)).fetchall()
    return [certificate_payload(conn, r) for r in rows]


def verify_certificate(conn, code):
    row = conn.execute("SELECT * FROM certificates WHERE code=?", ((code or "").strip().upper(),)).fetchone()
    if row is None:
        raise ServiceError("Certificate code not found.", 404)
    payload = certificate_payload(conn, row)
    return {k: payload[k] for k in ("code", "student_name", "course_title", "issued_at")}


# ---------------------------------------------------------------- social
def add_review(conn, user, course_id, rating, comment):
    get_course_row(conn, course_id)
    try:
        rating = int(rating)
    except (TypeError, ValueError) as exc:
        raise ServiceError("Rating must be a number from 1 to 5.") from exc
    if rating < 1 or rating > 5:
        raise ServiceError("Rating must be between 1 and 5.")
    existing = conn.execute("SELECT id FROM reviews WHERE user_id=? AND course_id=?",
                            (user["id"], course_id)).fetchone()
    if existing:
        conn.execute("UPDATE reviews SET rating=?,comment=? WHERE id=?",
                     (rating, (comment or "").strip(), existing["id"]))
    else:
        conn.execute("INSERT INTO reviews(user_id,course_id,rating,comment) VALUES(?,?,?,?)",
                     (user["id"], course_id, rating, (comment or "").strip()))
        award_points(conn, user["id"], 10, "Wrote a course review")
    conn.commit()
    avg, count = course_rating(conn, course_id)
    return {"rating": avg, "review_count": count}


def toggle_wishlist(conn, user, course_id):
    get_course_row(conn, course_id)
    existing = conn.execute("SELECT 1 FROM wishlist WHERE user_id=? AND course_id=?",
                            (user["id"], course_id)).fetchone()
    if existing:
        conn.execute("DELETE FROM wishlist WHERE user_id=? AND course_id=?", (user["id"], course_id))
        conn.commit()
        return {"wishlisted": False}
    conn.execute("INSERT INTO wishlist(user_id,course_id) VALUES(?,?)", (user["id"], course_id))
    conn.commit()
    return {"wishlisted": True}


def my_wishlist(conn, user):
    rows = conn.execute(
        COURSE_SELECT + " JOIN wishlist w ON w.course_id=c.id WHERE w.user_id=? ORDER BY w.created_at DESC",
        (user["id"],)).fetchall()
    return [enrich_course(conn, r, user["id"]) for r in rows]


def list_notifications(conn, user):
    rows = [dict(r) for r in conn.execute(
        "SELECT * FROM notifications WHERE user_id=? ORDER BY id DESC LIMIT 50", (user["id"],)).fetchall()]
    unread = sum(1 for r in rows if not r["is_read"])
    return {"notifications": rows, "unread": unread}


def mark_notifications_read(conn, user):
    conn.execute("UPDATE notifications SET is_read=1 WHERE user_id=?", (user["id"],))
    conn.commit()
    return {"ok": True}


def leaderboard(conn, limit=10):
    rows = conn.execute(
        "SELECT id,name,role,points,streak FROM users WHERE role='student' "
        "ORDER BY points DESC, streak DESC LIMIT ?", (int(limit),)).fetchall()
    return [dict(r) for r in rows]


# ---------------------------------------------------------------- dashboards
def student_dashboard(conn, user):
    fresh = conn.execute("SELECT * FROM users WHERE id=?", (user["id"],)).fetchone()
    learning = my_learning(conn, user)
    badges = [dict(r) for r in conn.execute(
        "SELECT * FROM badges WHERE user_id=? ORDER BY earned_at,id", (user["id"],)).fetchall()]
    attempts = [dict(r) for r in conn.execute(
        "SELECT qa.*, q.title AS quiz_title FROM quiz_attempts qa JOIN quizzes q ON q.id=qa.quiz_id "
        "WHERE qa.user_id=? ORDER BY qa.id DESC LIMIT 10", (user["id"],)).fetchall()]
    points_history = [dict(r) for r in conn.execute(
        "SELECT * FROM points_log WHERE user_id=? ORDER BY id DESC LIMIT 10", (user["id"],)).fetchall()]
    completed = sum(1 for c in learning if c["progress"]["percent"] == 100)
    avg_progress = round(sum(c["progress"]["percent"] for c in learning) / len(learning)) if learning else 0
    return {
        "user": public_user(fresh),
        "points": fresh["points"], "streak": fresh["streak"],
        "level": 1 + fresh["points"] // 200,
        "points_to_next_level": 200 - (fresh["points"] % 200),
        "enrolled_count": len(learning), "completed_count": completed,
        "average_progress": avg_progress,
        "learning": learning, "badges": badges,
        "certificates": my_certificates(conn, user),
        "submissions": my_submissions(conn, user),
        "quiz_attempts": attempts, "points_history": points_history,
        "wishlist": my_wishlist(conn, user),
        "notifications": list_notifications(conn, user),
    }


def instructor_dashboard(conn, user):
    if user["role"] == "admin":
        rows = conn.execute(COURSE_SELECT + " ORDER BY c.id DESC").fetchall()
    else:
        rows = conn.execute(COURSE_SELECT + " WHERE c.instructor_id=? ORDER BY c.id DESC",
                            (user["id"],)).fetchall()
    courses = [enrich_course(conn, r, user["id"]) for r in rows]
    course_ids = [c["id"] for c in courses] or [-1]
    marks = ",".join("?" * len(course_ids))
    revenue = conn.execute(
        f"SELECT COALESCE(SUM(price_paid),0) total FROM enrollments WHERE course_id IN ({marks})",
        course_ids).fetchone()["total"]
    submissions = [dict(r) for r in conn.execute(
        f"SELECT s.*, a.title AS assignment_title, u.name AS student_name FROM submissions s "
        f"JOIN assignments a ON a.id=s.assignment_id JOIN users u ON u.id=s.user_id "
        f"WHERE a.course_id IN ({marks}) ORDER BY s.id DESC LIMIT 20", course_ids).fetchall()]
    return {
        "courses": courses,
        "course_count": len(courses),
        "student_count": sum(c["enrollment_count"] for c in courses),
        "revenue": revenue,
        "average_rating": round(sum(c["rating"] for c in courses) / len(courses), 2) if courses else 0,
        "recent_submissions": submissions,
        "notifications": list_notifications(conn, user),
    }


def admin_analytics(conn):
    totals = {
        "users": conn.execute("SELECT COUNT(*) c FROM users").fetchone()["c"],
        "students": conn.execute("SELECT COUNT(*) c FROM users WHERE role='student'").fetchone()["c"],
        "instructors": conn.execute("SELECT COUNT(*) c FROM users WHERE role='instructor'").fetchone()["c"],
        "courses": conn.execute("SELECT COUNT(*) c FROM courses WHERE is_published=1").fetchone()["c"],
        "lessons": conn.execute("SELECT COUNT(*) c FROM lessons").fetchone()["c"],
        "enrollments": conn.execute("SELECT COUNT(*) c FROM enrollments").fetchone()["c"],
        "certificates": conn.execute("SELECT COUNT(*) c FROM certificates").fetchone()["c"],
        "reviews": conn.execute("SELECT COUNT(*) c FROM reviews").fetchone()["c"],
        "quiz_attempts": conn.execute("SELECT COUNT(*) c FROM quiz_attempts").fetchone()["c"],
        "revenue": conn.execute("SELECT COALESCE(SUM(price_paid),0) t FROM enrollments").fetchone()["t"],
    }
    total_lessons = conn.execute(
        "SELECT COUNT(*) c FROM enrollments e JOIN lessons l ON l.course_id=e.course_id").fetchone()["c"]
    done_lessons = conn.execute("SELECT COUNT(*) c FROM lesson_progress").fetchone()["c"]
    totals["completion_rate"] = round(done_lessons * 100 / total_lessons, 1) if total_lessons else 0
    totals["average_rating"] = round(
        conn.execute("SELECT COALESCE(AVG(rating),0) a FROM reviews").fetchone()["a"], 2)

    by_category = [dict(r) for r in conn.execute(
        "SELECT cat.name AS category, cat.name_ar AS category_ar, COUNT(DISTINCT c.id) courses, "
        "COUNT(e.id) enrollments, COALESCE(SUM(e.price_paid),0) revenue "
        "FROM categories cat LEFT JOIN courses c ON c.category_id=cat.id "
        "LEFT JOIN enrollments e ON e.course_id=c.id GROUP BY cat.id ORDER BY enrollments DESC").fetchall()]
    monthly = [dict(r) for r in conn.execute(
        "SELECT strftime('%Y-%m', enrolled_at) AS month, COUNT(*) enrollments, "
        "COALESCE(SUM(price_paid),0) revenue FROM enrollments GROUP BY month ORDER BY month").fetchall()]
    top_courses = [enrich_course(conn, r) for r in conn.execute(
        COURSE_SELECT + " ORDER BY (SELECT COUNT(*) FROM enrollments e WHERE e.course_id=c.id) DESC LIMIT 5"
    ).fetchall()]
    level_mix = [dict(r) for r in conn.execute(
        "SELECT level, COUNT(*) courses FROM courses GROUP BY level ORDER BY courses DESC").fetchall()]
    return {"totals": totals, "by_category": by_category, "monthly": monthly,
            "top_courses": top_courses, "level_mix": level_mix,
            "leaderboard": leaderboard(conn),
            "note": "Demo seed figures are labelled demo data and are not real sales."}
