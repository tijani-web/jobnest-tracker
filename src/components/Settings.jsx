import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Moon, Sun, Trash2, Download } from 'lucide-react';
import { useJobs } from '../context/JobContext';
import Modal from '../components/Modal';
import '../styles/settings.css';

const Settings = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme, clearAllJobs, exportJobs, jobs } = useJobs();
  const [showClearModal, setShowClearModal] = useState(false);

  const handleClearAll = () => {
    clearAllJobs();
    setShowClearModal(false);
  };

  return (
    <div className={`settings-page ${theme}`}>
      <div className="page-header">
        <button onClick={() => navigate('/')} className="back-button">
          <ArrowLeft size={20} />
        </button>
        <h1>Settings</h1>
      </div>

      <div className="settings-content">
        <div className="setting-section">
          <h3>Appearance</h3>
          <div className="setting-item">
            <div className="setting-info">
              <h4>Theme</h4>
              <p>Choose between light and dark mode</p>
            </div>
            <button onClick={toggleTheme} className="theme-toggle">
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </button>
          </div>
        </div>

        <div className="setting-section">
          <h3>Data Management</h3>
          
          <div className="setting-item">
            <div className="setting-info">
              <h4>Export Data</h4>
              <p>Download all your job applications as JSON</p>
            </div>
            <button onClick={exportJobs} className="btn-export">
              <Download size={16} />
              Export JSON
            </button>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h4>Clear All Data</h4>
              <p>Permanently delete all job applications</p>
            </div>
            <button 
              onClick={() => setShowClearModal(true)} 
              className="btn-danger"
              disabled={jobs.length === 0}
            >
              <Trash2 size={16} />
              Clear All
            </button>
          </div>
        </div>

        <div className="setting-section">
          <h3>About</h3>
          <div className="setting-item">
            <div className="setting-info">
              <h4>JobNest</h4>
              <p>Version 1.0.0</p>
              <p className="app-description">
                A simple and elegant job application tracker to help you stay organized during your job search.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={showClearModal}
        onClose={() => setShowClearModal(false)}
        onConfirm={handleClearAll}
        title="Clear All Data"
        message="Are you sure you want to delete ALL job applications? This action cannot be undone and all your data will be permanently lost."
      />
    </div>
  );
};

export default Settings;