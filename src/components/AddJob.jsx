import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useJobs } from '../context/JobContext';
import JobForm from '../components/JobForm';
import '../styles/addJob.css';

const AddJob = () => {
  const navigate = useNavigate();
  const { addJob, theme } = useJobs();

  const handleSubmit = (jobData) => {
    addJob(jobData);
    navigate('/');
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div className={`add-job-page ${theme}`}>
      <div className="page-header">
        <button onClick={() => navigate('/')} className="back-button">
          <ArrowLeft size={20} />
        </button>
        <h1>Add New Job</h1>
      </div>

      <div className="form-container">
        <JobForm
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
};

export default AddJob;