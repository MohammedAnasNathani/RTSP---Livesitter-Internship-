import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    """Application configuration"""
    
    # MongoDB Configuration
    MONGO_URI = os.getenv('MONGO_URI', 'mongodb://localhost:27017/')
    MONGO_DB_NAME = os.getenv('MONGO_DB_NAME', 'rtsp_overlay_app')
    
    # Flask Configuration
    SECRET_KEY = os.getenv('SECRET_KEY', 'dev-secret-key-change-in-production')
    DEBUG = os.getenv('FLASK_DEBUG', 'True').lower() == 'true'
    
    # CORS Configuration
    CORS_ORIGINS = os.getenv('CORS_ORIGINS', 'http://localhost:5173,http://localhost:3000').split(',')
    
    # FFmpeg Configuration
    FFMPEG_PATH = os.getenv('FFMPEG_PATH', 'ffmpeg')
    HLS_OUTPUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'static', 'hls')
    
    # Stream Configuration
    DEFAULT_RTSP_URL = os.getenv('DEFAULT_RTSP_URL', '')
    HLS_TIME = 2  # Segment duration in seconds
    HLS_LIST_SIZE = 5  # Number of segments in playlist
