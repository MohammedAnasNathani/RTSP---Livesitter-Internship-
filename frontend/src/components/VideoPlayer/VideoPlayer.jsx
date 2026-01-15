import React, { useRef, useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import Hls from 'hls.js';
import './VideoPlayer.css';

const VideoPlayer = forwardRef(({
    hlsUrl,
    demoMode, // NEW: Demo mode flag
    isPlaying,
    volume,
    onPlayPause,
    onVolumeChange,
    onReady,
    onError,
    children
}, ref) => {
    const playerRef = useRef(null);
    const videoRef = useRef(null);
    const hlsRef = useRef(null);
    const [isReady, setIsReady] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [showControls, setShowControls] = useState(true);
    const controlsTimeoutRef = useRef(null);

    const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    // Demo video URL (Big Buck Bunny HLS stream - reliable!)
    const DEMO_VIDEO_URL = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';

    // Determine final URL
    const fullHlsUrl = demoMode
        ? DEMO_VIDEO_URL
        : (hlsUrl ? `${API_BASE_URL}${hlsUrl}` : null);

    // Handle HLS streaming
    useEffect(() => {
        if (!fullHlsUrl || !videoRef.current) return;

        const video = videoRef.current;

        if (Hls.isSupported()) {
            if (hlsRef.current) {
                hlsRef.current.destroy();
            }

            const hls = new Hls({
                enableWorker: true,
                lowLatencyMode: true,
                backBufferLength: 90,
            });

            hls.loadSource(fullHlsUrl);
            hls.attachMedia(video);

            hls.on(Hls.Events.MANIFEST_PARSED, () => {
                setIsReady(true);
                if (onReady) onReady();
                if (isPlaying) {
                    video.play().catch(console.error);
                }
            });

            hls.on(Hls.Events.ERROR, (event, data) => {
                if (data.fatal) {
                    if (onError) onError(data);
                    console.error('HLS Error:', data);
                }
            });

            hlsRef.current = hls;
        } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
            // Safari native HLS support
            video.src = fullHlsUrl;
            video.addEventListener('loadedmetadata', () => {
                setIsReady(true);
                if (onReady) onReady();
                if (isPlaying) {
                    video.play().catch(console.error);
                }
            });
        }

        return () => {
            if (hlsRef.current) {
                hlsRef.current.destroy();
                hlsRef.current = null;
            }
        };
    }, [fullHlsUrl]);

    // Handle play/pause
    useEffect(() => {
        if (videoRef.current && isReady) {
            if (isPlaying) {
                videoRef.current.play().catch(console.error);
            } else {
                videoRef.current.pause();
            }
        }
    }, [isPlaying, isReady]);

    // Handle volume
    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.volume = volume;
        }
    }, [volume]);

    // Auto-hide controls
    useEffect(() => {
        if (showControls) {
            if (controlsTimeoutRef.current) {
                clearTimeout(controlsTimeoutRef.current);
            }
            controlsTimeoutRef.current = setTimeout(() => {
                setShowControls(false);
            }, 3000);
        }
        return () => {
            if (controlsTimeoutRef.current) {
                clearTimeout(controlsTimeoutRef.current);
            }
        };
    }, [showControls]);

    const handleMouseMove = () => {
        setShowControls(true);
    };

    const handleTimeUpdate = () => {
        if (videoRef.current) {
            setCurrentTime(videoRef.current.currentTime);
            setDuration(videoRef.current.duration || 0);
        }
    };

    const toggleFullscreen = () => {
        const container = playerRef.current;
        if (!container) return;

        if (!isFullscreen) {
            if (container.requestFullscreen) {
                container.requestFullscreen();
            } else if (container.webkitRequestFullscreen) {
                container.webkitRequestFullscreen();
            }
            setIsFullscreen(true);
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if (document.webkitExitFullscreen) {
                document.webkitExitFullscreen();
            }
            setIsFullscreen(false);
        }
    };

    const formatTime = (seconds) => {
        if (!seconds || isNaN(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    useImperativeHandle(ref, () => ({
        getVideoElement: () => videoRef.current,
        getCurrentTime: () => currentTime,
    }));

    return (
        <div
            className={`video-player-container ${isFullscreen ? 'fullscreen' : ''}`}
            ref={playerRef}
            onMouseMove={handleMouseMove}
        >
            {/* Video Element */}
            <video
                ref={videoRef}
                className="video-element"
                onTimeUpdate={handleTimeUpdate}
                playsInline
            />

            {/* Overlay Layer - Children will be rendered here */}
            <div className="overlay-layer">
                {children}
            </div>

            {/* Placeholder when no stream */}
            {!fullHlsUrl && (
                <div className="video-placeholder">
                    <div className="placeholder-content">
                        <svg className="placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <polygon points="5,3 19,12 5,21" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <p>Enter an RTSP URL or use Demo Mode</p>
                    </div>
                </div>
            )}

            {/* Loading indicator */}
            {fullHlsUrl && !isReady && (
                <div className="video-loading">
                    <div className="loading-spinner"></div>
                    <p>{demoMode ? 'Loading demo video...' : 'Connecting to stream...'}</p>
                </div>
            )}

            {/* Demo Mode Badge */}
            {demoMode && isReady && (
                <div className="demo-badge">DEMO MODE</div>
            )}

            {/* Video Controls */}
            <div className={`video-controls ${showControls ? 'visible' : ''}`}>
                <div className="controls-left">
                    <button className="control-btn" onClick={onPlayPause}>
                        {isPlaying ? (
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <rect x="6" y="4" width="4" height="16" rx="1" />
                                <rect x="14" y="4" width="4" height="16" rx="1" />
                            </svg>
                        ) : (
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <polygon points="5,3 19,12 5,21" />
                            </svg>
                        )}
                    </button>

                    <div className="volume-control">
                        <button
                            className="control-btn"
                            onClick={() => onVolumeChange(volume > 0 ? 0 : 0.8)}
                        >
                            {volume === 0 ? (
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <polygon points="11,5 6,9 2,9 2,15 6,15 11,19" />
                                    <line x1="23" y1="9" x2="17" y2="15" stroke="currentColor" strokeWidth="2" />
                                    <line x1="17" y1="9" x2="23" y2="15" stroke="currentColor" strokeWidth="2" />
                                </svg>
                            ) : volume < 0.5 ? (
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <polygon points="11,5 6,9 2,9 2,15 6,15 11,19" />
                                    <path d="M15.54,8.46a5,5,0,0,1,0,7.07" stroke="currentColor" strokeWidth="2" fill="none" />
                                </svg>
                            ) : (
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <polygon points="11,5 6,9 2,9 2,15 6,15 11,19" />
                                    <path d="M15.54,8.46a5,5,0,0,1,0,7.07" stroke="currentColor" strokeWidth="2" fill="none" />
                                    <path d="M19.07,4.93a10,10,0,0,1,0,14.14" stroke="currentColor" strokeWidth="2" fill="none" />
                                </svg>
                            )}
                        </button>
                        <input
                            type="range"
                            className="volume-slider"
                            min="0"
                            max="1"
                            step="0.05"
                            value={volume}
                            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                        />
                    </div>

                    <span className="time-display">
                        {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                </div>

                <div className="controls-right">
                    {!demoMode && <span className="live-badge">● LIVE</span>}
                    <button className="control-btn" onClick={toggleFullscreen}>
                        {isFullscreen ? (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M8,3 L3,3 L3,8" />
                                <path d="M21,8 L21,3 L16,3" />
                                <path d="M8,21 L3,21 L3,16" />
                                <path d="M21,16 L21,21 L16,21" />
                            </svg>
                        ) : (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M8,3 L3,3 L3,8" />
                                <path d="M21,8 L21,3 L16,3" />
                                <path d="M8,21 L3,21 L3,16" />
                                <path d="M21,16 L21,21 L16,21" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
});

VideoPlayer.displayName = 'VideoPlayer';

export default VideoPlayer;
