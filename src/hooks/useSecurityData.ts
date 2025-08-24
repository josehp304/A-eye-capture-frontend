import { useState, useEffect, useCallback } from 'react';
import { securityAPI } from '../utils/api';
import CONFIG from '../config';

interface SecurityStatus {
  fps: number;
  confidence: number;
  ai_analysis: string;
  ai_in_progress: boolean;
  ai_enabled: boolean;
}

export const useSecurityData = () => {
  const [status, setStatus] = useState<SecurityStatus>({
    fps: 0,
    confidence: CONFIG.UI.DEFAULT_CONFIDENCE,
    ai_analysis: 'No analysis yet',
    ai_in_progress: false,
    ai_enabled: false,
  });
  
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  const fetchStatus = useCallback(async () => {
    try {
      const response = await securityAPI.getStatus();
      setStatus(response.data);
      setIsConnected(true);
      setError(null);
      setLastUpdate(new Date());
    } catch (err) {
      setIsConnected(false);
      setError('Failed to connect to security camera');
      console.error('API Error:', err);
    }
  }, []);

  const setConfidence = useCallback(async (confidence: number) => {
    try {
      await securityAPI.setConfidence(confidence);
      // Status will be updated on next fetch cycle
    } catch (err) {
      setError('Failed to update confidence');
      console.error('Set confidence error:', err);
    }
  }, []);

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, CONFIG.API.UPDATE_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchStatus]);

  return {
    status,
    isConnected,
    error,
    lastUpdate,
    setConfidence,
    refetch: fetchStatus,
  };
};
