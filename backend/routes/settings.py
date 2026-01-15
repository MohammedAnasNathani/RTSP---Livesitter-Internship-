"""
Settings Routes - Handle application settings including RTSP URL
"""
from flask import Blueprint, request, jsonify
from datetime import datetime

settings_bp = Blueprint('settings', __name__)

# In-memory settings store (could be moved to MongoDB for persistence)
app_settings = {
    'rtspUrl': '',
    'autoPlay': False,
    'volume': 0.8,
    'updatedAt': None
}

@settings_bp.route('/api/settings', methods=['GET'])
def get_settings():
    """Get current application settings"""
    try:
        return jsonify({
            'success': True,
            'data': app_settings
        }), 200
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@settings_bp.route('/api/settings', methods=['PUT'])
def update_settings():
    """Update application settings"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({
                'success': False,
                'error': 'Request body is required'
            }), 400
        
        # Update settings
        if 'rtspUrl' in data:
            app_settings['rtspUrl'] = data['rtspUrl']
        if 'autoPlay' in data:
            app_settings['autoPlay'] = bool(data['autoPlay'])
        if 'volume' in data:
            app_settings['volume'] = max(0, min(1, float(data['volume'])))
        
        app_settings['updatedAt'] = datetime.utcnow().isoformat()
        
        return jsonify({
            'success': True,
            'message': 'Settings updated successfully',
            'data': app_settings
        }), 200
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500
