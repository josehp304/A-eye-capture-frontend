import axios from 'axios';
import CONFIG from '../config';

const API_BASE_URL = CONFIG.API.BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: CONFIG.API.TIMEOUT,
});

export const securityAPI = {
  // Get current system status and AI analysis
  getStatus: () => api.get('/api/status'),
  
  // Set detection confidence threshold
  setConfidence: (confidence: number) => api.get(`/api/set_confidence/${confidence}`),
  
  // Get video stream URL
  getVideoStreamUrl: () => `${API_BASE_URL}/video_feed`,

  // Upload a single JPEG frame (Blob) from local webcam
  uploadFrame: (blob: Blob) => fetch(`${API_BASE_URL}${CONFIG.STREAM.INPUT_ENDPOINT}`, {
    method: 'POST',
    headers: { 'Content-Type': 'image/jpeg' },
    body: blob,
  }),

  // Optionally tell backend to switch source (e.g., 'stream' or 'webcam')
  switchSource: (source: string) => fetch(`${API_BASE_URL}${CONFIG.STREAM.SWITCH_SOURCE_ENDPOINT}/${source}`)
};

export default api;
