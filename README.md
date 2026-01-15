# 📺 RTSP Livestream Overlay Web Application

A modern web application that plays livestream video from RTSP sources and allows users to create, manage, and display custom overlays on top of the video in real-time.

![Tech Stack](https://img.shields.io/badge/Frontend-React-61DAFB?style=flat-square&logo=react)
![Tech Stack](https://img.shields.io/badge/Backend-Flask-000000?style=flat-square&logo=flask)
![Tech Stack](https://img.shields.io/badge/Database-MongoDB-47A248?style=flat-square&logo=mongodb)
![Tech Stack](https://img.shields.io/badge/Streaming-FFmpeg-007808?style=flat-square&logo=ffmpeg)

---

## 📋 Table of Contents

- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Setup Instructions](#-setup-instructions)
- [How to Use](#-how-to-use)
- [API Documentation](#-api-documentation)
- [demo Video](#-demo-video)
- [Troubleshooting](#-troubleshooting)

---

## 🎯 Features

### Livestream Playback
- ✅ Play livestreams from user-provided RTSP URLs
- ✅ Real-time RTSP to HLS conversion using FFmpeg
- ✅ Basic playback controls: **Play**, **Pause**, **Volume control**
- ✅ Fullscreen mode support
- ✅ Live streaming indicator
- ✅ **Demo Mode** for testing without RTSP connection

### Overlay Functionality
- ✅ Add **text overlays** with custom styling (font size, color, background)
- ✅ Add **image overlays** via URL
- ✅ **Drag-and-drop** positioning for all overlays
- ✅ **Resize overlays** using corner handles
- ✅ Real-time overlay updates on the livestream view
- ✅ Edit overlay properties dynamically

### CRUD APIs
- ✅ **Create** overlays
- ✅ **Read/List** overlays
- ✅ **Update** overlay properties (position, size, content, style)
- ✅ **Delete** overlays

---

## 🛠️ Technology Stack

| Component | Technology |
|-----------|------------|
| **Backend** | Python Flask |
| **Database** | MongoDB |
| **Frontend** | React + Vite |
| **Streaming** | FFmpeg (RTSP → HLS) |
| **Video Player** | react-player + hls.js |
| **Drag & Drop** | react-draggable |
| **Resize** | react-resizable |

---

## 📁 Project Structure

```
RTSP-Internship-Assignment/
├── backend/
│   ├── app.py                 # Main Flask application
│   ├── config.py              # Configuration settings
│   ├── requirements.txt       # Python dependencies
│   ├── .env.example           # Environment variables template
│   ├── models/
│   │   └── overlay.py         # Overlay model schema
│   ├── routes/
│   │   ├── overlays.py        # Overlay CRUD endpoints
│   │   ├── stream.py          # Streaming endpoints
│   │   └── settings.py        # Settings endpoints
│   ├── services/
│   │   └── stream_service.py  # FFmpeg RTSP→HLS service
│   └── static/hls/            # HLS output directory
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── VideoPlayer/   # HLS video player component
│   │   │   ├── Overlay/       # Draggable/resizable overlays
│   │   │   ├── ControlPanel/  # Overlay management UI
│   │   │   └── StreamConfig/  # RTSP URL configuration
│   │   ├── services/
│   │   │   └── api.js         # Axios API client
│   │   ├── hooks/
│   │   │   └── useOverlays.js # Overlay state management
│   │   ├── App.jsx            # Main application component
│   │   ├── App.css            # Application styles
│   │   └── main.jsx           # Entry point
│   ├── package.json           # Node.js dependencies
│   └── vite.config.js         # Vite configuration
│
├── .gitignore                 # Git ignore rules
└── README.md                  # This file
```

---

## 🚀 Setup Instructions

### Prerequisites

Ensure the following are installed on your system:

| Requirement | Version | Download Link |
|-------------|---------|---------------|
| Python | 3.8+ | [python.org](https://www.python.org/downloads/) |
| Node.js | 18+ | [nodejs.org](https://nodejs.org/) |
| MongoDB | 6.0+ | [mongodb.com](https://www.mongodb.com/try/download/community) |
| FFmpeg | Latest | [ffmpeg.org](https://ffmpeg.org/download.html) |

### Step 1: Clone the Repository

```bash
git clone https://github.com/MohammedAnasNathani/RTSP---Livesitter-Internship-.git
cd RTSP-Internship-Assignment
```

### Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create and activate virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install Python dependencies
pip install -r requirements.txt

# Create environment file (optional - uses defaults if not provided)
cp .env.example .env

# Start MongoDB (in a separate terminal if not running as a service)
mongod

# Start the Flask server
python app.py
```

The backend will be running at `http://localhost:5000`

### Step 3: Frontend Setup

```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install Node.js dependencies
npm install

# Start the development server
npm run dev
```

The frontend will be running at `http://localhost:5173`

### Step 4: Access the Application

Open your browser and navigate to: **http://localhost:5173**

---

## 📹 How to Use

### Playing the Livestream

#### Option A: Demo Mode (Recommended for Testing)
1. Open the application at `http://localhost:5173`
2. Click the **"▶ Start Demo Mode"** button
3. A sample video will start playing immediately
4. Use this mode to test overlay functionality without needing an RTSP source

#### Option B: RTSP Stream
1. Enter your RTSP URL in the "Stream Configuration" section
   - Example: `rtsp://rtsp.stream/pattern`
2. Click **"▶ Connect"** to start the stream
3. Use the video controls:
   - **Play/Pause** button
   - **Volume** slider
   - **Fullscreen** toggle

### Providing RTSP URLs

| Source | URL Format |
|--------|------------|
| RTSP.me | `rtsp://rtsp.stream/pattern` |
| IP Camera | `rtsp://username:password@camera-ip:554/stream` |
| Local Server | `rtsp://localhost:8554/stream` |

### Managing Overlays

#### Creating an Overlay
1. In the **Control Panel** (right side), click the **"Create"** tab
2. Select overlay type: **Text** or **Image**
3. Enter content:
   - For text: Type your message
   - For image: Paste an image URL
4. (Optional) Customize styling:
   - Font size, color, background for text overlays
5. Click **"✨ Create Overlay"**

#### Positioning an Overlay
1. Click and **drag** any overlay on the video
2. Release to set the new position
3. Changes are **saved automatically**

#### Resizing an Overlay
1. Click on an overlay to **select** it (blue outline appears)
2. Drag any **corner handle** to resize
3. Release to set the new size

#### Editing an Overlay
1. Click on an overlay in the list or directly on the video
2. Switch to the **"Edit"** tab
3. Modify properties:
   - Content (text or image URL)
   - Position (X, Y coordinates)
   - Size (Width, Height)
   - Text styling (font size, color, background)
4. Click **"💾 Save Changes"**

#### Deleting an Overlay
1. In the overlays list, click the **🗑️** (trash) button
2. Or select an overlay and click **"🗑️ Delete"** in the edit panel

---

## 📚 API Documentation

**Base URL:** `http://localhost:5000`

### Health Check

```http
GET /api/health
```

**Response:**
```json
{
  "status": "healthy",
  "mongodb": "connected",
  "message": "RTSP Overlay API is running"
}
```

---

### Overlays API

#### List All Overlays

```http
GET /api/overlays
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "678abc123def...",
      "type": "text",
      "content": "Hello World",
      "position": { "x": 100, "y": 50 },
      "size": { "width": 200, "height": 80 },
      "style": {
        "fontSize": "24px",
        "color": "#ffffff",
        "backgroundColor": "rgba(0, 0, 0, 0.7)"
      },
      "visible": true,
      "zIndex": 1,
      "createdAt": "2026-01-15T10:30:00Z",
      "updatedAt": "2026-01-15T10:30:00Z"
    }
  ],
  "count": 1
}
```

#### Get Single Overlay

```http
GET /api/overlays/:id
```

#### Create Overlay

```http
POST /api/overlays
Content-Type: application/json
```

**Request Body:**
```json
{
  "type": "text",
  "content": "Breaking News",
  "position": { "x": 100, "y": 50 },
  "size": { "width": 250, "height": 60 },
  "style": {
    "fontSize": "28px",
    "color": "#ffffff",
    "backgroundColor": "#ef4444",
    "fontWeight": "bold"
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "Overlay created successfully",
  "data": { ... }
}
```

#### Update Overlay

```http
PUT /api/overlays/:id
Content-Type: application/json
```

**Request Body (partial update supported):**
```json
{
  "position": { "x": 200, "y": 100 },
  "style": { "fontSize": "32px" }
}
```

#### Delete Overlay

```http
DELETE /api/overlays/:id
```

**Response:**
```json
{
  "success": true,
  "message": "Overlay deleted successfully"
}
```

---

### Stream API

#### Start Stream

```http
POST /api/stream/start
Content-Type: application/json
```

**Request Body:**
```json
{
  "rtspUrl": "rtsp://example.com/stream"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Stream started successfully",
  "data": {
    "hlsUrl": "/hls/stream.m3u8",
    "streamId": "abc12345"
  }
}
```

#### Stop Stream

```http
POST /api/stream/stop
```

#### Get Stream Status

```http
GET /api/stream/status
```

---

### Settings API

#### Get Settings

```http
GET /api/settings
```

#### Update Settings

```http
PUT /api/settings
Content-Type: application/json
```

---

## 🎥 Demo Video

A screen-recorded demo video with voice-over is included, demonstrating:

1. ✅ Starting the application (backend and frontend)
2. ✅ Playing the livestream (Demo Mode / RTSP)
3. ✅ Creating overlays (text and image)
4. ✅ Updating overlay properties
5. ✅ Deleting overlays
6. ✅ Real-time overlay behavior (drag-and-drop, resize)

---

## 🔧 Troubleshooting

### FFmpeg not found
```bash
# Verify FFmpeg installation
ffmpeg -version

# On macOS, install via Homebrew
brew install ffmpeg

# On Ubuntu/Debian
sudo apt install ffmpeg
```

### MongoDB connection failed
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB service
sudo systemctl start mongod  # Linux
brew services start mongodb-community  # macOS
```

### CORS errors
- Ensure both backend (port 5000) and frontend (port 5173) are running
- Check that the frontend URL is in the Flask CORS configuration

### Stream not playing
- Verify the RTSP URL is accessible
- Use **Demo Mode** to test overlay functionality independently
- Check FFmpeg logs for streaming errors
- Ensure the `backend/static/hls/` directory has write permissions

### Port already in use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```

---

## 👤 Author

**Mohammed Anas Nathani**

Created for the RTSP Livestream Overlay Web Application Internship Assignment.

---

## 📄 License

This project was created for an internship assignment evaluation.
