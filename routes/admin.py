import os
import uuid

from flask import Blueprint, render_template, request, redirect, url_for
from werkzeug.utils import secure_filename

from database import get_db_connection


admin = Blueprint("admin", __name__)

ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "webp"}


# Image validation
def allowed_file(filename):
    return (
        "." in filename
        and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS
    )


# Inventory validation
def validate_inventory(inventory):
    if not inventory:
        return False

    seen_sizes = set()

    for item in inventory.split(","):
        if ":" not in item:
            return False

        size, quantity = item.split(":", 1)

        size = size.strip()
        quantity = quantity.strip()

        if not size or not quantity:
            return False

        try:
            quantity = int(quantity)
        except ValueError:
            return False

        if quantity < 0:
            return False

        if size.lower() in seen_sizes:
            return False

        seen_sizes.add(size.lower())

    return True


# Admin dashboard
@admin.route("/admin/dashboard")
def dashboard():
    return render_template("admin/dashboard.html")


# Add product
@admin.route("/admin/products/add", methods=["GET", "POST"])
def add_product():
    if request.method == "POST":
        name = request.form.get("name")
        description = request.form.get("description")
        inventory = request.form.get("inventory")
        price = request.form.get("price")
        image = request.files.get("image")

        # Validate inventory
        if not validate_inventory(inventory):
            return "Invalid inventory format."

        # Validate image
        if not image or not image.filename or not allowed_file(image.filename):
            return "Invalid image. Please upload PNG, JPG, JPEG or WEBP."

        filename = secure_filename(image.filename)
        filename = f"{uuid.uuid4().hex}_{filename}"

        upload_folder = os.path.join(
            os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
            "uploads"
        )

        os.makedirs(upload_folder, exist_ok=True)

        image.save(os.path.join(upload_folder, filename))

        connection = get_db_connection()

        try:
            cursor = connection.cursor()
        
            cursor.execute(
                "INSERT INTO products (name, description, price, image) VALUES (?, ?, ?, ?)",
                (name, description, price, filename)
            )
        
            product_id = cursor.lastrowid
        
            for item in inventory.split(","):
                size, quantity = item.strip().split(":", 1)
        
                cursor.execute(
                    "INSERT INTO product_sizes (product_id, size, quantity) VALUES (?, ?, ?)",
                    (product_id, size.strip(), int(quantity.strip()))
                )
        
            connection.commit()
        
        except Exception:
            connection.rollback()
            raise
        
        finally:
            connection.close()

        return redirect(url_for("admin.manage_products"))

    return render_template("admin/add_product.html")


# Edit product
@admin.route("/admin/products/edit/<int:product_id>")
def edit_product(product_id):
    connection = get_db_connection()
    cursor = connection.cursor()

    cursor.execute(
        "SELECT * FROM products WHERE id = ?",
        (product_id,)
    )

    results = cursor.fetchone()
    connection.close()

    if results is None:
        return "Product not found", 404
    
    return render_template(
        "admin/edit_product.html",
        results=results
    )


# Delete product
@admin.route("/admin/products/delete")
def delete_product():
    return "Deleted"


# Manage products
@admin.route("/admin/products")
def manage_products():
    connection = get_db_connection()
    cursor = connection.cursor()

    cursor.execute(
        "SELECT * FROM products"
    )

    all_products = cursor.fetchall()

    connection.close()

    
    return render_template(
        "admin/products.html",
        all_products=all_products
    )