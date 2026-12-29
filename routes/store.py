from flask import Blueprint, render_template
store = Blueprint("store", __name__)
from database import get_db_connection

@store.route("/")
def home():
    return render_template("index.html")

@store.route("/shop")
def shop():
    connection = get_db_connection()
    cursor = connection.cursor()

    cursor.execute("SELECT * FROM products")
    products = cursor.fetchall()

    cursor.execute("SELECT * FROM product_sizes")
    sizes = cursor.fetchall()

    connection.close()
    
    return render_template(
        "shop.html",
        products = products,
        sizes=sizes
    )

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