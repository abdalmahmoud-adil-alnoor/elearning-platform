#!/usr/bin/env python3
"""Generate premium preview images for the E Learning Platform.

Built by Abdalmahmoud Adil Alnoor Suliman / عبدالمحمود عادل النور سليمان.
Uses Pillow when available. Images are original interface artwork, not
screenshots of real users or real sales.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent
ASSETS = ROOT / "assets"
CREDIT = "Built by Abdalmahmoud Adil Alnoor Suliman"

FONT_CANDIDATES = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
]
FONT_REGULAR = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
]


def font(size, bold=True):
    candidates = FONT_CANDIDATES if bold else FONT_REGULAR
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def gradient(width, height, start, end):
    image = Image.new("RGB", (width, height), start)
    draw = ImageDraw.Draw(image)
    for y in range(height):
        ratio = y / max(height - 1, 1)
        color = tuple(int(start[i] + (end[i] - start[i]) * ratio) for i in range(3))
        draw.line([(0, y), (width, y)], fill=color)
    return image


def rounded(draw, box, radius, fill, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def text(draw, xy, value, size, fill=(255, 255, 255), bold=True, anchor=None):
    draw.text(xy, value, font=font(size, bold), fill=fill, anchor=anchor)


def wrap(draw, value, size, max_width, bold=False):
    words, lines, current = value.split(), [], ""
    for word in words:
        trial = (current + " " + word).strip()
        if draw.textlength(trial, font=font(size, bold)) <= max_width:
            current = trial
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def preview():
    width, height = 1600, 1000
    image = gradient(width, height, (13, 16, 52), (32, 22, 86))
    draw = ImageDraw.Draw(image, "RGBA")
    for cx, cy, r, color in [(1380, 80, 340, (124, 108, 255, 90)),
                             (120, 880, 300, (0, 194, 168, 80)),
                             (820, 1020, 260, (236, 72, 153, 70))]:
        draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=color)

    # Browser frame
    rounded(draw, [70, 60, 1530, 940], 34, (18, 22, 58, 245), (255, 255, 255, 45), 2)
    rounded(draw, [70, 60, 1530, 132], 34, (24, 29, 72, 255))
    for i, color in enumerate([(248, 113, 113), (245, 158, 11), (34, 197, 94)]):
        draw.ellipse([104 + i * 34, 88, 124 + i * 34, 108], fill=color)
    rounded(draw, [250, 82, 980, 112], 15, (255, 255, 255, 28))
    text(draw, (272, 89), "E Learning Platform  ·  Arabic RTL + English", 19, (210, 214, 255), False)
    rounded(draw, [1240, 80, 1492, 116], 18, (0, 194, 168, 255))
    text(draw, (1366, 89), "Demo Student", 19, (255, 255, 255), True, "ma")

    # Hero copy
    rounded(draw, [120, 176, 620, 216], 20, (0, 194, 168, 45), (0, 194, 168, 160), 1)
    text(draw, (146, 185), "✦  COURSES · QUIZZES · CERTIFICATES", 18, (94, 234, 212))
    text(draw, (118, 240), "Learn smarter,", 64)
    text(draw, (118, 314), "progress daily,", 64, (167, 156, 255))
    text(draw, (118, 388), "graduate with pride", 64)
    lines = wrap(draw, "Structured demo courses with short lessons, interactive quizzes, "
                       "assignments, points, badges, streaks and certificates in your name.",
                 25, 650)
    for i, line in enumerate(lines):
        text(draw, (120, 486 + i * 38), line, 25, (196, 200, 235), False)
    rounded(draw, [120, 640, 390, 706], 33, (124, 108, 255, 255))
    text(draw, (255, 658), "Browse courses", 24, anchor="ma")
    rounded(draw, [412, 640, 700, 706], 33, (255, 255, 255, 24), (255, 255, 255, 70), 1)
    text(draw, (556, 658), "One click demo", 24, anchor="ma")

    stats = [("8", "Demo courses"), ("57", "Lessons"), ("6", "Categories"), ("★", "Certificates")]
    for i, (value, label) in enumerate(stats):
        x = 120 + i * 168
        rounded(draw, [x, 748, x + 150, 852], 22, (255, 255, 255, 24), (255, 255, 255, 40), 1)
        text(draw, (x + 75, 764), value, 36, anchor="ma")
        text(draw, (x + 75, 812), label, 17, (196, 200, 235), False, "ma")

    # Progress panel
    rounded(draw, [860, 176, 1468, 852], 30, (255, 255, 255, 238))
    text(draw, (910, 212), "Your learning week", 32, (23, 20, 43))
    text(draw, (910, 254), "Demo Student · Python for Data Analysis", 20, (91, 86, 117), False)
    draw.ellipse([910, 306, 1090, 486], outline=(230, 232, 255), width=24)
    draw.arc([910, 306, 1090, 486], start=-90, end=155, fill=(0, 194, 168), width=24)
    text(draw, (1000, 372), "68%", 44, (23, 20, 43), True, "ma")
    rows = [("★  Points", "260"), ("Streak", "5 days"), ("Badges", "3 of 6"), ("Quiz best", "100%")]
    for i, (label, value) in enumerate(rows):
        y = 312 + i * 66
        rounded(draw, [1136, y, 1418, y + 52], 16, (238, 240, 255, 255))
        text(draw, (1158, y + 13), label, 20, (70, 54, 201))
        text(draw, (1396, y + 13), value, 20, (23, 20, 43), True, "ra")
    courses = [
        ("Python for Data Analysis", "Demo course · Beginner", (109, 93, 246), "68%"),
        ("SQL and Business Reporting", "Demo course · Intermediate", (14, 165, 233), "33%"),
        ("Business Analytics", "Demo course · Certificate ready", (245, 158, 11), "100%"),
    ]
    for i, (title, sub, color, pct) in enumerate(courses):
        y = 548 + i * 92
        rounded(draw, [910, y, 1418, y + 76], 18, (247, 248, 255, 255), (225, 228, 250), 1)
        rounded(draw, [928, y + 14, 976, y + 62], 14, color)
        text(draw, (952, y + 24), "◈", 26, (255, 255, 255), True, "ma")
        text(draw, (994, y + 12), title, 21, (23, 20, 43))
        text(draw, (994, y + 42), sub, 17, (91, 86, 117), False)
        text(draw, (1400, y + 24), pct, 21, (70, 54, 201), True, "ra")

    text(draw, (800, 958), CREDIT, 24, (255, 255, 255), True, "ma")
    image.save(ASSETS / "premium-preview.png")


def features():
    width, height = 1600, 1000
    image = gradient(width, height, (10, 18, 48), (24, 52, 92))
    draw = ImageDraw.Draw(image, "RGBA")
    for cx, cy, r, color in [(1500, 60, 320, (0, 194, 168, 85)),
                             (40, 960, 300, (124, 108, 255, 90))]:
        draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=color)
    text(draw, (90, 70), "E Learning Platform", 58)
    text(draw, (92, 142), "Premium features for students, instructors and admins", 27, (196, 210, 240), False)
    rounded(draw, [1170, 72, 1510, 128], 28, (0, 194, 168, 255))
    text(draw, (1340, 88), "Arabic RTL + English", 23, anchor="ma")

    cards = [
        ("◈", "Course catalog", "Search, category, level and price filters with smart sorting.", (109, 93, 246)),
        ("▸", "Learn flow", "Modules, lessons, progress tracking and a focused classroom.", (14, 165, 233)),
        ("◎", "Quizzes", "Instant scoring with explanations and pass badges.", (236, 72, 153)),
        ("✎", "Assignments", "Submission metadata, feedback ready status and points.", (245, 158, 11)),
        ("★", "Certificates", "HTML and text certificates carrying the student name.", (0, 194, 168)),
        ("★", "Gamification", "Points, levels, streaks, badges and a leaderboard.", (249, 115, 22)),
        ("✦", "Instructor studio", "Create courses, modules and lessons, then follow students.", (132, 204, 22)),
        ("◆", "Admin analytics", "Enrollments, completion and demo revenue charts.", (99, 102, 241)),
        ("♥", "Reviews and wishlist", "Ratings, learner reviews, saved courses and notifications.", (244, 63, 94)),
    ]
    for i, (icon, title, body, color) in enumerate(cards):
        col, row = i % 3, i // 3
        x, y = 90 + col * 490, 226 + row * 218
        rounded(draw, [x, y, x + 452, y + 188], 26, (255, 255, 255, 232))
        rounded(draw, [x + 28, y + 28, x + 96, y + 96], 20, color)
        text(draw, (x + 62, y + 42), icon, 34, (255, 255, 255), True, "ma")
        text(draw, (x + 118, y + 34), title, 27, (23, 20, 43))
        for j, line in enumerate(wrap(draw, body, 21, 380)):
            text(draw, (x + 30, y + 112 + j * 30), line, 21, (91, 86, 117), False)

    rounded(draw, [90, 906, 1510, 962], 28, (255, 255, 255, 28), (255, 255, 255, 55), 1)
    text(draw, (800, 922), CREDIT + "  ·  Python stdlib · SQLite · REST API · Live demo",
         23, (255, 255, 255), True, "ma")
    image.save(ASSETS / "premium-features.png")


if __name__ == "__main__":
    ASSETS.mkdir(parents=True, exist_ok=True)
    preview()
    features()
    print("Wrote assets/premium-preview.png and assets/premium-features.png")
    print(CREDIT)
