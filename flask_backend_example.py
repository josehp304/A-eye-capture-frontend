# Flask Backend Integration Example for AI Security Camera
# This is a reference for integrating with your OpenCV backend

from flask import Flask, jsonify, Response
from flask_cors import CORS
import cv2
import threading
import time
from datetime import datetime

app = Flask(__name__)

# Enable CORS for the React frontend
CORS(app, resources={
    r"/api/*": {"origins": "*"},
    r"/video_feed": {"origins": "*"}
})

# Global variables to store system state
system_state = {
    "fps": 0,
    "confidence": 0.5,
    "ai_analysis": "System starting up...",
    "ai_in_progress": False,
    "ai_enabled": True,
    "last_analysis_time": datetime.now()
}

class VideoCamera:
    def __init__(self):
        self.camera = cv2.VideoCapture(0)  # Use your camera source
        self.fps_counter = 0
        self.fps_start_time = time.time()
    
    def __del__(self):
        self.camera.release()
    
    def get_frame(self):
        success, image = self.camera.read()
        if not success:
            return None
        
        # Update FPS counter
        self.fps_counter += 1
        current_time = time.time()
        if current_time - self.fps_start_time >= 1.0:
            system_state["fps"] = self.fps_counter
            self.fps_counter = 0
            self.fps_start_time = current_time
        
        # Encode frame as JPEG
        ret, jpeg = cv2.imencode('.jpg', image)
        return jpeg.tobytes()
    
    def generate_frames(self):
        while True:
            frame = self.get_frame()
            if frame is not None:
                yield (b'--frame\r\n'
                       b'Content-Type: image/jpeg\r\n\r\n' + frame + b'\r\n\r\n')
            time.sleep(0.1)  # Control frame rate

# Initialize camera
camera = VideoCamera()

@app.route('/api/status')
def get_status():
    """Return current system status and AI analysis"""
    return jsonify(system_state)

@app.route('/api/set_confidence/<float:confidence>')
def set_confidence(confidence):
    """Set detection confidence threshold"""
    if 0.1 <= confidence <= 1.0:
        system_state["confidence"] = confidence
        return jsonify({"success": True, "confidence": confidence})
    else:
        return jsonify({"success": False, "error": "Confidence must be between 0.1 and 1.0"}), 400

@app.route('/video_feed')
def video_feed():
    """Video streaming route"""
    return Response(camera.generate_frames(),
                    mimetype='multipart/x-mixed-replace; boundary=frame')

def simulate_ai_analysis():
    """Simulate AI analysis in background thread"""
    analysis_messages = [
        "Scene appears normal. No threats detected.",
        "Multiple people detected. Monitoring activity.",
        "Vehicle detected in restricted area. Investigating...",
        "SUSPICIOUS: Unidentified person detected after hours!",
        "All clear. Normal daytime activity.",
        "Motion detected in secured zone. Analyzing...",
    ]
    
    import random
    while True:
        if system_state["ai_enabled"]:
            system_state["ai_in_progress"] = True
            time.sleep(2)  # Simulate analysis time
            
            system_state["ai_analysis"] = random.choice(analysis_messages)
            system_state["ai_in_progress"] = False
            system_state["last_analysis_time"] = datetime.now()
        
        time.sleep(5)  # Analyze every 5 seconds

# Start AI analysis in background
ai_thread = threading.Thread(target=simulate_ai_analysis, daemon=True)
ai_thread.start()

if __name__ == '__main__':
    print("Starting AI Security Camera Backend...")
    print("Frontend should connect to: http://localhost:5000")
    print("Video feed available at: http://localhost:5000/video_feed")
    print("Status API available at: http://localhost:5000/api/status")
    
    app.run(host='0.0.0.0', port=5000, debug=True, threaded=True)
