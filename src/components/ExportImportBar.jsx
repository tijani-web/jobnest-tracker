import React, { useRef } from 'react';
import { Download, Upload } from 'lucide-react';
import { useJobs } from '../context/JobContext';
import '../styles/exportImportBar.css';

const ExportImportBar = () => {
  const { exportJobs, importJobs, theme } = useJobs();
  const fileInputRef = useRef(null);

  const handleExport = () => {
    exportJobs();
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      importJobs(file);
      e.target.value = ''; // Reset input
    }
  };

  return (
    <div className={`export-import-bar ${theme}`}>
      <button onClick={handleExport} className="btn-export">
        <Download size={16} />
        Export JSON
      </button>
      
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".json"
        style={{ display: 'none' }}
      />
      
      <button onClick={handleImportClick} className="btn-import">
        <Upload size={16} />
        Import JSON
      </button>
    </div>
  );
};

export default ExportImportBar;