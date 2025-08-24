# AI Security Camera - React Frontend

A modern React frontend for the AI Security Camera system, built with Vite and TypeScript.

## 🚀 Features

- **Live Video Streaming**: Real-time video feed from Flask backend
- **AI Security Analysis**: Display AI-powered security insights
- **Interactive Controls**: Adjust detection confidence in real-time
- **Alert System**: Visual and audio alerts for security concerns
- **Status Monitoring**: FPS, connection status, and system health
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## 📋 Prerequisites

- Node.js 18+ installed
- Flask backend running on `http://localhost:5000`
- Backend configured with CORS support

## 🛠️ Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Copy the example environment file and configure it:

```bash
cp .env.example .env
```

Edit `.env` to match your backend configuration:

```env
# Backend API Base URL - Change this to your Flask backend URL
VITE_API_BASE_URL=http://localhost:5000

# Update frequency for status polling (milliseconds)
VITE_STATUS_UPDATE_INTERVAL=2000

# Alert auto-dismiss timeout (milliseconds)
VITE_ALERT_TIMEOUT=10000

# Default detection confidence (0.1 to 1.0)
VITE_DEFAULT_CONFIDENCE=0.5

# Enable debug logging (true/false)
VITE_DEBUG_MODE=false
```

### 3. Configure Backend CORS

Make sure your Flask backend (`web_app.py`) has CORS enabled:

```python
from flask_cors import CORS

# Add this after app = Flask(__name__)
CORS(app, resources={
    r"/api/*": {"origins": "*"},
    r"/video_feed": {"origins": "*"}
})
```

### 4. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is busy)

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── VideoStream.tsx  # Video feed display
│   ├── StatusPanel.tsx  # System status display
│   ├── AIInsights.tsx   # AI analysis display
│   ├── ControlPanel.tsx # Detection controls
│   └── AlertBell.tsx    # Alert system
├── hooks/
│   └── useSecurityData.ts # Security data management
├── utils/
│   └── api.ts          # API utilities
├── App.tsx             # Main application component
└── App.css             # Application styles
```

## 🔧 Backend API Integration

The frontend expects the following Flask endpoints:

- `GET /api/status` - Returns system status and AI analysis
- `GET /api/set_confidence/{confidence}` - Sets detection confidence
- `GET /video_feed` - Video stream endpoint

### Expected Status Response Format

```json
{
  "fps": 30,
  "confidence": 0.5,
  "ai_analysis": "Scene appears normal...",
  "ai_in_progress": false,
  "ai_enabled": true
}
```

## 🚨 Alert System

The alert system triggers when AI analysis contains keywords like:
- "suspicious"
- "threat" 
- "concern"
- "unauthorized"
- "weapon"
- "intruder"

## 🎨 Customization

### Environment Variables

All major configuration options can be set via environment variables in your `.env` file:

- `VITE_API_BASE_URL`: Backend server URL (default: http://localhost:5000)
- `VITE_STATUS_UPDATE_INTERVAL`: How often to poll for status updates in ms (default: 2000)
- `VITE_ALERT_TIMEOUT`: Auto-dismiss alerts after this time in ms (default: 10000)
- `VITE_DEFAULT_CONFIDENCE`: Default detection confidence 0.1-1.0 (default: 0.5)
- `VITE_DEBUG_MODE`: Enable debug logging true/false (default: false)

### Changing Alert Keywords

Edit `src/config.ts` to modify the alert trigger keywords:

```typescript
TRIGGER_KEYWORDS: [
  'suspicious',
  'threat', 
  'concern',
  'unauthorized',
  'weapon',
  'intruder',
  'your-custom-keyword' // Add your keywords here
]
```

### Backend URL Configuration

The easiest way to change the backend URL is via the `.env` file:

```env
VITE_API_BASE_URL=http://your-backend-server:8080
```

Alternatively, you can modify `src/config.ts` directly.

## 📱 Responsive Design

- **Desktop**: Full sidebar layout with video and controls
- **Tablet**: Stacked layout for better mobile viewing
- **Mobile**: Single column with optimized spacing

## 🔍 Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure flask-cors is installed and configured
2. **Video Not Loading**: Check Flask backend is running on port 5000
3. **API Connection Failed**: Verify backend endpoints are accessible
4. **TypeScript Errors**: Run `npm run build` to check for issues

### Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

## 🌟 Key Components

### VideoStream
Displays live video feed with connection status overlay.

### StatusPanel  
Shows real-time FPS, detection confidence, and connection status.

### AIInsights
Displays AI security analysis with warning indicators for threats.

### ControlPanel
Interactive slider for adjusting detection confidence threshold.

### AlertBell
Visual alert system that activates on security concerns.

## 📊 Performance

The app is optimized for real-time updates:
- Status updates every 2 seconds
- Efficient re-rendering with React hooks
- Responsive design for all screen sizes
- Error handling for connection issues

## 🔒 Security Features

- Real-time threat detection display
- Visual and audio alert system  
- Connection status monitoring
- Error handling for backend issues

## 📄 License

This project is part of the AI Security Camera system.
