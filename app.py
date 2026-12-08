
from flask import Flask, render_template, request, redirect, session
import sqlite3
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)

app.secret_key = "change-this-secret-key"

# =========================================
# IT REDIRECTS TO MUKUL.HTML AFTER LOGIN
# =========================================

REDIRECT_AFTER_LOGIN = "/Mukul"  # It redirects to Mukul.html after Login.

# Database connection
def connect_db():
    return sqlite3.connect("users.db")

# Create database
def setup_database():

    conn = connect_db()
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        )
    """)

    # Create demo account
    cursor.execute(
        "SELECT id FROM users WHERE email = ?",
        ("admin@gmail.com",)
    )

    if cursor.fetchone() is None:
        cursor.execute(
            "INSERT INTO users (email, password) VALUES (?, ?)",
            ("admin@gmail.com",
             generate_password_hash("admin123"))
        )

    conn.commit()
    conn.close()


# Login page
@app.route("/")
def home():
    return render_template("login.html")


# Verify login details
@app.route("/login", methods=["POST"])
def login():

    email = request.form["email"]
    password = request.form["password"]

    conn = connect_db()
    cursor = conn.cursor()

    cursor.execute(
        "SELECT password FROM users WHERE email = ?",
        (email,)
    )

    user = cursor.fetchone()
    conn.close()

    if user and check_password_hash(user[0], password):

        session.clear()
        session["email"] = email

        # AUTOMATIC REDIRECTION
        return redirect(REDIRECT_AFTER_LOGIN)

    return render_template(
        "login.html",
        error="Invalid email or password!"
    )


# Destination page
@app.route("/Mukul")
def dashboard():

    if "email" not in session:
        return redirect("/")

    return render_template("Mukul.html")


# Logout
@app.route("/logout")
def logout():

    session.clear()
    return redirect("/")


if __name__ == "__main__":
    setup_database()
    app.run(debug=True)
