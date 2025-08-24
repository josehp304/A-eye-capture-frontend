import { useState, useEffect } from 'react';
import { Bell, BellRing } from 'lucide-react';
import CONFIG from '../config';

interface AlertBellProps {
  analysis: string;
  isEnabled: boolean;
}

const AlertBell: React.FC<AlertBellProps> = ({ analysis, isEnabled }) => {
  const [isAlertActive, setIsAlertActive] = useState(false);

  const hasSecurityConcern = analysis && CONFIG.ALERTS.TRIGGER_KEYWORDS.some(
    keyword => analysis.toLowerCase().includes(keyword)
  );

  useEffect(() => {
    if (hasSecurityConcern && isEnabled) {
      setIsAlertActive(true);
      
      // Play audio alert if enabled
      if (CONFIG.ALERTS.AUDIO_ENABLED) {
        const alertSound = new Audio(CONFIG.ALERTS.AUDIO_FILE_PATH);
        alertSound.play().catch(e => console.log('Audio play failed:', e));
      }
      
      // Auto-dismiss alert after configured time
      const timer = setTimeout(() => setIsAlertActive(false), CONFIG.ALERTS.AUTO_DISMISS_TIME);
      return () => clearTimeout(timer);
    }
  }, [analysis, isEnabled, hasSecurityConcern]);

  const dismissAlert = () => {
    setIsAlertActive(false);
  };

  if (!isEnabled) {
    return (
      <div className="alert-bell disabled">
        <Bell className="bell-icon" />
        <span>AI Alerts Disabled</span>
      </div>
    );
  }

  return (
    <div className={`alert-bell ${isAlertActive ? 'active' : ''}`}>
      {isAlertActive ? (
        <div className="alert-active">
          <BellRing className="bell-icon ringing" />
          <span className="alert-text">SECURITY ALERT!</span>
          <button onClick={dismissAlert} className="dismiss-btn">
            Dismiss
          </button>
        </div>
      ) : (
        <div className="alert-normal">
          <Bell className="bell-icon" />
          <span>All Clear</span>
        </div>
      )}
    </div>
  );
};

export default AlertBell;
