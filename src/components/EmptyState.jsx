import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Plus, Sparkles } from 'lucide-react';
import { useJobs } from '../context/JobContext';
import '../styles/emptyState.css';

const EmptyState = () => {
  const { theme, jobs } = useJobs();

  // Check if we only have mock data
  const hasOnlyMockData = jobs.length > 0 && jobs.every(job => job.isMock);
  
  if (hasOnlyMockData) {
    return (
      <div className={`empty-state ${theme}`}>
        <div className="empty-state-icon">
          <Sparkles size={48} />
        </div>
        <h3>Welcome to JobNest! 🎉</h3>
        <p>You're viewing sample job applications. Add your own real jobs to start tracking your applications!</p>
        <Link to="/add-job" className="btn-primary">
          <Plus size={16} />
          Add Your First Job
        </Link>
      </div>
    );
  }

  // Original empty state when truly no data
  return (
    <div className={`empty-state ${theme}`}>
      <div className="empty-state-icon">
        <Briefcase size={48} />
      </div>
      <h3>No jobs yet</h3>
      <p>Start tracking your job applications to stay organized</p>
      <Link to="/add-job" className="btn-primary">
        <Plus size={16} />
        Add Your First Job
      </Link>
    </div>
  );
};

export default EmptyState;