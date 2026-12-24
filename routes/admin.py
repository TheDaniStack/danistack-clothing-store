from flask import Blueprint, render_template
admin = Blueprint("admin", __name__)

@admin.route("/admin/dashboard")
def dashboard():
    return render_template("admin/dashboard.html")

@admin.route("/admin/products/add")
def add_product():
    return render_template("admin/add_product.html")

@admin.route("/admin/products/edit")
def edit_product():
    return render_template("admin/edit_product.html")

@admin.route("/admin/products/delete")
def delete_product():
    return "Deleted"

@admin.route("/admin/products")
def manage_products():
    return render_template("admin/products.html")