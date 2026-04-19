import React, { useState } from 'react';
import axios from 'axios';
import { useDropzone } from 'react-dropzone';
import './App.css';

const BACKEND_URL = 'https://race-condition-detection-tool.onrender.com';

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fileName, setFileName] = useState(null);

  const onDrop = async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;
    setFileName(file.name);
    setLoading(true);
    setError(null);
    setResult(null);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const response = await axios.post(`${BACKEND_URL}/analyze`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(response.data);
    } catch (err) {
      setError('Failed to analyze file. Make sure backend is running.');
    }
    setLoading(false);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'text/x-java-source': ['.java'] }
  });

  const downloadReport = () => {
    if (!result) return;
    let report = "RACE CONDITION DETECTION REPORT\n";
    report += "================================\n\n";
    report += `File: ${fileName}\n`;
    report += `Total Race Conditions: ${result.total_issues}\n`;
    report += `Shared Variables: ${result.shared_variables.map(v => v.name).join(', ')}\n`;
    report += `Unsynchronized Methods: ${result.thread_methods.map(m => m.name).join(', ')}\n\n`;
    report += "DETECTED RACE CONDITIONS:\n";
    report += "--------------------------\n";
    result.race_conditions.forEach((rc, i) => {
      report += `${i + 1}. ${rc.description}\n`;
    });
    report += "\nSYNCHRONIZATION SUGGESTIONS:\n";
    report += "--------------------------\n";
    report += result.suggestions;
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `race-condition-report-${fileName}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">
      <div className="header">
        <h1>🔍 Race Condition Detector</h1>
        <p>Upload your Java file to detect race conditions</p>
      </div>

      <div className="container">
        <div {...getRootProps()} className={`dropzone ${isDragActive ? 'active' : ''}`}>
          <input {...getInputProps()} />
          {isDragActive ? (
            <p>Drop your Java file here...</p>
          ) : (
            <div>
              <p>📂 Drag & drop a Java file here</p>
              <p>or click to select file</p>
              {fileName && <p className="filename">Selected: {fileName}</p>}
            </div>
          )}
        </div>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Analyzing your code...</p>
          </div>
        )}

        {error && <div className="error">{error}</div>}

        {result && (
          <div className="results">
            <div className="summary">
              <div className="summary-header">
                <h2>Analysis Results</h2>
                <button className="download-btn" onClick={downloadReport}>
                  📄 Download Report
                </button>
              </div>
              <div className="stats">
                <div className="stat-card red">
                  <h3>{result.total_issues}</h3>
                  <p>Race Conditions</p>
                </div>
                <div className="stat-card blue">
                  <h3>{result.shared_variables.length}</h3>
                  <p>Shared Variables</p>
                </div>
                <div className="stat-card yellow">
                  <h3>{result.thread_methods.length}</h3>
                  <p>Unsynchronized Methods</p>
                </div>
              </div>
            </div>

            {result.race_conditions.length > 0 && (
              <div className="section">
                <h2>⚠️ Detected Race Conditions</h2>
                {result.race_conditions.map((rc, index) => (
                  <div key={index} className="issue-card">
                    <div className="issue-header">
                      <span className="badge red">HIGH RISK</span>
                      <span className="line-badge">Variable Line: {rc.variable_line} | Method Line: {rc.method_line}</span>
                    </div>
                    <p>{rc.description}</p>
                  </div>
                ))}
              </div>
            )}

            {result.shared_variables.length > 0 && (
              <div className="section">
                <h2>📦 Shared Variables</h2>
                <div className="tags">
                  {result.shared_variables.map((v, i) => (
                    <span key={i} className="tag">
                      {v.name} <span className="tag-line">line {v.line}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {result.thread_methods.length > 0 && (
              <div className="section">
                <h2>⚙️ Unsynchronized Methods</h2>
                <div className="tags">
                  {result.thread_methods.map((m, i) => (
                    <span key={i} className="tag yellow">
                      {m.name} <span className="tag-line">line {m.line}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="section">
              <h2>💡 Suggestions</h2>
              <div className="suggestions">
                <pre>{result.suggestions}</pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;