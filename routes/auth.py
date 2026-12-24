from flask import Blueprint, render_template

auth = Blueprint("auth", __name__)

@auth.route("/admin/login")
def login():
    return render_template("admin/login.html")