import { useState } from 'react';
import { securityAPI } from '../utils/api';
import CONFIG from '../config';

interface VideoStreamProps {
  isConnected: boolean;
}

const VideoStream: React.FC<VideoStreamProps> = ({ isConnected }) => {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const handleImageLoad = () => {
    setImageError(false);
  };

  if (!isConnected || imageError) {
    return (
      <div className="video-placeholder">
        <div className="placeholder-content">
          <div className="camera-icon">📹</div>
          <p>{imageError ? CONFIG.UI.VIDEO_ERROR_TEXT : CONFIG.UI.VIDEO_CONNECTING_TEXT}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="video-container">
      <img
        src={securityAPI.getVideoStreamUrl()}
        alt="Security Camera Feed"
        className="video-stream"
        onError={handleImageError}
        onLoad={handleImageLoad}
      />
      <div className="video-overlay">
        <div className={`connection-indicator ${isConnected ? 'connected' : 'disconnected'}`}>
          {isConnected ? '🟢 LIVE' : '🔴 OFFLINE'}
        </div>
      </div>
    </div>
  );
};

export default VideoStream;
