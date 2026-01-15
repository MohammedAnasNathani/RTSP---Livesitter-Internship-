"""
Overlay CRUD Routes
"""
from flask import Blueprint, request, jsonify
from bson.objectid import ObjectId
from bson.errors import InvalidId
from models.overlay import create_overlay, update_overlay, serialize_overlay

overlays_bp = Blueprint('overlays', __name__)

def get_db():
    """Get database connection from app context"""
    from flask import current_app
    return current_app.db

@overlays_bp.route('/api/overlays', methods=['GET'])
def list_overlays():
    """Get all overlays"""
    try:
        db = get_db()
        overlays = list(db.overlays.find().sort('zIndex', 1))
        return jsonify({
            'success': True,
            'data': [serialize_overlay(o) for o in overlays],
            'count': len(overlays)
        }), 200
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@overlays_bp.route('/api/overlays/<overlay_id>', methods=['GET'])
def get_overlay(overlay_id):
    """Get a single overlay by ID"""
    try:
        db = get_db()
        overlay = db.overlays.find_one({'_id': ObjectId(overlay_id)})
        
        if not overlay:
            return jsonify({
                'success': False,
                'error': 'Overlay not found'
            }), 404
        
        return jsonify({
            'success': True,
            'data': serialize_overlay(overlay)
        }), 200
    except InvalidId:
        return jsonify({
            'success': False,
            'error': 'Invalid overlay ID format'
        }), 400
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@overlays_bp.route('/api/overlays', methods=['POST'])
def create_overlay_route():
    """Create a new overlay"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({
                'success': False,
                'error': 'Request body is required'
            }), 400
        
        # Validate required fields
        if 'type' not in data:
            return jsonify({
                'success': False,
                'error': 'Overlay type is required (text or image)'
            }), 400
        
        if data['type'] not in ['text', 'image']:
            return jsonify({
                'success': False,
                'error': 'Overlay type must be either "text" or "image"'
            }), 400
        
        if 'content' not in data or not data['content']:
            return jsonify({
                'success': False,
                'error': 'Content is required (text or image URL)'
            }), 400
        
        db = get_db()
        overlay_doc = create_overlay(data)
        result = db.overlays.insert_one(overlay_doc)
        overlay_doc['_id'] = result.inserted_id
        
        return jsonify({
            'success': True,
            'message': 'Overlay created successfully',
            'data': serialize_overlay(overlay_doc)
        }), 201
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@overlays_bp.route('/api/overlays/<overlay_id>', methods=['PUT'])
def update_overlay_route(overlay_id):
    """Update an existing overlay"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({
                'success': False,
                'error': 'Request body is required'
            }), 400
        
        db = get_db()
        existing = db.overlays.find_one({'_id': ObjectId(overlay_id)})
        
        if not existing:
            return jsonify({
                'success': False,
                'error': 'Overlay not found'
            }), 404
        
        # Validate type if provided
        if 'type' in data and data['type'] not in ['text', 'image']:
            return jsonify({
                'success': False,
                'error': 'Overlay type must be either "text" or "image"'
            }), 400
        
        updated_overlay = update_overlay(existing, data)
        db.overlays.update_one(
            {'_id': ObjectId(overlay_id)},
            {'$set': updated_overlay}
        )
        
        updated_overlay['_id'] = ObjectId(overlay_id)
        
        return jsonify({
            'success': True,
            'message': 'Overlay updated successfully',
            'data': serialize_overlay(updated_overlay)
        }), 200
    except InvalidId:
        return jsonify({
            'success': False,
            'error': 'Invalid overlay ID format'
        }), 400
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@overlays_bp.route('/api/overlays/<overlay_id>', methods=['DELETE'])
def delete_overlay(overlay_id):
    """Delete an overlay"""
    try:
        db = get_db()
        result = db.overlays.delete_one({'_id': ObjectId(overlay_id)})
        
        if result.deleted_count == 0:
            return jsonify({
                'success': False,
                'error': 'Overlay not found'
            }), 404
        
        return jsonify({
            'success': True,
            'message': 'Overlay deleted successfully'
        }), 200
    except InvalidId:
        return jsonify({
            'success': False,
            'error': 'Invalid overlay ID format'
        }), 400
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500
