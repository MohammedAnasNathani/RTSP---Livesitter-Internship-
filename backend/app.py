"""
RTSP Livestream Overlay Web Application - Backend
Flask Application Entry Point
"""
from flask import Flask, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from config import Config

# Import blueprints
from routes.overlays import overlays_bp
from routes.stream import stream_bp
from routes.settings import settings_bp

def create_app():
    """Application factory"""
    app = Flask(__name__)
    app.config.from_object(Config)
    
    # Setup CORS
    CORS(app, origins=Config.CORS_ORIGINS, supports_credentials=True)
    
    # Setup MongoDB connection
    try:
        client = MongoClient(Config.MONGO_URI)
        app.db = client[Config.MONGO_DB_NAME]
        # Test connection
        client.admin.command('ping')
        print(f"✅ Connected to MongoDB: {Config.MONGO_DB_NAME}")
    except Exception as e:
        print(f"⚠️ MongoDB connection failed: {e}")
        print("   The app will still run, but overlay persistence won't work.")
        # Create a mock db object for development without MongoDB
        app.db = None
    
    # Register blueprints
    app.register_blueprint(overlays_bp)
    app.register_blueprint(stream_bp)
    app.register_blueprint(settings_bp)
    
    # Health check endpoint
    @app.route('/api/health', methods=['GET'])
    def health_check():
        mongodb_status = 'connected' if app.db is not None else 'disconnected'
        return jsonify({
            'status': 'healthy',
            'mongodb': mongodb_status,
            'message': 'RTSP Overlay API is running'
        }), 200
    
    # Root endpoint
    @app.route('/', methods=['GET'])
    def root():
        return jsonify({
            'name': 'RTSP Livestream Overlay API',
            'version': '1.0.0',
            'endpoints': {
                'health': '/api/health',
                'overlays': '/api/overlays',
                'stream': '/api/stream',
                'settings': '/api/settings',
                'hls': '/hls/<filename>'
            }
        }), 200
    
    # Error handlers
    @app.errorhandler(404)
    def not_found(error):
        return jsonify({
            'success': False,
            'error': 'Resource not found'
        }), 404
    
    @app.errorhandler(500)
    def internal_error(error):
        return jsonify({
            'success': False,
            'error': 'Internal server error'
        }), 500
    
    return app

# Create the application instance
app = create_app()

if __name__ == '__main__':
    print("🚀 Starting RTSP Livestream Overlay API...")
    print("   Backend running at http://localhost:5000")
    app.run(host='0.0.0.0', port=5000, debug=Config.DEBUG)
