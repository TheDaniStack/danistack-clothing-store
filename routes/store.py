from flask import Blueprint, render_template
store = Blueprint("store", __name__)

@store.route("/")
def home():
    return render_template("index.html")