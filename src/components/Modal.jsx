import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { useJobs } from '../context/JobContext';
import '../styles/modal.css';

const Modal = ({ isOpen, onClose, onConfirm, title, message }) => {
  const { theme } = useJobs();

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={`modal-content ${theme}`} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <AlertTriangle className="modal-icon" />
          <h3>{title}</h3>
        </div>
        
        <div className="modal-body">
          <p>{message}</p>
        </div>

        <div className="modal-actions">
          <button onClick={onClose} className="btn-secondary">
            Cancel
          </button>
          <button onClick={onConfirm} className="btn-danger">
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;