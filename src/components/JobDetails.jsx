import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Edit3, Trash2, Calendar, Building, Briefcase } from 'lucide-react';
import { format } from 'date-fns';
import { useJobs } from '../context/JobContext';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import '../styles/jobDetails.css';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getJobById, deleteJob, theme } = useJobs();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const job = getJobById(id);

  if (!job) {
    return (
      <div className={`job-details ${theme}`}>
        <div className="not-found">
          <h2>Job not found</h2>
          <p>The job application you're looking for doesn't exist.</p>
          <button onClick={() => navigate('/')} className="btn-primary">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    deleteJob(job.id);
    navigate('/');
  };

  return (
    <div className={`job-details ${theme}`}>
      <div className="details-header">
        <button onClick={() => navigate('/')} className="back-button">
          <ArrowLeft size={20} />
          Back
        </button>
        
        <div className="header-actions">
          <Link to={`/edit-job/${job.id}`} className="btn-edit">
            <Edit3 size={16} />
            Edit
          </Link>
          <button 
            onClick={() => setShowDeleteModal(true)} 
            className="btn-delete"
          >
            <Trash2 size={16} />
            Delete
          </button>
        </div>
      </div>

      <div className="details-content">
        <div className="job-main-info">
          <div className="company-section">
            <Building className="icon" />
            <div>
              <h2>{job.company}</h2>
              <h1>{job.title}</h1>
            </div>
          </div>

          <StatusBadge status={job.status} />
        </div>

        <div className="job-meta-grid">
          <div className="meta-item">
            <Calendar className="icon" />
            <div>
              <label>Application Date</label>
              <span>{format(new Date(job.applicationDate), 'MMMM dd, yyyy')}</span>
            </div>
          </div>

          <div className="meta-item">
            <Briefcase className="icon" />
            <div>
              <label>Status</label>
              <StatusBadge status={job.status} />
            </div>
          </div>
        </div>

        {job.notes && (
          <div className="notes-section">
            <h3>Notes</h3>
            <div className="notes-content">
              {job.notes}
            </div>
          </div>
        )}
      </div>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title="Delete Job Application"
        message="Are you sure you want to delete this job application? This action cannot be undone."
      />
    </div>
  );
};

export default JobDetails;