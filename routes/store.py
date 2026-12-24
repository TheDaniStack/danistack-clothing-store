from flask import Blueprint, render_template
store = Blueprint("store", __name__)

@store.route("/")
def home():
    return render_template("index.html")

@store.route("/shop")
def shop():
    return render_template("shop.html")

@store.route("/collections")
def collections():
    return render_template("collections.html")

@store.route("/about")
def about():
    return render_template("about.html")

@store.route("/contact")
def contact():
    return render_template("contact.html")

@store.route("/cart")
def cart():
    return render_template("cart.html")

@store.route("/product")
def product():
    return render_template("product.html")