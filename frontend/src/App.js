import React, { useState } from 'react';
import LaunchAgent from './components/LaunchAgent';
import CSVUploadForm from './components/CSVUploadForm';
import './App.css';

function App() {
  const [launched, setLaunched] = useState(false);

  const handleLaunch = () => {
    setLaunched(true);
  };

  if (!launched) {
    return <LaunchAgent onLaunch={handleLaunch} />;
  }

  return (
    <div className="App">
      <div className="container">
        <div className="header">
          <button className="back-button" onClick={() => setLaunched(false)}>
            ← Back
          </button>
          <div className="header-content">
            <h1>Assessment Email Sender</h1>
            <p>Upload a CSV file to send assessment emails to employees</p>
          </div>
        </div>
        <CSVUploadForm />
      </div>
    </div>
  );
}

export default App;
