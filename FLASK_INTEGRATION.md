# Flask Backend Integration Guide

This file shows the expected Flask backend structure for the React frontend.

## Required Flask Routes

Your Flask backend should implement these routes:

### 1. Status Endpoint
```python
@app.route('/api/status')
def get_status():
    return jsonify({
        'fps': current_fps,  # Current video frame rate
        'confidence': detection_confidence,  # Current detection threshold (0.1-1.0)
        'ai_analysis': latest_ai_analysis,  # Latest AI analysis text
        'ai_in_progress': is_analyzing,  # Boolean: is AI currently analyzing
        'ai_enabled': ai_system_enabled  # Boolean: is AI analysis enabled
    })
```

### 2. Set Confidence Endpoint
```python
@app.route('/api/set_confidence/<float:confidence>')
def set_confidence(confidence):
    global detection_confidence
    detection_confidence = max(0.1, min(1.0, confidence))  # Clamp between 0.1-1.0
    return jsonify({'success': True, 'confidence': detection_confidence})
```

### 3. Video Feed Endpoint
```python
@app.route('/video_feed')
def video_feed():
    return Response(generate_frames(), 
                   mimetype='multipart/x-mixed-replace; boundary=frame')

def generate_frames():
    while True:
        # Your existing frame generation code
        success, frame = camera.read()
        if success:
            # Apply your OpenCV processing here
            processed_frame = process_frame(frame)
            
            ret, buffer = cv2.imencode('.jpg', processed_frame)
            frame = buffer.tobytes()
            yield (b'--frame\r\n'
                   b'Content-Type: image/jpeg\r\n\r\n' + frame + b'\r\n')
```

### 4. CORS Configuration
```python
from flask_cors import CORS

app = Flask(__name__)
CORS(app, resources={
    r"/api/*": {"origins": "*"},
    r"/video_feed": {"origins": "*"}
})
```

## Integration with Your OpenCV Backend

To integrate this frontend with your existing OpenCV backend:

1. **Add the status variables** to track system state:
```python
current_fps = 0
detection_confidence = 0.5
latest_ai_analysis = "System starting..."
is_analyzing = False
ai_system_enabled = True
```

2. **Update FPS calculation** in your video processing loop:
```python
import time

fps_start_time = time.time()
frame_count = 0

while True:
    ret, frame = cap.read()
    if ret:
        frame_count += 1
        
        # Calculate FPS every second
        if time.time() - fps_start_time >= 1.0:
            current_fps = frame_count
            frame_count = 0
            fps_start_time = time.time()
        
        # Your existing processing...
```

3. **Update AI analysis** when you get results:
```python
def update_ai_analysis(analysis_text):
    global latest_ai_analysis, is_analyzing
    latest_ai_analysis = analysis_text
    is_analyzing = False
```

4. **Set analyzing flag** when starting AI analysis:
```python
def start_ai_analysis():
    global is_analyzing
    is_analyzing = True
    # Your AI analysis code...
```

## Example Complete Integration

```python
from flask import Flask, Response, jsonify
from flask_cors import CORS
import cv2
import time
import threading

app = Flask(__name__)
CORS(app, resources={
    r"/api/*": {"origins": "*"},
    r"/video_feed": {"origins": "*"}
})

# Global state variables
current_fps = 0
detection_confidence = 0.5
latest_ai_analysis = "System ready"
is_analyzing = False
ai_system_enabled = True
camera = cv2.VideoCapture(0)

@app.route('/api/status')
def get_status():
    return jsonify({
        'fps': current_fps,
        'confidence': detection_confidence,
        'ai_analysis': latest_ai_analysis,
        'ai_in_progress': is_analyzing,
        'ai_enabled': ai_system_enabled
    })

@app.route('/api/set_confidence/<float:confidence>')
def set_confidence(confidence):
    global detection_confidence
    detection_confidence = max(0.1, min(1.0, confidence))
    return jsonify({'success': True, 'confidence': detection_confidence})

@app.route('/video_feed')
def video_feed():
    return Response(generate_frames(),
                   mimetype='multipart/x-mixed-replace; boundary=frame')

def generate_frames():
    global current_fps
    fps_start_time = time.time()
    frame_count = 0
    
    while True:
        success, frame = camera.read()
        if success:
            frame_count += 1
            
            # Calculate FPS
            if time.time() - fps_start_time >= 1.0:
                current_fps = frame_count
                frame_count = 0
                fps_start_time = time.time()
            
            # Your OpenCV processing here
            processed_frame = your_process_frame(frame)
            
            ret, buffer = cv2.imencode('.jpg', processed_frame)
            frame_bytes = buffer.tobytes()
            yield (b'--frame\r\n'
                   b'Content-Type: image/jpeg\r\n\r\n' + frame_bytes + b'\r\n')

def your_process_frame(frame):
    # Your existing OpenCV processing
    # Object detection, AI analysis, etc.
    return frame

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
```

## Testing the Integration

1. Start your Flask backend on port 5000
2. Start the React frontend: `npm run dev`  
3. Open `http://localhost:5174` in your browser
4. You should see the video feed and status updates

The frontend will automatically connect to your backend and display:
- Live video stream
- Real-time FPS counter
- Detection confidence slider
- AI analysis results
- Alert system for security concerns
