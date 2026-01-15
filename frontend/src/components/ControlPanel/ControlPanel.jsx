import React, { useState } from 'react';
import './ControlPanel.css';

const ControlPanel = ({
    overlays,
    selectedOverlay,
    onSelectOverlay,
    onCreateOverlay,
    onUpdateOverlay,
    onDeleteOverlay,
}) => {
    const [activeTab, setActiveTab] = useState('overlays');
    const [isCreating, setIsCreating] = useState(false);
    const [newOverlay, setNewOverlay] = useState({
        type: 'text',
        content: '',
    });

    const handleCreateOverlay = async () => {
        if (!newOverlay.content.trim()) {
            alert('Please enter content for the overlay');
            return;
        }

        try {
            await onCreateOverlay({
                type: newOverlay.type,
                content: newOverlay.content,
                position: { x: 100, y: 100 },
                size: {
                    width: newOverlay.type === 'text' ? 200 : 150,
                    height: newOverlay.type === 'text' ? 80 : 150
                },
                style: newOverlay.type === 'text' ? {
                    fontSize: '20px',
                    color: '#ffffff',
                    backgroundColor: 'rgba(0, 0, 0, 0.7)',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    borderRadius: '8px',
                    padding: '15px',
                } : {},
            });
            setNewOverlay({ type: 'text', content: '' });
            setActiveTab('overlays');
        } catch (error) {
            console.error('Failed to create overlay:', error);
        }
    };

    const handleDeleteOverlay = async (id) => {
        if (window.confirm('Are you sure you want to delete this overlay?')) {
            await onDeleteOverlay(id);
        }
    };

    // Icons
    const Icons = {
        Overlays: () => (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                <polyline points="17 21 17 13 7 13 7 21"></polyline>
                <polyline points="7 3 7 8 15 8"></polyline>
            </svg>
        ),
        Create: () => (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="16"></line>
                <line x1="8" y1="12" x2="16" y2="12"></line>
            </svg>
        ),
        Edit: () => (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
        ),
        Text: () => (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="4 7 4 4 20 4 20 7"></polyline>
                <line x1="9" y1="20" x2="15" y2="20"></line>
                <line x1="12" y1="4" x2="12" y2="20"></line>
            </svg>
        ),
        Image: () => (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
            </svg>
        ),
        Delete: () => (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
        ),
        Empty: () => (
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.5 }}>
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="9" y1="3" x2="9" y2="21"></line>
            </svg>
        )
    };

    return (
        <div className="control-panel">
            <div className="panel-header">
                <h2>Overlay Studio</h2>
                <p className="panel-subtitle">Create and manage overlays</p>
            </div>

            {/* Tabs */}
            <div className="panel-tabs">
                <button
                    className={`tab-btn ${activeTab === 'overlays' ? 'active' : ''}`}
                    onClick={() => setActiveTab('overlays')}
                >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                        <Icons.Overlays /> Overlays
                    </div>
                </button>
                <button
                    className={`tab-btn ${activeTab === 'create' ? 'active' : ''}`}
                    onClick={() => setActiveTab('create')}
                >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                        <Icons.Create /> Create
                    </div>
                </button>
                {selectedOverlay && (
                    <button
                        className={`tab-btn ${activeTab === 'edit' ? 'active' : ''}`}
                        onClick={() => setActiveTab('edit')}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                            <Icons.Edit /> Edit
                        </div>
                    </button>
                )}
            </div>

            {/* Tab Content */}
            <div className="tab-content">
                {/* Overlays List Tab */}
                {activeTab === 'overlays' && (
                    <div className="overlays-list">
                        {overlays.length === 0 ? (
                            <div className="empty-state" style={{ textAlign: 'center', padding: '40px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                                <Icons.Empty />
                                <p style={{ color: 'var(--text-secondary)' }}>No overlays yet</p>
                                <button
                                    className="btn-primary"
                                    onClick={() => setActiveTab('create')}
                                >
                                    Create Your First Overlay
                                </button>
                            </div>
                        ) : (
                            overlays.map((overlay) => (
                                <div
                                    key={overlay.id}
                                    className={`overlay-item ${selectedOverlay?.id === overlay.id ? 'selected' : ''}`}
                                    onClick={() => onSelectOverlay(overlay)}
                                >
                                    <div className="overlay-item-icon">
                                        {overlay.type === 'image' ? <Icons.Image /> : <Icons.Text />}
                                    </div>
                                    <div className="overlay-item-info">
                                        <span className="overlay-item-type">{overlay.type}</span>
                                        <span className="overlay-item-content">
                                            {overlay.type === 'text'
                                                ? overlay.content.substring(0, 30) + (overlay.content.length > 30 ? '...' : '')
                                                : 'Image URL'}
                                        </span>
                                    </div>
                                    <button
                                        className="btn-icon delete"
                                        style={{
                                            background: 'rgba(239, 68, 68, 0.1)',
                                            color: '#ef4444',
                                            border: 'none',
                                            padding: '8px',
                                            borderRadius: '8px',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s'
                                        }}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDeleteOverlay(overlay.id);
                                        }}
                                    >
                                        <Icons.Delete />
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                )}

                {/* Create Tab */}
                {activeTab === 'create' && (
                    <div className="create-panel">
                        <div className="create-type-selector">
                            <button
                                className={`type-btn ${newOverlay.type === 'text' ? 'active' : ''}`}
                                onClick={() => setNewOverlay({ ...newOverlay, type: 'text', content: '' })}
                            >
                                <span className="type-icon"><Icons.Text /></span>
                                <span>Text Overlay</span>
                            </button>
                            <button
                                className={`type-btn ${newOverlay.type === 'image' ? 'active' : ''}`}
                                onClick={() => setNewOverlay({ ...newOverlay, type: 'image', content: '' })}
                            >
                                <span className="type-icon"><Icons.Image /></span>
                                <span>Image Overlay</span>
                            </button>
                        </div>

                        <div className="create-form">
                            {newOverlay.type === 'text' ? (
                                <div className="form-group">
                                    <label>Text Content</label>
                                    <textarea
                                        value={newOverlay.content}
                                        onChange={(e) => setNewOverlay({ ...newOverlay, content: e.target.value })}
                                        placeholder="Enter your overlay text..."
                                        rows={3}
                                    />
                                </div>
                            ) : (
                                <div className="form-group">
                                    <label>Image URL</label>
                                    <input
                                        type="url"
                                        value={newOverlay.content}
                                        onChange={(e) => setNewOverlay({ ...newOverlay, content: e.target.value })}
                                        placeholder="https://example.com/logo.png"
                                    />
                                    {newOverlay.content && (
                                        <div className="image-preview">
                                            <img src={newOverlay.content} alt="Preview" />
                                        </div>
                                    )}
                                </div>
                            )}

                            <button
                                className="btn-primary full-width"
                                onClick={handleCreateOverlay}
                                disabled={!newOverlay.content.trim()}
                            >
                                ✨ Create Overlay
                            </button>
                        </div>
                    </div>
                )}

                {/* Edit Tab */}
                {activeTab === 'edit' && selectedOverlay && (
                    <OverlayEditor
                        overlay={selectedOverlay}
                        onUpdate={onUpdateOverlay}
                        onDelete={handleDeleteOverlay}
                    />
                )}
            </div>
        </div>
    );
};

// Overlay Editor Component
const OverlayEditor = ({ overlay, onUpdate, onDelete }) => {
    const [editedOverlay, setEditedOverlay] = useState(overlay);

    React.useEffect(() => {
        setEditedOverlay(overlay);
    }, [overlay]);

    const handleChange = (field, value) => {
        setEditedOverlay((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleStyleChange = (field, value) => {
        setEditedOverlay((prev) => ({
            ...prev,
            style: {
                ...prev.style,
                [field]: value,
            },
        }));
    };

    const handleSave = () => {
        onUpdate(overlay.id, editedOverlay);
    };

    return (
        <div className="edit-panel">
            <h3>Edit {overlay.type === 'text' ? 'Text' : 'Image'} Overlay</h3>

            {/* Content */}
            <div className="form-group">
                <label>{overlay.type === 'text' ? 'Text Content' : 'Image URL'}</label>
                {overlay.type === 'text' ? (
                    <textarea
                        value={editedOverlay.content}
                        onChange={(e) => handleChange('content', e.target.value)}
                        rows={3}
                    />
                ) : (
                    <input
                        type="url"
                        value={editedOverlay.content}
                        onChange={(e) => handleChange('content', e.target.value)}
                    />
                )}
            </div>

            {/* Position */}
            <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                    <label>X Position</label>
                    <input
                        type="number"
                        value={editedOverlay.position?.x || 0}
                        onChange={(e) => handleChange('position', {
                            ...editedOverlay.position,
                            x: parseInt(e.target.value) || 0
                        })}
                    />
                </div>
                <div className="form-group">
                    <label>Y Position</label>
                    <input
                        type="number"
                        value={editedOverlay.position?.y || 0}
                        onChange={(e) => handleChange('position', {
                            ...editedOverlay.position,
                            y: parseInt(e.target.value) || 0
                        })}
                    />
                </div>
            </div>

            {/* Size */}
            <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                    <label>Width</label>
                    <input
                        type="number"
                        value={editedOverlay.size?.width || 200}
                        onChange={(e) => handleChange('size', {
                            ...editedOverlay.size,
                            width: parseInt(e.target.value) || 200
                        })}
                    />
                </div>
                <div className="form-group">
                    <label>Height</label>
                    <input
                        type="number"
                        value={editedOverlay.size?.height || 100}
                        onChange={(e) => handleChange('size', {
                            ...editedOverlay.size,
                            height: parseInt(e.target.value) || 100
                        })}
                    />
                </div>
            </div>

            {/* Text-specific styles */}
            {overlay.type === 'text' && (
                <>
                    <div className="form-group">
                        <label>Font Size</label>
                        <select
                            value={editedOverlay.style?.fontSize || '20px'}
                            onChange={(e) => handleStyleChange('fontSize', e.target.value)}
                        >
                            <option value="14px">Small (14px)</option>
                            <option value="18px">Medium (18px)</option>
                            <option value="20px">Large (20px)</option>
                            <option value="24px">X-Large (24px)</option>
                            <option value="32px">XX-Large (32px)</option>
                            <option value="48px">Huge (48px)</option>
                        </select>
                    </div>

                    <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div className="form-group">
                            <label>Text Color</label>
                            <input
                                type="color"
                                value={editedOverlay.style?.color || '#ffffff'}
                                onChange={(e) => handleStyleChange('color', e.target.value)}
                                style={{ height: '42px', padding: '2px' }}
                            />
                        </div>
                        <div className="form-group">
                            <label>Background</label>
                            <input
                                type="color"
                                value={editedOverlay.style?.backgroundColor?.slice(0, 7) || '#000000'}
                                onChange={(e) => handleStyleChange('backgroundColor', e.target.value)} // Simplified for now
                                style={{ height: '42px', padding: '2px' }}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Font Weight</label>
                        <select
                            value={editedOverlay.style?.fontWeight || 'normal'}
                            onChange={(e) => handleStyleChange('fontWeight', e.target.value)}
                        >
                            <option value="normal">Normal</option>
                            <option value="bold">Bold</option>
                            <option value="lighter">Light</option>
                        </select>
                    </div>
                </>
            )}

            <div className="edit-actions" style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                <button className="btn-primary" onClick={handleSave}>
                    💾 Save Changes
                </button>
                <button
                    className="btn-danger"
                    onClick={() => onDelete(overlay.id)}
                >
                    🗑️ Delete
                </button>
            </div>
        </div>
    );
};

export default ControlPanel;
