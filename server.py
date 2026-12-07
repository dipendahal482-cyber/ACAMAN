import sqlite3
from flask import Flask, render_template, request, redirect, session

app = Flask(__name__, template_folder="../frontend")
app.secret_key = "12345"


def connect_db():
    conn = sqlite3.connect("acaman.db")
    conn.row_factory = sqlite3.Row
    return conn


def make_tables():
    conn = connect_db()
    with open("schema.sql") as file:
        conn.executescript(file.read())
    conn.commit()
    conn.close()


@app.route("/")
def welcome():
    return render_template("welcome.html")


@app.route("/login", methods=["GET", "POST"])
def login():
    msg = ""
    if request.method == "POST":
        email = request.form["email"]
        password = request.form["password"]

        conn = connect_db()
        user = conn.execute(
            "SELECT * FROM users WHERE email = ? AND password = ?",
            (email, password),
        ).fetchone()
        conn.close()

        if user:
            session["user_id"] = user["id"]
            session["name"] = user["name"]
            return redirect("/dashboard")
        msg = "Wrong email or password"

    return render_template("login.html", msg=msg)


@app.route("/register", methods=["POST"])
def register():
    name = request.form["name"]
    email = request.form["email"]
    password = request.form["password"]

    conn = connect_db()
    conn.execute(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        (name, email, password),
    )
    conn.commit()
    conn.close()
    return redirect("/login")


@app.route("/logout")
def logout():
    session.clear()
    return redirect("/login")


if __name__ == "__main__":
    make_tables()
    app.run(debug=True)
