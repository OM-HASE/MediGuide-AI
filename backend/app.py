from flask import Flask
from flask_cors import CORS
from routes.query_routes import query_bp

def create_app():
    app = Flask(__name__)
    CORS(app)

    # Register Blueprints
    app.register_blueprint(query_bp)

    return app

if __name__ == "__main__":
    app = create_app()
    app.run(debug=True, port=5000)