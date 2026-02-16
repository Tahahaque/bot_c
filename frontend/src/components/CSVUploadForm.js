import React, { useState } from 'react';
import './CSVUploadForm.css';

function CSVUploadForm() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile && selectedFile.type === 'text/csv') {
      setFile(selectedFile);
      setError(null);
    } else {
      setError('Please select a valid CSV file');
      setFile(null);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!file) {
      setError('Please select a file');
      return;
    }

    setLoading(true);
    setError(null);
    setResponse(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload/send-emails', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        setResponse(data);
        setFile(null);
        event.target.reset();
      } else {
        setError(data.error || 'Failed to send emails');
      }
    } catch (err) {
      setError(err.message || 'An error occurred while sending emails');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="upload-form">
        <div className="file-input-wrapper">
          <label htmlFor="file-input" className="file-label">
            <div className="file-icon">📄</div>
            <span className="file-text">
              {file ? file.name : 'Click to select CSV file'}
            </span>
            <span className="file-hint">or drag and drop</span>
          </label>
          <input
            id="file-input"
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            className="file-input"
          />
        </div>

        {file && (
          <div className="file-info">
            <p className="file-selected">✓ {file.name} selected</p>
          </div>
        )}

        {error && <div className="error-message">{error}</div>}

        {response && (
          <div className="success-message">
            <h3>✓ Emails Sent Successfully!</h3>
            <div className="response-details">
              <p>
                <strong>Total Employees:</strong> {response.total}
              </p>
              <p>
                <strong>Successful:</strong>{' '}
                <span className="success-count">{response.successCount}</span>
              </p>
              {response.failureCount > 0 && (
                <p>
                  <strong>Failed:</strong>{' '}
                  <span className="failure-count">{response.failureCount}</span>
                </p>
              )}
            </div>
            {response.failureCount > 0 && (
              <div className="failure-details">
                <h4>Failed Emails:</h4>
                <ul>
                  {response.details
                    .filter((detail) => !detail.success)
                    .map((detail, index) => (
                      <li key={index}>
                        {detail.email}: {detail.error}
                      </li>
                    ))}
                </ul>
              </div>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={!file || loading}
          className="submit-button"
        >
          {loading ? 'Sending Emails...' : 'Send Assessment Emails'}
        </button>
      </form>

      <div className="csv-template">
        <h3>CSV Format Required</h3>
        <p>Your CSV file must have the following columns:</p>
        <div className="csv-example">
          <code>name,email</code>
          <code>John Doe,john@example.com</code>
          <code>Jane Smith,jane@example.com</code>
        </div>
      </div>
    </div>
  );
}

export default CSVUploadForm;
