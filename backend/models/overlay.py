"""
Overlay Model Schema
"""
from datetime import datetime
from bson.objectid import ObjectId

def create_overlay(data):
    """Create a new overlay document"""
    return {
        'type': data.get('type', 'text'),  # 'text' or 'image'
        'content': data.get('content', ''),  # Text content or image URL
        'position': {
            'x': data.get('position', {}).get('x', 100),
            'y': data.get('position', {}).get('y', 100)
        },
        'size': {
            'width': data.get('size', {}).get('width', 200),
            'height': data.get('size', {}).get('height', 100)
        },
        'style': {
            'fontSize': data.get('style', {}).get('fontSize', '24px'),
            'fontFamily': data.get('style', {}).get('fontFamily', 'Arial, sans-serif'),
            'color': data.get('style', {}).get('color', '#ffffff'),
            'backgroundColor': data.get('style', {}).get('backgroundColor', 'rgba(0, 0, 0, 0.5)'),
            'fontWeight': data.get('style', {}).get('fontWeight', 'normal'),
            'textAlign': data.get('style', {}).get('textAlign', 'center'),
            'borderRadius': data.get('style', {}).get('borderRadius', '8px'),
            'padding': data.get('style', {}).get('padding', '10px')
        },
        'visible': data.get('visible', True),
        'zIndex': data.get('zIndex', 1),
        'createdAt': datetime.utcnow(),
        'updatedAt': datetime.utcnow()
    }

def update_overlay(existing, data):
    """Update an existing overlay document"""
    updated = existing.copy()
    
    if 'type' in data:
        updated['type'] = data['type']
    if 'content' in data:
        updated['content'] = data['content']
    if 'position' in data:
        updated['position'] = {
            'x': data['position'].get('x', existing['position']['x']),
            'y': data['position'].get('y', existing['position']['y'])
        }
    if 'size' in data:
        updated['size'] = {
            'width': data['size'].get('width', existing['size']['width']),
            'height': data['size'].get('height', existing['size']['height'])
        }
    if 'style' in data:
        updated['style'] = {**existing.get('style', {}), **data['style']}
    if 'visible' in data:
        updated['visible'] = data['visible']
    if 'zIndex' in data:
        updated['zIndex'] = data['zIndex']
    
    updated['updatedAt'] = datetime.utcnow()
    return updated

def serialize_overlay(overlay):
    """Serialize overlay document for JSON response"""
    return {
        'id': str(overlay['_id']),
        'type': overlay.get('type', 'text'),
        'content': overlay.get('content', ''),
        'position': overlay.get('position', {'x': 0, 'y': 0}),
        'size': overlay.get('size', {'width': 200, 'height': 100}),
        'style': overlay.get('style', {}),
        'visible': overlay.get('visible', True),
        'zIndex': overlay.get('zIndex', 1),
        'createdAt': overlay.get('createdAt', datetime.utcnow()).isoformat(),
        'updatedAt': overlay.get('updatedAt', datetime.utcnow()).isoformat()
    }
