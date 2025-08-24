import { Brain, AlertTriangle, Clock } from 'lucide-react';
import CONFIG from '../config';

interface AIInsightsProps {
  analysis: string;
  isAnalyzing: boolean;
  isEnabled: boolean;
  lastUpdate: Date | null;
}

const AIInsights: React.FC<AIInsightsProps> = ({ analysis, isAnalyzing, isEnabled, lastUpdate }) => {
  const hasSecurityConcern = analysis && CONFIG.ALERTS.TRIGGER_KEYWORDS.some(
    keyword => analysis.toLowerCase().includes(keyword)
  );

  return (
    <div className="ai-insights">
      <div className="insights-header">
        <Brain className="icon" />
        <h3>AI Security Analysis</h3>
        {hasSecurityConcern && (
          <AlertTriangle className="warning-icon" />
        )}
      </div>
      
      <div className={`insights-content ${hasSecurityConcern ? 'warning' : ''}`}>
        {!isEnabled ? (
          <p className="disabled">{CONFIG.UI.AI_DISABLED_MESSAGE}</p>
        ) : isAnalyzing ? (
          <div className="analyzing">
            <div className="spinner"></div>
            <p>{CONFIG.UI.AI_ANALYZING_MESSAGE}</p>
          </div>
        ) : (
          <div className="analysis-result">
            <p>{analysis}</p>
            {lastUpdate && (
              <div className="timestamp">
                <Clock className="clock-icon" />
                <span>Last analysis: {lastUpdate.toLocaleTimeString()}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AIInsights;
