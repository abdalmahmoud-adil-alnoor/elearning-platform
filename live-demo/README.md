# E Learning Platform Live Demo

A static, self contained premium demo of the E Learning Platform. No build step, no CDN, and no server are required.

Built by **Abdalmahmoud Adil Alnoor Suliman / عبدالمحمود عادل النور سليمان**.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8001 --directory live-demo
```

Then open `http://127.0.0.1:8001/`.

## Try this flow

1. Tap the language toggle to switch between Arabic right to left and English.
2. Sign in with the one click demo student account.
3. Browse the catalog, search in Arabic or English, and filter by category, level, and price.
4. Open Python for Data Analysis, continue learning, and complete a lesson to earn points.
5. Take the quiz, submit the assignment, write a review, and toggle the wishlist.
6. Open Business Analytics for Managers and claim the certificate, then print it.
7. Check the dashboard for points, streak, badges, activity, and quiz history.
8. Sign in as the demo instructor and publish a new course.
9. Sign in as the demo admin and explore the analytics charts.
10. Visit the leaderboard and notifications.

## Demo accounts

- Student: student@demo.local / student123
- Instructor: instructor@demo.local / instructor123
- Admin: admin@demo.local / admin123

All courses and figures are labelled demo data. Progress, points, badges, reviews, submissions, certificates, notifications, and created courses persist in localStorage. Use the reset button on the student dashboard to restore the original demo state.
