import React, { useState } from 'react';
import './LaunchAgent.css';

function LaunchAgent({ onLaunch }) {
  const [isLoading, setIsLoading] = useState(false);

  const handleLaunch = () => {
    setIsLoading(true);
    setTimeout(() => {
      onLaunch();
    }, 1000);
  };

  return (
    <div className="launch-agent-container">
      <div className="launch-agent-card">
        <div className="agent-icon">🤖</div>
        <h1>Neo Agent</h1>
        <p className="agent-title">Learning Assessment Coordinator</p>
        
        <div className="agent-description">
          <p>Welcome! I'm Neo, your intelligent assessment coordinator.</p>
          <p>I'll help you send learning assessment invitations to your employees and manage their booking slots.</p>
        </div>

        <div className="agent-features">
          <div className="feature">
            <span className="feature-icon">📧</span>
            <span>Send bulk assessment emails</span>
          </div>
          <div className="feature">
            <span className="feature-icon">📅</span>
            <span>Manage Calendly bookings</span>
          </div>
          <div className="feature">
            <span className="feature-icon">👥</span>
            <span>Track employee responses</span>
          </div>
        </div>

        <button
          className="launch-button"
          onClick={handleLaunch}
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <span className="spinner"></span>
              Launching...
            </>
          ) : (
            'Launch Neo Agent'
          )}
        </button>

        <p className="version">Neo Agent v1.0</p>
      </div>

      <div className="background-gradient"></div>
    </div>
  );
}

export default LaunchAgent;
