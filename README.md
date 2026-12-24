# E Learning Platform

A premium bilingual learning platform with a Python standard library backend, SQLite storage, a REST API, and a self contained live demo. The interface supports Arabic with right to left layout and English, with a language toggle, dark and light themes, and a fully responsive design.

Built by **Abdalmahmoud Adil Alnoor Suliman / عبدالمحمود عادل النور سليمان**.

## Highlights

1. Course catalog with search in Arabic and English, category chips, level filter, maximum price filter, and six sort orders.
2. Course detail pages with outcomes, curriculum modules and lessons, instructor, ratings, reviews, quiz entry, assignment entry, wishlist, and progress.
3. Enrollment with points, a first badge, and notifications for the student and the instructor.
4. A focused learning classroom with a lesson sidebar, lesson types, durations, completion tracking, and previous and next navigation.
5. Interactive quizzes with instant scoring, correct answer explanations, pass thresholds, attempt history, points, and a Quiz Master badge.
6. Assignments with submission metadata for title, notes, file name, and file size, plus points for the first submission.
7. Certificates generated as HTML and plain text with the student name, course title, unique code, issue date, verification endpoint, and developer credit.
8. Student dashboard with points, level, points to the next level, day streak, enrolled and completed courses, average progress, badges, activity, quiz history, certificates, submissions, and wishlist.
9. Gamification with six badges: First Steps, Scholar, Quiz Master, Graduate, Rising Star, and Legend, plus a points leaderboard.
10. Reviews and ratings that update course averages, with one editable review per student per course.
11. Wishlist toggling from cards and course pages.
12. Notifications with unread counts and mark all as read.
13. Instructor studio with course creation, module creation, lesson creation, ownership checks, student counts, demo revenue, average rating, and recent submissions.
14. Admin analytics with totals, completion rate, average rating, enrollments by category, monthly enrollments and revenue, top courses, and level mix, ready for charts.
15. Authentication with PBKDF2 password hashing, bearer session tokens, and student, instructor, and admin roles.
16. A static live demo with one click demo accounts, localStorage persistence, the full learn flow, quiz flow, certificate view with printing, instructor course creation, and admin charts. It needs no build step and no CDN.
17. An API driven web client served by the Python server at the root route, with the live demo also served under the live demo route.
18. Honest demo data: every seeded course is flagged in the database and labelled Demo course in the interface. Demo revenue and demo learners are labelled as demo figures and are never presented as real sales.

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Student | student@demo.local | student123 |
| Instructor | instructor@demo.local | instructor123 |
| Admin | admin@demo.local | admin123 |
| Mentor | mentor@demo.local | mentor123 |
| Learner | layla@demo.local | student123 |
| Learner | omar@demo.local | student123 |

The demo student starts enrolled in four demo courses with partial progress, 260 points, a five day streak, three badges, a wishlist, and notifications. One course is fully complete so the certificate flow can be tried at once.

## Demo catalog

Eight labelled demo courses across six categories, with 57 lessons in total:

- Python for Data Analysis
- SQL and Business Reporting
- Machine Learning Foundations
- Modern Web Development
- Business Analytics for Managers
- UX Design Studio
- Digital Marketing Essentials
- English for the Workplace

Each demo course includes modules, lessons, a four question quiz, an assignment brief, outcomes in Arabic and English, and a gradient cover.

## Quick start

No third party packages are required for the platform itself. Python 3.10 or newer is enough.

```bash
python3 app.py serve --port 8000
```

Then open:

- Web client: `http://127.0.0.1:8000/`
- Live demo: `http://127.0.0.1:8000/live-demo/`
- Health check: `http://127.0.0.1:8000/api/health`

The live demo can also be opened directly as a static file:

```bash
python3 -m http.server 8001 --directory live-demo
```

Then open `http://127.0.0.1:8001/`.

## Command line

```bash
python3 app.py seed
python3 app.py courses --search python
python3 app.py courses --category "Data Science" --level Beginner
python3 app.py analytics
python3 app.py serve --host 127.0.0.1 --port 8000
```

Use `--db path/to/file.db` before the command to choose a different SQLite database.

## REST API

Authentication uses a bearer token returned by login or registration.

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Service health and credit |
| POST | `/api/auth/register` | Register a student or instructor |
| POST | `/api/auth/login` | Sign in and receive a token |
| POST | `/api/auth/logout` | End the session |
| GET | `/api/auth/me` | Current user |
| GET | `/api/categories` | Categories with course counts |
| GET | `/api/courses` | Catalog with `q`, `category`, `level`, `max-price`, and `sort` |
| GET | `/api/courses/{id}` | Course detail with curriculum, reviews, quiz, and assignments |
| POST | `/api/courses` | Create a course as instructor or admin |
| POST | `/api/courses/{id}/modules` | Add a module |
| POST | `/api/courses/{id}/lessons` | Add a lesson |
| POST | `/api/enrollments` | Enrol in a course |
| GET | `/api/my/learning` | Enrolled courses with progress |
| POST | `/api/lessons/{id}/complete` | Complete a lesson and earn points |
| GET | `/api/courses/{id}/quiz` | Quiz questions without answers |
| POST | `/api/quizzes/{id}/attempt` | Submit answers and receive a score |
| GET | `/api/courses/{id}/assignments` | Assignment briefs |
| POST | `/api/assignments/{id}/submit` | Submit assignment metadata |
| GET | `/api/my/submissions` | Your submissions |
| POST | `/api/courses/{id}/certificate` | Claim a certificate after completion |
| GET | `/api/my/certificates` | Your certificates |
| GET | `/api/certificates/verify/{code}` | Verify a certificate code |
| GET | `/api/certificates/{code}.html` | Printable HTML certificate |
| GET | `/api/certificates/{code}.txt` | Plain text certificate |
| POST | `/api/courses/{id}/reviews` | Create or update a review |
| POST | `/api/courses/{id}/wishlist` | Toggle wishlist |
| GET | `/api/my/wishlist` | Wishlist courses |
| GET | `/api/notifications` | Notifications and unread count |
| POST | `/api/notifications/read` | Mark notifications as read |
| GET | `/api/student/dashboard` | Points, streak, badges, progress, and history |
| GET | `/api/instructor/dashboard` | Instructor courses, students, and submissions |
| GET | `/api/admin/analytics` | Admin totals and chart data |
| GET | `/api/leaderboard` | Top students by points |

Example:

```bash
TOKEN=$(curl -s -X POST http://127.0.0.1:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"student@demo.local","password":"student123"}' | python3 -c "import sys,json;print(json.load(sys.stdin)['token'])")

curl -s http://127.0.0.1:8000/api/student/dashboard -H "Authorization: Bearer $TOKEN"
```

## Project structure

```text
elearning-platform/
  app.py                  Command line entry point
  learning/
    auth.py               PBKDF2 hashing and session tokens
    certificates.py       HTML and text certificate rendering
    db.py                 SQLite schema and connections
    seed.py               Labelled demo accounts and courses
    service.py            Business logic for every feature
    server.py             HTTP server and REST API routes
  web/                    API driven web client
  live-demo/              Static localStorage premium demo
  tests/                  Unit and HTTP API tests
  assets/                 Premium preview and feature images
  make-assets.py          Regenerates the preview images
```

## Tests

```bash
python3 -m unittest discover -s tests -v
node --check live-demo/app.js
node --check web/app.js
```

The suite covers password hashing, seeding, login and roles, catalog search and filters, enrollment, lesson progress, quiz scoring, assignments, certificates and HTML escaping, reviews, wishlist, notifications, dashboards, instructor ownership, admin analytics, and the HTTP API end to end.

## Design notes

- Arabic is the default language with full right to left layout. The toggle switches every label, course title, lesson title, quiz question, and badge name to English and flips direction.
- The visual system uses deep navy, violet, teal, and pink gradients, glass cards, progress rings and bars, gradient course covers, and animated ambient glows.
- The layout is responsive from wide desktop to small phones, with a wrapping navigation, single column hero and classroom on narrow screens, and print styles for certificates.
- No external fonts, scripts, or styles are loaded. Everything works offline after the files are present.

## Security notes

- Passwords are stored with PBKDF2 HMAC SHA256 and a random salt.
- Admin accounts cannot be self registered.
- Instructors can only edit their own courses. Admins can edit any course.
- Quiz answers are never sent to the client before an attempt.
- Certificate HTML escapes every user supplied value.
- Assignment submissions store metadata only in this version, so no untrusted files are accepted.

## Roadmap ideas

- Video hosting and signed playback URLs
- Payments and coupons
- Discussion forums per lesson
- Instructor grading with feedback threads
- Email digests for streaks and new lessons
- SCORM or xAPI export for corporate training

## Licence

MIT. See [LICENSE](LICENSE).

Built by **Abdalmahmoud Adil Alnoor Suliman / عبدالمحمود عادل النور سليمان**.

## Portfolio

Project page: [E Learning Platform by Abdalmahmoud Adil Alnoor Suliman](https://abdalmahmoud-adil.pages.dev/en/projects/elearning-platform/) · [Arabic project page](https://abdalmahmoud-adil.pages.dev/ar/projects/elearning-platform/) · [Portfolio](https://abdalmahmoud-adil.pages.dev/en/)
