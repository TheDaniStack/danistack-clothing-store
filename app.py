from flask import Flask
from routes.store import store

app = Flask(__name__)
app.register_blueprint(store)

if __name__ == "__main__":
    app.run(debug=True)