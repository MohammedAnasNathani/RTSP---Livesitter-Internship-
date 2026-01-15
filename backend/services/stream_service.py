"""
Stream Service - RTSP to HLS Conversion using FFmpeg
"""
import subprocess
import os
import signal
import uuid
import shutil
import threading
import time
from config import Config

class StreamService:
    """Service to handle RTSP to HLS conversion"""
    
    def __init__(self):
        self.current_process = None
        self.current_stream_id = None
        self.current_rtsp_url = None
        self.is_streaming = False
        self._ensure_hls_directory()
    
    def _ensure_hls_directory(self):
        """Ensure HLS output directory exists"""
        if not os.path.exists(Config.HLS_OUTPUT_DIR):
            os.makedirs(Config.HLS_OUTPUT_DIR)
    
    def _cleanup_hls_files(self):
        """Remove old HLS files"""
        try:
            for filename in os.listdir(Config.HLS_OUTPUT_DIR):
                file_path = os.path.join(Config.HLS_OUTPUT_DIR, filename)
                if os.path.isfile(file_path):
                    os.unlink(file_path)
        except Exception as e:
            print(f"Error cleaning up HLS files: {e}")
    
    def start_stream(self, rtsp_url):
        """Start RTSP to HLS conversion"""
        try:
            # Stop any existing stream
            self.stop_stream()
            
            # Clean up old HLS files
            self._cleanup_hls_files()
            
            # Generate stream ID
            stream_id = str(uuid.uuid4())[:8]
            
            # HLS output path
            playlist_path = os.path.join(Config.HLS_OUTPUT_DIR, 'stream.m3u8')
            segment_path = os.path.join(Config.HLS_OUTPUT_DIR, 'segment%03d.ts')
            
            # FFmpeg command for RTSP to HLS conversion
            # Using optimized settings for low latency streaming
            ffmpeg_cmd = [
                Config.FFMPEG_PATH,
                '-rtsp_transport', 'tcp',  # Use TCP for RTSP (more reliable)
                '-i', rtsp_url,
                '-c:v', 'libx264',  # Video codec
                '-preset', 'ultrafast',  # Fast encoding for low latency
                '-tune', 'zerolatency',  # Optimize for low latency
                '-c:a', 'aac',  # Audio codec
                '-b:a', '128k',  # Audio bitrate
                '-f', 'hls',  # Output format
                '-hls_time', str(Config.HLS_TIME),  # Segment duration
                '-hls_list_size', str(Config.HLS_LIST_SIZE),  # Playlist size
                '-hls_flags', 'delete_segments+append_list',  # Cleanup old segments
                '-hls_segment_filename', segment_path,
                playlist_path
            ]
            
            # Start FFmpeg process
            self.current_process = subprocess.Popen(
                ffmpeg_cmd,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                stdin=subprocess.PIPE
            )
            
            self.current_stream_id = stream_id
            self.current_rtsp_url = rtsp_url
            self.is_streaming = True
            
            # Wait for initial HLS files to be created (up to 10 seconds)
            start_time = time.time()
            while time.time() - start_time < 10:
                if os.path.exists(playlist_path):
                    break
                time.sleep(0.5)
            
            # Check if process is still running
            if self.current_process.poll() is not None:
                # Process ended, get error output
                _, stderr = self.current_process.communicate()
                error_msg = stderr.decode('utf-8') if stderr else 'Unknown error'
                self.is_streaming = False
                return {
                    'success': False,
                    'error': f'FFmpeg failed: {error_msg[:500]}'
                }
            
            return {
                'success': True,
                'streamId': stream_id,
                'hlsUrl': '/hls/stream.m3u8'
            }
            
        except FileNotFoundError:
            return {
                'success': False,
                'error': 'FFmpeg not found. Please ensure FFmpeg is installed and accessible.'
            }
        except Exception as e:
            self.is_streaming = False
            return {
                'success': False,
                'error': str(e)
            }
    
    def stop_stream(self, stream_id=None):
        """Stop the current stream"""
        try:
            if self.current_process:
                # Gracefully terminate FFmpeg
                self.current_process.terminate()
                try:
                    self.current_process.wait(timeout=5)
                except subprocess.TimeoutExpired:
                    self.current_process.kill()
                
                self.current_process = None
            
            self.is_streaming = False
            self.current_stream_id = None
            self.current_rtsp_url = None
            
            return {'success': True}
        except Exception as e:
            return {'success': False, 'error': str(e)}
    
    def get_status(self):
        """Get current stream status"""
        # Check if process is still running
        if self.current_process and self.current_process.poll() is not None:
            self.is_streaming = False
            self.current_process = None
        
        return {
            'isStreaming': self.is_streaming,
            'streamId': self.current_stream_id,
            'rtspUrl': self.current_rtsp_url,
            'hlsUrl': '/hls/stream.m3u8' if self.is_streaming else None
        }
