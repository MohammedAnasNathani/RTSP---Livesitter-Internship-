import React, { useState } from 'react';
import './StreamConfig.css';

const StreamConfig = ({
    rtspUrl,
    onUrlChange,
    onStartStream,
    onStopStream,
    onStartDemo, // NEW
    isStreaming,
    isConnecting,
    isDemoMode, // NEW
    error
}) => {
    const [inputUrl, setInputUrl] = useState(rtspUrl || '');
    const [showExamples, setShowExamples] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (inputUrl.trim()) {
            onStartStream(inputUrl.trim());
        }
    };

    const handleStop = () => {
        onStopStream();
        setInputUrl('');
    };

    const exampleUrls = [
        { label: 'Big Buck Bunny (Reliable)', url: 'rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4' },
        { label: 'RTSP.me Pattern (Test)', url: 'rtsp://stream.rtsp.me/pattern' },
        { label: 'Local Camera', url: 'rtsp://localhost:8554/stream' },
    ];

    return (
        <div className="stream-config">
            <div className="config-header">
                <div className="header-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8.009 8.009 0 0 1-8 8z" />
                        <path d="M12 12a3 3 0 1 0-3-3 3 3 0 0 0 3 3z" />
                        <path d="M7.75 7.75a6 6 0 0 1 8.5 0" />
                        <path d="M5.6 5.6a9 9 0 0 1 12.8 0" />
                    </svg>
                </div>
                <div className="header-text">
                    <h3>Stream Configuration</h3>
                    <p>Connect to an RTSP source or use Demo Mode</p>
                </div>
                <div className={`status-indicator ${isStreaming || isDemoMode ? 'active' : ''}`}>
                    {isDemoMode ? 'Demo Mode' : isStreaming ? 'Connected' : 'Disconnected'}
                </div>
            </div>

            {/* DEMO MODE BUTTON - BIG AND PROMINENT */}
            {!isStreaming && !isDemoMode && (
                <div className="demo-mode-section">
                    <button
                        className="btn-demo"
                        onClick={onStartDemo}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                        </svg>
                        🎬 Start Demo Mode (Recommended for Testing)
                    </button>
                    <p className="demo-hint">Use Demo Mode to test overlays with a sample video - no RTSP setup needed!</p>
                </div>
            )}

            {/* Show stop button when in demo mode */}
            {isDemoMode && (
                <div className="demo-active">
                    <div className="demo-active-badge">
                        <span>🎬 Demo Mode Active</span>
                        <button className="btn-disconnect" onClick={handleStop}>
                            Exit Demo
                        </button>
                    </div>
                </div>
            )}

            {/* RTSP Form - Only show when not streaming */}
            {!isStreaming && !isDemoMode && (
                <>
                    <div className="divider">
                        <span>OR connect to RTSP stream</span>
                    </div>

                    <form onSubmit={handleSubmit} className="url-form">
                        <div className="input-group">
                            <input
                                type="text"
                                value={inputUrl}
                                onChange={(e) => setInputUrl(e.target.value)}
                                placeholder="rtsp://your-stream-url"
                                disabled={isConnecting}
                                className={error ? 'error' : ''}
                            />
                            <button
                                type="submit"
                                className="btn-connect"
                                disabled={!inputUrl.trim() || isConnecting}
                            >
                                {isConnecting ? (
                                    <>
                                        <span className="spinner"></span>
                                        Connecting...
                                    </>
                                ) : (
                                    <>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                                        </svg>
                                        Connect
                                    </>
                                )}
                            </button>
                        </div>

                        {error && (
                            <div className="error-message">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <line x1="12" y1="8" x2="12" y2="12"></line>
                                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                                </svg>
                                {error}
                            </div>
                        )}
                    </form>

                    {/* Example URLs */}
                    <div className="examples-section">
                        <button
                            className="examples-toggle"
                            onClick={() => setShowExamples(!showExamples)}
                        >
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                style={{ transform: showExamples ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
                            >
                                <polyline points="6 9 12 15 18 9"></polyline>
                            </svg>
                            Example RTSP URLs
                        </button>

                        {showExamples && (
                            <div className="examples-list">
                                {exampleUrls.map((example, index) => (
                                    <div
                                        key={index}
                                        className="example-item"
                                        onClick={() => setInputUrl(example.url)}
                                    >
                                        <span className="example-label">{example.label}</span>
                                        <code className="example-url">{example.url}</code>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </>
            )}

            {/* Show disconnect when streaming via RTSP */}
            {isStreaming && !isDemoMode && (
                <div className="streaming-active">
                    <button className="btn-disconnect" onClick={handleStop}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                        </svg>
                        Disconnect Stream
                    </button>
                </div>
            )}

            {/* Quick Tips - Always visible */}
            <div className="tips-section">
                <h4>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#fbbf24' }}>
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="16" x2="12" y2="12"></line>
                        <line x1="12" y1="8" x2="12.01" y2="8"></line>
                    </svg>
                    Quick Tips
                </h4>
                <ul>
                    <li><strong>Demo Mode</strong> uses a sample video - perfect for testing overlays!</li>
                    <li>Create overlays using the <strong>Control Panel</strong> on the right</li>
                    <li>Drag overlays to reposition, use corner handles to resize</li>
                </ul>
            </div>
        </div>
    );
};

export default StreamConfig;
