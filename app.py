import os
import sqlite3
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS

app = Flask(__name__, static_folder=".", static_url_path="")
CORS(app)

DB_PATH = "visitors.db"
PAGES = ["amit", "mukul", "rahul", "roshni", "sneha", "sougato"]


def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    """Create the visitor counter database and initialize page rows."""
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS page_visitors (
            page_name TEXT PRIMARY KEY,
            visit_count INTEGER NOT NULL DEFAULT 0,
            last_visited TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    for page in PAGES:
        cursor.execute("""
            INSERT OR IGNORE INTO page_visitors (page_name, visit_count)
            VALUES (?, 0)
        """, (page,))

    conn.commit()
    conn.close()


@app.route("/")
def index():
    # Default landing page; change to "login.html" if you want login first
    return send_from_directory(".", "Amit.html")


@app.route("/<path:filename>")
def serve_static_files(filename):
    if os.path.exists(filename):
        return send_from_directory(".", filename)
    return jsonify({"error": "File not found"}), 404


@app.route("/api/visit/<page_name>", methods=["GET", "POST"])
def handle_visit(page_name):
    """
    POST: Increment visitor count for <page_name> and return updated count.
    GET:  Read current visitor count without incrementing.
    """
    key = page_name.lower().replace(".html", "").strip()

    conn = get_db_connection()
    cursor = conn.cursor()

    if request.method == "POST":
        cursor.execute("""
            INSERT INTO page_visitors (page_name, visit_count, last_visited)
            VALUES (?, 1, CURRENT_TIMESTAMP)
            ON CONFLICT(page_name) DO UPDATE SET
                visit_count = visit_count + 1,
                last_visited = CURRENT_TIMESTAMP
        """, (key,))
        conn.commit()
    else:
        cursor.execute("""
            INSERT OR IGNORE INTO page_visitors (page_name, visit_count)
            VALUES (?, 0)
        """, (key,))
        conn.commit()

    row = cursor.execute(
        "SELECT page_name, visit_count, last_visited FROM page_visitors WHERE page_name = ?",
        (key,)
    ).fetchone()
    conn.close()

    return jsonify({
        "page": row["page_name"],
        "visitors": row["visit_count"],
        "last_visited": row["last_visited"]
    })


@app.route("/api/visitors", methods=["GET"])
def all_visitors():
    """Return visitor counts across all pages."""
    conn = get_db_connection()
    rows = conn.execute(
        "SELECT page_name, visit_count, last_visited FROM page_visitors ORDER BY page_name"
    ).fetchall()
    conn.close()

    return jsonify([dict(row) for row in rows])


@app.route("/api/login", methods=["POST"])
def login():
    """Optional backend login check for login.html."""
    data = request.get_json(silent=True) or {}
    username = data.get("username", "").strip()
    password = data.get("password", "").strip()

    # Replace with real user verification / hashed passwords in production
    if username == "admin" and password == "1234":
        return jsonify({"success": True, "message": "Login successful"})
    return jsonify({"success": False, "message": "Invalid username or password"}), 401


if __name__ == "__main__":
    init_db()
    app.run(host="127.0.0.1", port=5000, debug=True)