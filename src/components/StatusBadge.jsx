import React from 'react';
import { useJobs } from '../context/JobContext';
import '../styles/statusBadge.css';

const StatusBadge = ({ status }) => {
  const { theme } = useJobs();
  
  const getStatusConfig = (status) => {
    const config = {
      applied: { label: 'Applied', color: '#3b82f6' },
      interviewing: { label: 'Interviewing', color: '#8b5cf6' },
      offer: { label: 'Offer', color: '#10b981' },
      rejected: { label: 'Rejected', color: '#ef4444' }
    };
    return config[status] || config.applied;
  };

  const { label, color } = getStatusConfig(status);

  return (
    <span 
      className={`status-badge ${theme}`}
      style={{ 
        backgroundColor: `${color}15`,
        color: color,
        border: `1px solid ${color}30`
      }}
    >
      {label}
    </span>
  );
};

export default StatusBadge;