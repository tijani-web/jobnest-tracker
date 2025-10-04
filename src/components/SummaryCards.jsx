import React from 'react';
import { useJobs } from '../context/JobContext';
import '../styles/summaryCards.css'

const SummaryCards = () => {
  const { jobs, theme } = useJobs();

  const stats = {
    total: jobs.length,
    interviewing: jobs.filter(job => job.status === 'interviewing').length,
    offer: jobs.filter(job => job.status === 'offer').length,
    rejected: jobs.filter(job => job.status === 'rejected').length
  };

  const cards = [
    { label: 'Total Jobs', value: stats.total, color: '#3b82f6' },
    { label: 'Interviewing', value: stats.interviewing, color: '#8b5cf6' },
    { label: 'Offers', value: stats.offer, color: '#10b981' },
    { label: 'Rejected', value: stats.rejected, color: '#ef4444' }
  ];

  return (
    <div className={`summary-cards ${theme}`}>
      {cards.map((card, index) => (
        <div 
          key={index} 
          className="summary-card"
          style={{ 
            borderLeft: `4px solid ${card.color}`,
            backgroundColor: `${card.color}08`
          }}
        >
          <div className="card-value" style={{ color: card.color }}>
            {card.value}
          </div>
          <div className="card-label">{card.label}</div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;