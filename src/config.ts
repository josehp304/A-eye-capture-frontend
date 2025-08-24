// Configuration file for the AI Security Camera Frontend

export const CONFIG = {
  // Backend API configuration
  API: {
    BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
    TIMEOUT: 30000,
    UPDATE_INTERVAL: parseInt(import.meta.env.VITE_STATUS_UPDATE_INTERVAL || '2000'), // Status update interval in milliseconds
  },
  
  // Alert system configuration
  ALERTS: {
    // Keywords that trigger security alerts
    TRIGGER_KEYWORDS: [
      'suspicious',
      'threat',
      'concern', 
      'unauthorized',
      'weapon',
      'intruder',
      'danger',
      'emergency'
    ],
    
    // Auto-dismiss alert after this time (milliseconds)
    AUTO_DISMISS_TIME: parseInt(import.meta.env.VITE_ALERT_TIMEOUT || '10000'),
    
    // Enable/disable audio alerts
    AUDIO_ENABLED: true,
    AUDIO_FILE_PATH: '/alert-sound.mp3',
  },
  
  // UI configuration
  UI: {
    // Default detection confidence
    DEFAULT_CONFIDENCE: parseFloat(import.meta.env.VITE_DEFAULT_CONFIDENCE || '0.5'),
    
    // Confidence slider settings
    CONFIDENCE_MIN: 0.1,
    CONFIDENCE_MAX: 1.0,
    CONFIDENCE_STEP: 0.1,
    
    // Video placeholder text
    VIDEO_CONNECTING_TEXT: 'Connecting to camera...',
    VIDEO_ERROR_TEXT: 'Camera feed unavailable',
    
    // Status update messages
    AI_DISABLED_MESSAGE: 'AI analysis is disabled. Check your Groq API configuration.',
    AI_ANALYZING_MESSAGE: 'AI is analyzing the current frame...',
  },
  
  // Performance settings
  PERFORMANCE: {
    // Maximum lines to show in console logs
    MAX_LOG_LINES: 100,
    
    // Retry attempts for failed API calls
    MAX_RETRY_ATTEMPTS: 3,
    
    // Delay between retry attempts (milliseconds)
    RETRY_DELAY: 1000,
  },

  // Debug settings
  DEBUG: {
    ENABLED: import.meta.env.VITE_DEBUG_MODE === 'true',
  },

  // Local webcam streaming settings (frontend -> backend raw frames)
  STREAM: {
    ENABLED: true,
    INPUT_ENDPOINT: '/stream_input', // Backend endpoint expecting JPEG frame in body
    SWITCH_SOURCE_ENDPOINT: '/api/switch_source', // Optional endpoint to notify backend of source change
    TARGET_FPS: 15,
    WIDTH: 640,
    HEIGHT: 480,
    JPEG_QUALITY: 0.7, // 0..1
    MAX_IN_FLIGHT: 1, // Limit concurrent uploads
  }
};

export default CONFIG;
