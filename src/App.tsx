import { useSecurityData } from './hooks/useSecurityData';
// import VideoStream from './components/VideoStream';
import StatusPanel from './components/StatusPanel';
import AIInsights from './components/AIInsights';
import ControlPanel from './components/ControlPanel';
import AlertBell from './components/AlertBell';
import WebcamStreamer from './components/WebcamStreamer';
import './App.css';

function App() {
  const { status, isConnected, error, lastUpdate, setConfidence } = useSecurityData();

  return (
    <div className="app">
      <header className="app-header">
        <h1>🛡️ AI Security Camera System</h1>
        <AlertBell 
          analysis={status.ai_analysis} 
          isEnabled={status.ai_enabled} 
        />
      </header>

      {error && (
        <div className="error-banner">
          ⚠️ {error}
        </div>
      )}

      <main className="main-content">
        <div className="video-section">
          {/* <VideoStream isConnected={isConnected} /> */}
          <StatusPanel status={status} isConnected={isConnected} />
          <WebcamStreamer />
        </div>

        <div className="sidebar">
          <ControlPanel 
            confidence={status.confidence}
            onConfidenceChange={setConfidence}
            isConnected={isConnected}
          />
          
          <AIInsights 
            analysis={status.ai_analysis}
            isAnalyzing={status.ai_in_progress}
            isEnabled={status.ai_enabled}
            lastUpdate={lastUpdate}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
