from flask import Flask, send_from_directory
from routes.store import store
from routes.auth import auth
from routes.admin import admin
import os

app = Flask(__name__)

app.config["UPLOAD_FOLDER"] = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "uploads"
)

# Serve uploaded product images
@app.route("/uploads/<filename>")
def uploaded_file(filename):
    return send_from_directory(app.config["UPLOAD_FOLDER"], filename)

app.register_blueprint(store)
app.register_blueprint(auth)
app.register_blueprint(admin)

if __name__ == "__main__":
    app.run(debug=True)