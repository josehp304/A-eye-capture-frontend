import { useCallback, useEffect, useRef, useState } from 'react';
import CONFIG from '../config';
import { securityAPI } from '../utils/api';

interface WebcamStreamerProps {
  autoStart?: boolean;
  className?: string;
}

interface StreamStats {
  sent: number;
  fps: number;
  lastError?: string;
  active: boolean;
}

const initialStats: StreamStats = { sent: 0, fps: 0, active: false };

const WebcamStreamer: React.FC<WebcamStreamerProps> = ({ autoStart = false, className }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animRef = useRef<number | null>(null);
  const uploadingRef = useRef(0);
  const lastFpsTimeRef = useRef<number>(performance.now());
  const frameCountRef = useRef(0);

  const [stats, setStats] = useState<StreamStats>(initialStats);
  const [quality, setQuality] = useState(CONFIG.STREAM.JPEG_QUALITY);
  const [targetFps, setTargetFps] = useState(CONFIG.STREAM.TARGET_FPS);
  const frameIntervalRef = useRef(1000 / targetFps);
  const lastFrameTimeRef = useRef<number>(0);
  const [permissionError, setPermissionError] = useState<string | null>(null);

  const stopStreaming = useCallback(() => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    animRef.current = null;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    setStats(s => ({ ...s, active: false }));
  }, []);

  const captureLoop = useCallback((ts: number) => {
    animRef.current = requestAnimationFrame(captureLoop);
    if (!videoRef.current || !canvasRef.current) return;
    if (ts - lastFrameTimeRef.current < frameIntervalRef.current) return;
    lastFrameTimeRef.current = ts;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // FPS calc
    frameCountRef.current += 1;
    const now = performance.now();
    if (now - lastFpsTimeRef.current >= 1000) {
      const fps = frameCountRef.current;
      frameCountRef.current = 0;
      lastFpsTimeRef.current = now;
      setStats(s => ({ ...s, fps }));
    }

    if (uploadingRef.current >= CONFIG.STREAM.MAX_IN_FLIGHT) return;

    canvas.toBlob(async (blob) => {
      if (!blob) return;
      try {
        uploadingRef.current += 1;
        await securityAPI.uploadFrame(blob);
        setStats(s => ({ ...s, sent: s.sent + 1 }));
      } catch (e: any) {
        setStats(s => ({ ...s, lastError: e?.message || 'upload failed' }));
      } finally {
        uploadingRef.current -= 1;
      }
    }, 'image/jpeg', quality);
  }, [quality]);

  const startStreaming = useCallback(async () => {
    try {
      setPermissionError(null);
      await securityAPI.switchSource('stream').catch(() => {});
      streamRef.current = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: CONFIG.STREAM.WIDTH },
          height: { ideal: CONFIG.STREAM.HEIGHT },
          frameRate: { ideal: targetFps }
        },
        audio: false
      });
      if (!videoRef.current) return;
      videoRef.current.srcObject = streamRef.current;
      await videoRef.current.play();

      // prepare canvas
      if (!canvasRef.current) return;
      canvasRef.current.width = CONFIG.STREAM.WIDTH;
      canvasRef.current.height = CONFIG.STREAM.HEIGHT;

      setStats(s => ({ ...s, active: true }));
      lastFpsTimeRef.current = performance.now();
      frameCountRef.current = 0;
      captureLoop(performance.now());
    } catch (err: any) {
      setPermissionError(err?.message || 'Unable to access webcam');
      stopStreaming();
    }
  }, [captureLoop, stopStreaming, targetFps]);

  useEffect(() => {
    frameIntervalRef.current = 1000 / targetFps;
  }, [targetFps]);

  useEffect(() => {
    if (autoStart) startStreaming();
    return () => stopStreaming();
  }, [autoStart, startStreaming, stopStreaming]);

  return (
    <div className={`webcam-streamer ${className || ''}`}>
      <div className="webcam-header">
        <h3>Local Webcam Uploader</h3>
        <div className={`status-pill ${stats.active ? 'on' : 'off'}`}>{stats.active ? 'Streaming' : 'Stopped'}</div>
      </div>
      {permissionError && <div className="error-banner">{permissionError}</div>}
      <div className="webcam-grid">
        <div className="preview-box">
          <video ref={videoRef} playsInline muted className="webcam-video" />
          {!stats.active && <div className="overlay">Not Streaming</div>}
          <canvas ref={canvasRef} style={{ display: 'none' }} />
        </div>
        <div className="controls-box">
          <div className="field">
            <label>JPEG Quality: {quality.toFixed(2)}</label>
            <input type="range" min={0.1} max={1} step={0.05} value={quality} onChange={e => setQuality(parseFloat(e.target.value))} />
          </div>
          <div className="field">
            <label>Target FPS: {targetFps}</label>
            <input type="range" min={1} max={30} step={1} value={targetFps} onChange={e => setTargetFps(parseInt(e.target.value))} />
          </div>
          <div className="buttons">
            {!stats.active ? (
              <button onClick={startStreaming}>Start</button>
            ) : (
              <button onClick={stopStreaming}>Stop</button>
            )}
          </div>
          <div className="stats">
            <div><strong>Sent Frames:</strong> {stats.sent}</div>
            <div><strong>Upload FPS:</strong> {stats.fps}</div>
            {stats.lastError && <div className="error-text">{stats.lastError}</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebcamStreamer;
