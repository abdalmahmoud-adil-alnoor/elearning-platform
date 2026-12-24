"""Honest demo seed data for the E Learning Platform.

Built by Abdalmahmoud Adil Alnoor Suliman / عبدالمحمود عادل النور سليمان.
Every seeded course is flagged as demo data in the database and labelled
Demo course in the interface. No real students, sales or reviews are claimed.
"""
from __future__ import annotations

import functools
import json
import sqlite3

from .auth import hash_password

CATEGORIES = [
    ("Data Science", "علم البيانات", "◈", "#6d5df6"),
    ("Programming", "البرمجة", "⌘", "#0ea5e9"),
    ("Business", "الأعمال", "◆", "#f59e0b"),
    ("Design", "التصميم", "✦", "#ec4899"),
    ("Marketing", "التسويق", "◎", "#00c2a8"),
    ("Languages", "اللغات", "Aa", "#f97316"),
]

# title, title_ar, category, level, price, hours, gradient, subtitle, modules
COURSES = [
    ("Python for Data Analysis", "بايثون لتحليل البيانات", "Data Science", "Beginner", 149, 12,
     "linear-gradient(135deg,#6d5df6,#00c2a8)",
     "Clean, explore and explain real datasets with Python and clear charts.",
     [("Foundations", ["Python setup and first notebook", "Numbers, text and collections", "Reading CSV and Excel files"]),
      ("Analysis in practice", ["Cleaning messy data", "Grouping and pivot thinking", "Charts that tell the story"]),
      ("Mini project", ["Plan an analysis question", "Build the report", "Present findings with confidence"])]),
    ("SQL and Business Reporting", "لغة الاستعلام وتقارير الأعمال", "Data Science", "Intermediate", 129, 9,
     "linear-gradient(135deg,#0ea5e9,#6d5df6)",
     "Write confident queries and turn tables into decisions managers trust.",
     [("Query essentials", ["Select, filter and sort", "Joins without fear", "Aggregation and grouping"]),
      ("Reporting patterns", ["Windows and ranking", "Cohorts and retention", "Designing a weekly report"])]),
    ("Machine Learning Foundations", "أساسيات تعلم الآلة", "Data Science", "Advanced", 249, 18,
     "linear-gradient(135deg,#4636c9,#ec4899)",
     "Models, evaluation and honest validation, explained step by step.",
     [("Core ideas", ["What learning means", "Train and test thinking", "Features that matter"]),
      ("Models", ["Regression in practice", "Classification in practice", "Trees and ensembles"]),
      ("Trust", ["Metrics and confusion", "Avoiding leakage", "Explaining a model"])]),
    ("Modern Web Development", "تطوير الويب الحديث", "Programming", "Beginner", 179, 16,
     "linear-gradient(135deg,#0ea5e9,#00c2a8)",
     "HTML, CSS and JavaScript by building responsive pages people enjoy.",
     [("Page craft", ["Semantic HTML", "Responsive CSS layout", "Colour and typography"]),
      ("Interaction", ["JavaScript essentials", "Forms and validation", "Fetching data safely"]),
      ("Ship it", ["Accessibility checks", "Performance basics", "Deploy a portfolio page"])]),
    ("Business Analytics for Managers", "تحليلات الأعمال للمديرين", "Business", "All levels", 199, 8,
     "linear-gradient(135deg,#f59e0b,#f97316)",
     "KPIs, funnels and forecasts translated into plain business language.",
     [("Measure what matters", ["Choosing KPIs", "Funnels and conversion", "Reading a dashboard"]),
      ("Decide with data", ["Forecasting basics", "Experiments and lift", "Presenting to leaders"])]),
    ("UX Design Studio", "استوديو تصميم تجربة المستخدم", "Design", "Intermediate", 169, 11,
     "linear-gradient(135deg,#ec4899,#6d5df6)",
     "Research, wireframes and prototypes with a portfolio ready process.",
     [("Understand people", ["Interviews that help", "Journey mapping", "Problem framing"]),
      ("Design and test", ["Wireframes fast", "Prototype interactions", "Usability testing"])]),
    ("Digital Marketing Essentials", "أساسيات التسويق الرقمي", "Marketing", "Beginner", 99, 7,
     "linear-gradient(135deg,#00c2a8,#84cc16)",
     "Audiences, content and campaigns measured from click to customer.",
     [("Strategy", ["Audience and offer", "Content that earns trust", "Channels that fit"]),
      ("Measure", ["Campaign metrics", "Landing page basics", "Improving every week"])]),
    ("English for the Workplace", "الإنجليزية في بيئة العمل", "Languages", "All levels", 79, 10,
     "linear-gradient(135deg,#f97316,#ec4899)",
     "Meetings, emails and presentations with calm, clear English.",
     [("Everyday work", ["Introducing your work", "Email with clarity", "Meetings and updates"]),
      ("Grow", ["Presenting results", "Interview practice", "Vocabulary for data roles"])]),
]

QUIZ_BANK = [
    ("What is the best first step before analysing or building?", ["Start coding at once", "Understand the goal and the data", "Buy a new tool", "Skip planning"], 1,
     "A clear goal prevents elegant work on the wrong problem."),
    ("Which habit most improves quality over time?", ["Working without feedback", "Copying without checking", "Small checks after each step", "Waiting until the end"], 2,
     "Frequent small checks catch errors while they are cheap to fix."),
    ("How should results be shared with a busy audience?", ["Every raw detail first", "Lead with the main finding", "Hide the method completely", "Use only jargon"], 1,
     "Lead with the finding, then support it with evidence."),
    ("What does a good practice exercise do?", ["Tests memory only", "Mirrors a real task", "Has no feedback", "Is always very long"], 1,
     "Realistic practice transfers to real work."),
]


@functools.lru_cache(maxsize=16)
def _demo_hash(password):
    """Cache demo password hashes so repeated seeding stays fast."""
    return hash_password(password)


def _user(conn, name, email, password, role, headline, points=0, streak=0):
    cur = conn.execute(
        "INSERT INTO users(name,email,password_hash,role,headline,points,streak,last_active_date)"
        " VALUES(?,?,?,?,?,?,?,date('now'))",
        (name, email, _demo_hash(password), role, headline, points, streak),
    )
    return cur.lastrowid


def seed_demo(conn: sqlite3.Connection) -> dict:
    """Seed demo accounts and courses once. Safe to call repeatedly."""
    existing = conn.execute("SELECT COUNT(*) c FROM users").fetchone()["c"]
    if existing:
        return {"seeded": False, "users": existing}

    admin = _user(conn, "Platform Admin", "admin@demo.local", "admin123", "admin",
                  "Demo administrator account")
    instructor = _user(conn, "Demo Instructor", "instructor@demo.local", "instructor123",
                       "instructor", "Demo instructor account")
    instructor2 = _user(conn, "Sara Demo Mentor", "mentor@demo.local", "mentor123",
                        "instructor", "Demo mentor account")
    student = _user(conn, "Demo Student", "student@demo.local", "student123", "student",
                    "Demo student account", points=260, streak=5)
    student2 = _user(conn, "Layla Demo Learner", "layla@demo.local", "student123", "student",
                     "Demo learner account", points=180, streak=3)
    student3 = _user(conn, "Omar Demo Learner", "omar@demo.local", "student123", "student",
                     "Demo learner account", points=120, streak=2)

    cat_ids = {}
    for name, name_ar, icon, color in CATEGORIES:
        cur = conn.execute(
            "INSERT INTO categories(name,name_ar,icon,color) VALUES(?,?,?,?)",
            (name, name_ar, icon, color),
        )
        cat_ids[name] = cur.lastrowid

    course_ids = []
    for index, (title, title_ar, category, level, price, hours, gradient, subtitle, modules) in enumerate(COURSES):
        outcomes = json.dumps([
            "Build a practical portfolio project",
            "Explain the core ideas in plain language",
            "Apply a repeatable workflow at work",
            "Avoid the common beginner mistakes",
        ])
        cur = conn.execute(
            "INSERT INTO courses(title,title_ar,subtitle,description,category_id,instructor_id,"
            "level,language,price,duration_hours,cover_gradient,outcomes,is_demo)"
            " VALUES(?,?,?,?,?,?,?,?,?,?,?,?,1)",
            (title, title_ar, subtitle,
             subtitle + " This is a demo course with sample lessons created to show the platform. "
             "Lessons mix short explanations, guided practice and a small project so progress feels visible.",
             cat_ids[category], instructor if index % 2 == 0 else instructor2,
             level, "Arabic and English" if index % 3 == 0 else "English",
             price, hours, gradient, outcomes),
        )
        course_id = cur.lastrowid
        course_ids.append(course_id)
        lesson_pos = 0
        for module_pos, (module_title, lessons) in enumerate(modules, start=1):
            mcur = conn.execute(
                "INSERT INTO modules(course_id,title,position) VALUES(?,?,?)",
                (course_id, module_title, module_pos),
            )
            for lesson_title in lessons:
                lesson_pos += 1
                conn.execute(
                    "INSERT INTO lessons(module_id,course_id,title,content,duration_minutes,"
                    "lesson_type,position,is_preview) VALUES(?,?,?,?,?,?,?,?)",
                    (mcur.lastrowid, course_id, lesson_title,
                     f"In this demo lesson you will practise {lesson_title.lower()} with a short example, "
                     "a guided exercise and a quick reflection. Take notes on one idea you can use this week, "
                     "then mark the lesson complete to earn points and keep your streak alive.",
                     8 + lesson_pos * 2,
                     ["video", "reading", "lab"][lesson_pos % 3],
                     lesson_pos, 1 if lesson_pos == 1 else 0),
                )
        qcur = conn.execute(
            "INSERT INTO quizzes(course_id,title,pass_score) VALUES(?,?,60)",
            (course_id, f"{title} check"),
        )
        for pos, (prompt, options, correct, explanation) in enumerate(QUIZ_BANK, start=1):
            conn.execute(
                "INSERT INTO questions(quiz_id,prompt,options,correct_index,explanation,position)"
                " VALUES(?,?,?,?,?,?)",
                (qcur.lastrowid, prompt, json.dumps(options), correct, explanation, pos),
            )
        conn.execute(
            "INSERT INTO assignments(course_id,title,instructions,due_days,max_score) VALUES(?,?,?,?,100)",
            (course_id, f"{title} project brief",
             "Submit a short project summary: the goal, what you built, one screenshot or file name, "
             "and what you would improve next. Demo submissions store metadata only.", 7),
        )

    # Demo enrollments spread across months so analytics charts have shape.
    plan = [
        (student, 0, 0, 4), (student, 1, 1, 2), (student, 4, 2, 6),
        (student2, 0, 1, 3), (student2, 5, 3, 2), (student2, 6, 0, 4),
        (student3, 3, 2, 3), (student3, 0, 4, 1), (student3, 7, 5, 5),
        (student2, 2, 6, 0), (student3, 4, 1, 2), (student, 3, 0, 1),
    ]
    for user_id, course_index, months_ago, done_lessons in plan:
        course_id = course_ids[course_index]
        price = conn.execute("SELECT price FROM courses WHERE id=?", (course_id,)).fetchone()["price"]
        conn.execute(
            "INSERT OR IGNORE INTO enrollments(user_id,course_id,price_paid,enrolled_at)"
            " VALUES(?,?,?,datetime('now', ?))",
            (user_id, course_id, price, f"-{months_ago} months"),
        )
        lessons = conn.execute(
            "SELECT id FROM lessons WHERE course_id=? ORDER BY position LIMIT ?",
            (course_id, done_lessons),
        ).fetchall()
        for lesson in lessons:
            conn.execute(
                "INSERT OR IGNORE INTO lesson_progress(user_id,lesson_id,course_id) VALUES(?,?,?)",
                (user_id, lesson["id"], course_id),
            )

    reviews = [
        (student2, 0, 5, "Clear demo lessons and the project made the ideas stick."),
        (student3, 0, 4, "Good pace. I liked the short practice after each lesson."),
        (student, 4, 5, "The KPI examples are practical and easy to reuse at work."),
        (student2, 5, 5, "A friendly studio flow from research to testing."),
        (student3, 3, 4, "Responsive layout finally makes sense."),
        (student, 1, 4, "Joins explained calmly with useful reporting patterns."),
    ]
    for user_id, course_index, rating, comment in reviews:
        conn.execute(
            "INSERT OR IGNORE INTO reviews(user_id,course_id,rating,comment) VALUES(?,?,?,?)",
            (user_id, course_ids[course_index], rating, comment),
        )

    conn.execute("INSERT OR IGNORE INTO wishlist(user_id,course_id) VALUES(?,?)", (student, course_ids[2]))
    conn.execute("INSERT OR IGNORE INTO wishlist(user_id,course_id) VALUES(?,?)", (student, course_ids[5]))

    for user_id, title, body, kind in [
        (student, "Welcome to your demo classroom", "Pick up Python for Data Analysis where you left off.", "welcome"),
        (student, "Streak reminder", "One lesson today keeps your five day streak alive.", "streak"),
        (instructor, "New demo enrollment", "A demo learner enrolled in one of your courses.", "enrollment"),
        (admin, "Weekly demo summary ready", "Open analytics to see enrollments, completion and demo revenue.", "report"),
    ]:
        conn.execute(
            "INSERT INTO notifications(user_id,title,body,kind) VALUES(?,?,?,?)",
            (user_id, title, body, kind),
        )

    for user_id, code, title, icon in [
        (student, "first-steps", "First Steps", "➤"),
        (student, "scholar", "Scholar", "✦"),
        (student, "rising-star", "Rising Star", "★"),
        (student2, "first-steps", "First Steps", "➤"),
        (student2, "scholar", "Scholar", "✦"),
    ]:
        conn.execute(
            "INSERT OR IGNORE INTO badges(user_id,code,title,icon) VALUES(?,?,?,?)",
            (user_id, code, title, icon),
        )

    conn.commit()
    return {"seeded": True, "users": 6, "courses": len(course_ids),
            "admin": admin, "instructor": instructor, "student": student}
