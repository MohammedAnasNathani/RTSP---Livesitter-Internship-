import React, { useState, useCallback, useRef } from 'react';
import VideoPlayer from './components/VideoPlayer/VideoPlayer';
import ControlPanel from './components/ControlPanel/ControlPanel';
import StreamConfig from './components/StreamConfig/StreamConfig';
import OverlayWrapper from './components/Overlay/OverlayWrapper';
import { useOverlays } from './hooks/useOverlays';
import { streamApi } from './services/api';
import './App.css';

function App() {
  // Stream state
  const [rtspUrl, setRtspUrl] = useState('');
  const [hlsUrl, setHlsUrl] = useState(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [streamError, setStreamError] = useState(null);
  const [isDemoMode, setIsDemoMode] = useState(false); // NEW

  // Player state
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);

  // Overlay state
  const {
    overlays,
    loading: overlaysLoading,
    error: overlaysError,
    selectedOverlay,
    setSelectedOverlay,
    createOverlay,
    updateOverlay,
    deleteOverlay,
    updatePosition,
    updateSize,
  } = useOverlays();

  const videoContainerRef = useRef(null);

  // Start Demo Mode - NEW
  const handleStartDemo = useCallback(() => {
    setIsDemoMode(true);
    setIsPlaying(true);
    setStreamError(null);
  }, []);

  // Start RTSP stream
  const handleStartStream = useCallback(async (url) => {
    setIsConnecting(true);
    setStreamError(null);

    try {
      const response = await streamApi.start(url);
      if (response.success) {
        setRtspUrl(url);
        setHlsUrl(response.data.hlsUrl);
        setIsStreaming(true);
        setIsPlaying(true);
      } else {
        setStreamError(response.error || 'Failed to start stream');
      }
    } catch (error) {
      setStreamError(error.response?.data?.error || error.message || 'Connection failed');
    } finally {
      setIsConnecting(false);
    }
  }, []);

  // Stop stream (and demo mode)
  const handleStopStream = useCallback(async () => {
    if (isStreaming) {
      try {
        await streamApi.stop();
      } catch (error) {
        console.error('Failed to stop stream:', error);
      }
    }
    setHlsUrl(null);
    setIsStreaming(false);
    setIsPlaying(false);
    setRtspUrl('');
    setIsDemoMode(false);
  }, [isStreaming]);

  // Play/Pause toggle
  const handlePlayPause = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  // Volume change
  const handleVolumeChange = useCallback((newVolume) => {
    setVolume(newVolume);
  }, []);

  // Clear overlay selection when clicking on video container
  const handleContainerClick = useCallback((e) => {
    // Only deselect if clicking directly on container, not on overlay
    if (e.target === e.currentTarget || e.target.classList.contains('overlay-layer')) {
      setSelectedOverlay(null);
    }
  }, [setSelectedOverlay]);

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 6C4 4.89543 4.89543 4 6 4H18C19.1046 4 20 4.89543 20 6V14C20 15.1046 19.1046 16 18 16H6C4.89543 16 4 15.1046 4 14V6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M8 20L16 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 16L12 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9 9L11 11L15 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="logo-text">
              <h1>RTSP Overlay Studio</h1>
              <span className="tagline">Real-time video overlay management</span>
            </div>
          </div>
          <div className="header-status">
            {isDemoMode && (
              <span className="status-badge demo">
                <span className="status-dot"></span>
                Demo Mode
              </span>
            )}
            {isStreaming && !isDemoMode && (
              <span className="status-badge connected">
                <span className="status-dot"></span>
                Streaming
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        <div className="main-grid">
          {/* Video Section */}
          <section className="video-section">
            {/* Stream Config */}
            <StreamConfig
              rtspUrl={rtspUrl}
              onUrlChange={setRtspUrl}
              onStartStream={handleStartStream}
              onStopStream={handleStopStream}
              onStartDemo={handleStartDemo}
              isStreaming={isStreaming}
              isConnecting={isConnecting}
              isDemoMode={isDemoMode}
              error={streamError}
            />

            {/* Video Player */}
            <div
              className="video-wrapper"
              ref={videoContainerRef}
              onClick={handleContainerClick}
            >
              <VideoPlayer
                hlsUrl={hlsUrl}
                demoMode={isDemoMode}
                isPlaying={isPlaying}
                volume={volume}
                onPlayPause={handlePlayPause}
                onVolumeChange={handleVolumeChange}
                onError={(err) => console.error('Player error:', err)}
              >
                {/* Render overlays on top of video */}
                {overlays.map((overlay) => (
                  <OverlayWrapper
                    key={overlay.id}
                    overlay={overlay}
                    isSelected={selectedOverlay?.id === overlay.id}
                    onSelect={setSelectedOverlay}
                    onPositionChange={updatePosition}
                    onSizeChange={updateSize}
                    containerRef={videoContainerRef}
                  />
                ))}
              </VideoPlayer>
            </div>
          </section>

          {/* Control Panel Section */}
          <aside className="control-section">
            <ControlPanel
              overlays={overlays}
              selectedOverlay={selectedOverlay}
              onSelectOverlay={setSelectedOverlay}
              onCreateOverlay={createOverlay}
              onUpdateOverlay={updateOverlay}
              onDeleteOverlay={deleteOverlay}
            />
          </aside>
        </div>
      </main>
    </div>
  );
}

export default App;
