import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useJobs } from '../context/JobContext';
import JobForm from '../components/JobForm';
import '../styles/editJob.css';

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getJobById, editJob, theme } = useJobs();

  const job = getJobById(id);

  if (!job) {
    return (
      <div className={`edit-job-page ${theme}`}>
        <div className="not-found">
          <h2>Job not found</h2>
          <button onClick={() => navigate('/')} className="btn-primary">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = (jobData) => {
    editJob(job.id, jobData);
    navigate(`/job/${job.id}`);
  };

  const handleCancel = () => {
    navigate(`/job/${job.id}`);
  };

  return (
    <div className={`edit-job-page ${theme}`}>
      <div className="page-header">
        <button onClick={() => navigate(`/job/${job.id}`)} className="back-button">
          <ArrowLeft size={20} />
        </button>
        <h1>Edit Job</h1>
      </div>

      <div className="form-container">
        <JobForm
          initialData={job}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
};

export default EditJob;