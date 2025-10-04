import React from 'react';
import { Link } from 'react-router-dom';
import { Edit3, Trash2, Calendar, Sparkles } from 'lucide-react';
import { format } from 'date-fns';
import StatusBadge from './StatusBadge';
import { useJobs } from '../context/JobContext';
import '../styles/jobCard.css';

const JobCard = ({ job, onDelete }) => {
  const { theme } = useJobs();

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onDelete(job.id);
  };

  return (
    <div className={`job-card ${theme} ${job.isMock ? 'mock-card' : ''}`}>
      {job.isMock && (
        <div className="mock-indicator">
          <Sparkles size={12} />
          <span>Demo</span>
        </div>
      )}
      
      <div className="job-card-header">
        <h3 className="company-name">{job.company}</h3>
        <StatusBadge status={job.status} />
      </div>
      
      <h4 className="job-title">{job.title}</h4>
      
      <div className="job-card-meta">
        <div className="date-info">
          <Calendar size={14} />
          <span>{format(new Date(job.applicationDate), 'MMM dd, yyyy')}</span>
        </div>
      </div>

      {job.notes && (
        <p className="job-notes-preview">{job.notes}</p>
      )}

      <div className="job-card-actions">
        <Link to={`/job/${job.id}`} className="btn-view">
          View Details
        </Link>
        <div className="action-buttons">
          <Link 
            to={`/edit-job/${job.id}`} 
            className={`btn-edit ${job.isMock ? 'disabled' : ''}`}
          >
            <Edit3 size={16} />
          </Link>
          <button 
            onClick={handleDelete} 
            className={`btn-delete ${job.isMock ? 'disabled' : ''}`}
            disabled={job.isMock}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;