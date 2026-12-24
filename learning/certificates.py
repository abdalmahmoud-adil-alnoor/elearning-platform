"""Certificate rendering in HTML and plain text.

Built by Abdalmahmoud Adil Alnoor Suliman / عبدالمحمود عادل النور سليمان.
All user supplied values are escaped before they reach the HTML output.
"""
from __future__ import annotations

import html


def certificate_text(student_name: str, course_title: str, code: str, issued_at: str) -> str:
    return (
        "Certificate of Completion\n"
        "=========================\n\n"
        f"This certifies that {student_name}\n"
        f"has successfully completed {course_title}.\n\n"
        f"Certificate code: {code}\n"
        f"Issued: {issued_at}\n\n"
        "E Learning Platform\n"
        "Built by Abdalmahmoud Adil Alnoor Suliman / عبدالمحمود عادل النور سليمان\n"
    )


def certificate_html(student_name: str, course_title: str, code: str, issued_at: str) -> str:
    name = html.escape(student_name)
    course = html.escape(course_title)
    safe_code = html.escape(code)
    safe_date = html.escape(str(issued_at))
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Certificate for {name}</title>
<style>
  body {{ font-family: Georgia, serif; background: #eef0ff; margin: 0; padding: 40px; }}
  .cert {{ max-width: 900px; margin: auto; background: #fff; border: 10px double #6d5df6;
           border-radius: 18px; padding: 64px 56px; text-align: center; color: #17142b; }}
  .seal {{ width: 92px; height: 92px; margin: 0 auto 18px; border-radius: 50%;
           background: linear-gradient(135deg,#6d5df6,#00c2a8); color: #fff;
           display: grid; place-items: center; font-size: 42px; }}
  h1 {{ letter-spacing: .14em; text-transform: uppercase; font-size: 30px; }}
  .name {{ font-size: 42px; color: #4636c9; margin: 22px 0 8px; }}
  .course {{ font-size: 26px; margin: 10px 0 26px; }}
  .meta {{ color: #5b5675; font-family: Arial, sans-serif; font-size: 14px; line-height: 1.8; }}
  .credit {{ margin-top: 34px; font-family: Arial, sans-serif; font-weight: 700; color: #4636c9; }}
</style>
</head>
<body>
<main class="cert">
  <div class="seal">★</div>
  <h1>Certificate of Completion</h1>
  <p>This certifies that</p>
  <div class="name">{name}</div>
  <p>has successfully completed</p>
  <div class="course">{course}</div>
  <p class="meta">Certificate code: {safe_code}<br>Issued: {safe_date}</p>
  <p class="credit">E Learning Platform<br>
  Built by Abdalmahmoud Adil Alnoor Suliman / عبدالمحمود عادل النور سليمان</p>
</main>
</body>
</html>
"""
