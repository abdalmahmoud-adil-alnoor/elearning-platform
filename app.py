#!/usr/bin/env python3
"""Command line entry point for the E Learning Platform.

Built by Abdalmahmoud Adil Alnoor Suliman / عبدالمحمود عادل النور سليمان.

Examples:
  python3 app.py serve --port 8000
  python3 app.py seed
  python3 app.py analytics
  python3 app.py courses --search python
"""
from __future__ import annotations

import argparse
import json

from learning import service
from learning.db import init_db
from learning.seed import seed_demo
from learning.server import serve


def main() -> int:
    parser = argparse.ArgumentParser(
        description="E Learning Platform by Abdalmahmoud Adil Alnoor Suliman")
    parser.add_argument("--db", default=None, help="Path to the SQLite database file")
    sub = parser.add_subparsers(dest="command")

    serve_parser = sub.add_parser("serve", help="Run the web server and REST API")
    serve_parser.add_argument("--host", default="127.0.0.1")
    serve_parser.add_argument("--port", type=int, default=8000)

    sub.add_parser("seed", help="Create demo accounts and demo courses")
    sub.add_parser("analytics", help="Print admin analytics as JSON")

    courses_parser = sub.add_parser("courses", help="List courses in the catalog")
    courses_parser.add_argument("--search", default="")
    courses_parser.add_argument("--category", default="")
    courses_parser.add_argument("--level", default="")

    args = parser.parse_args()
    command = args.command or "serve"

    if command == "serve":
        serve(host=getattr(args, "host", "127.0.0.1"),
              port=getattr(args, "port", 8000), db_path=args.db)
        return 0

    conn = init_db(args.db)
    try:
        result = seed_demo(conn)
        if command == "seed":
            print(json.dumps(result, ensure_ascii=False, indent=2))
            print("Demo accounts: student@demo.local / student123, "
                  "instructor@demo.local / instructor123, admin@demo.local / admin123")
        elif command == "analytics":
            print(json.dumps(service.admin_analytics(conn), ensure_ascii=False, indent=2, default=str))
        elif command == "courses":
            for course in service.list_courses(conn, q=args.search, category=args.category,
                                               level=args.level):
                label = " [Demo course]" if course["is_demo"] else ""
                print(f"{course['id']}. {course['title']}{label} | {course['category']} | "
                      f"{course['level']} | {course['price']:.0f} SAR | rating {course['rating']}")
    finally:
        conn.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
