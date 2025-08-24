import { Settings } from 'lucide-react';
import CONFIG from '../config';

interface ControlPanelProps {
  confidence: number;
  onConfidenceChange: (confidence: number) => void;
  isConnected: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ confidence, onConfidenceChange, isConnected }) => {
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newConfidence = parseFloat(e.target.value);
    onConfidenceChange(newConfidence);
  };

  return (
    <div className="control-panel">
      <div className="control-header">
        <Settings className="icon" />
        <h3>Detection Controls</h3>
      </div>
      
      <div className="control-group">
        <label htmlFor="confidence-slider">
          Detection Confidence: {(confidence * 100).toFixed(0)}%
        </label>
        <input
          id="confidence-slider"
          type="range"
          min={CONFIG.UI.CONFIDENCE_MIN}
          max={CONFIG.UI.CONFIDENCE_MAX}
          step={CONFIG.UI.CONFIDENCE_STEP}
          value={confidence}
          onChange={handleSliderChange}
          disabled={!isConnected}
          className="confidence-slider"
        />
        <div className="slider-labels">
          <span>Low ({(CONFIG.UI.CONFIDENCE_MIN * 100).toFixed(0)}%)</span>
          <span>High ({(CONFIG.UI.CONFIDENCE_MAX * 100).toFixed(0)}%)</span>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;
