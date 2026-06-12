from flask import Flask, render_template
from flask import request, redirect
from flask import session

import sqlite3
import os

app = Flask(__name__)

app.secret_key = "bio_project"

UPLOAD_FOLDER = "uploads"

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)


def get_db():

    conn = sqlite3.connect("database.db")

    conn.row_factory = sqlite3.Row

    return conn


def create_tables():

    conn = get_db()

    conn.execute("""
    CREATE TABLE IF NOT EXISTS users(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT
    )
    """)

    conn.execute("""
    CREATE TABLE IF NOT EXISTS sequences(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        header TEXT,
        sequence TEXT
    )
    """)

    conn.commit()

    conn.close()


create_tables()


@app.route("/")
def home():

    return render_template("login.html")


@app.route("/register", methods=["GET","POST"])
def register():

    if request.method == "POST":

        username = request.form["username"]
        password = request.form["password"]

        conn = get_db()

        conn.execute(
            "INSERT INTO users(username,password) VALUES (?,?)",
            (username,password)
        )

        conn.commit()

        conn.close()

        return redirect("/")

    return render_template("register.html")


@app.route("/login", methods=["POST"])
def login():

    username = request.form["username"]
    password = request.form["password"]

    conn = get_db()

    user = conn.execute(
        "SELECT * FROM users WHERE username=? AND password=?",
        (username,password)
    ).fetchone()

    conn.close()

    if user:

        session["user_id"] = user["id"]

        return redirect("/upload")

    return "Invalid Login"


@app.route("/upload")
def upload():

    if "user_id" not in session:

        return redirect("/")

    return render_template("upload.html")


@app.route("/process", methods=["POST"])
def process():

    file = request.files["fasta"]

    filepath = os.path.join(
        app.config["UPLOAD_FOLDER"],
        file.filename
    )

    file.save(filepath)

    with open(filepath) as f:

        lines = f.readlines()

    header = lines[0].strip()

    sequence = ""

    for line in lines[1:]:

        sequence += line.strip()

    conn = get_db()

    conn.execute(
        """
        INSERT INTO sequences
        (user_id,header,sequence)
        VALUES (?,?,?)
        """,
        (
            session["user_id"],
            header,
            sequence
        )
    )

    conn.commit()

    conn.close()

    length = len(sequence)

    gc = (
        sequence.count("G") +
        sequence.count("C")
    ) / length * 100

    return render_template(
        "result.html",
        header=header,
        sequence=sequence,
        length=length,
        gc=round(gc,2)
    )


@app.route("/logout")
def logout():

    session.clear()

    return redirect("/")


if __name__ == "__main__":

    app.run(debug=True)