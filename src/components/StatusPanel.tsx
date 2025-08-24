import { Activity, Eye, Cpu } from 'lucide-react';

interface SecurityStatus {
  fps: number;
  confidence: number;
  ai_analysis: string;
  ai_in_progress: boolean;
  ai_enabled: boolean;
}

interface StatusPanelProps {
  status: SecurityStatus;
  isConnected: boolean;
}

const StatusPanel: React.FC<StatusPanelProps> = ({ status, isConnected }) => {
  return (
    <div className="status-panel">
      <div className="status-item">
        <Activity className="icon" />
        <div className="status-info">
          <label>Frame Rate</label>
          <span className="value">{status.fps || '--'} FPS</span>
        </div>
      </div>
      
      <div className="status-item">
        <Eye className="icon" />
        <div className="status-info">
          <label>Detection Confidence</label>
          <span className="value">{(status.confidence * 100).toFixed(0)}%</span>
        </div>
      </div>
      
      <div className="status-item">
        <Cpu className="icon" />
        <div className="status-info">
          <label>System Status</label>
          <span className={`value ${isConnected ? 'connected' : 'disconnected'}`}>
            {isConnected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default StatusPanel;
