"""
Stream Routes - Handle RTSP to HLS conversion and streaming
"""
from flask import Blueprint, request, jsonify, send_from_directory, Response
import os
from services.stream_service import StreamService

stream_bp = Blueprint('stream', __name__)
stream_service = StreamService()

@stream_bp.route('/api/stream/start', methods=['POST'])
def start_stream():
    """Start RTSP to HLS conversion"""
    try:
        data = request.get_json()
        
        if not data or 'rtspUrl' not in data:
            return jsonify({
                'success': False,
                'error': 'RTSP URL is required'
            }), 400
        
        rtsp_url = data['rtspUrl']
        
        # Validate RTSP URL format
        if not rtsp_url.startswith('rtsp://'):
            return jsonify({
                'success': False,
                'error': 'Invalid RTSP URL format. URL must start with rtsp://'
            }), 400
        
        result = stream_service.start_stream(rtsp_url)
        
        if result['success']:
            return jsonify({
                'success': True,
                'message': 'Stream started successfully',
                'data': {
                    'hlsUrl': result['hlsUrl'],
                    'streamId': result['streamId']
                }
            }), 200
        else:
            return jsonify({
                'success': False,
                'error': result.get('error', 'Failed to start stream')
            }), 500
            
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@stream_bp.route('/api/stream/stop', methods=['POST'])
def stop_stream():
    """Stop the current stream"""
    try:
        data = request.get_json() or {}
        stream_id = data.get('streamId')
        
        result = stream_service.stop_stream(stream_id)
        
        return jsonify({
            'success': True,
            'message': 'Stream stopped successfully'
        }), 200
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@stream_bp.route('/api/stream/status', methods=['GET'])
def stream_status():
    """Get current stream status"""
    try:
        status = stream_service.get_status()
        return jsonify({
            'success': True,
            'data': status
        }), 200
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@stream_bp.route('/hls/<path:filename>')
def serve_hls(filename):
    """Serve HLS files (m3u8 playlist and ts segments)"""
    from config import Config
    
    hls_dir = Config.HLS_OUTPUT_DIR
    
    # Set appropriate content type
    if filename.endswith('.m3u8'):
        mimetype = 'application/vnd.apple.mpegurl'
    elif filename.endswith('.ts'):
        mimetype = 'video/mp2t'
    else:
        mimetype = 'application/octet-stream'
    
    response = send_from_directory(hls_dir, filename, mimetype=mimetype)
    
    # Add CORS and cache headers for HLS
    response.headers['Access-Control-Allow-Origin'] = '*'
    response.headers['Cache-Control'] = 'no-cache, no-store, must-revalidate'
    response.headers['Pragma'] = 'no-cache'
    response.headers['Expires'] = '0'
    
    return response
