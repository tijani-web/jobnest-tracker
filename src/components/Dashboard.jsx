import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { useJobs } from '../context/JobContext';
import JobCard from './JobCard';
import EmptyState from './EmptyState';
import ExportImportBar from './ExportImportBar';
import Modal from './Modal';
import SummaryCards from './SummaryCards';
import '../styles/dashboard.css';

const Dashboard = () => {
  const { jobs, deleteJob, theme } = useJobs();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [jobToDelete, setJobToDelete] = useState(null);

  const filteredAndSortedJobs = useMemo(() => {
    let filtered = jobs.filter(job => {
      const matchesSearch = job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || job.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    return filtered.sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.applicationDate) - new Date(a.applicationDate);
      } else {
        return new Date(a.applicationDate) - new Date(b.applicationDate);
      }
    });
  }, [jobs, searchTerm, statusFilter, sortBy]);

  const handleDeleteJob = (jobId) => {
    setJobToDelete(jobId);
  };

  const confirmDelete = () => {
    if (jobToDelete) {
      deleteJob(jobToDelete);
      setJobToDelete(null);
    }
  };

  if (jobs.length === 0) {
    return (
      <div className={`dashboard ${theme}`}>
        <EmptyState />
      </div>
    );
  }

  return (
    <div className={`dashboard ${theme}`}>
      <div className="dashboard-header">
        <h1>Job Applications</h1>
        <ExportImportBar />
      </div>

      <SummaryCards />

      <div className="dashboard-controls">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search jobs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filters">
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="applied">Applied</option>
            <option value="interviewing">Interviewing</option>
            <option value="offer">Offer</option>
            <option value="rejected">Rejected</option>
          </select>

          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      <div className="jobs-grid">
        {filteredAndSortedJobs.map(job => (
          <JobCard 
            key={job.id} 
            job={job} 
            onDelete={handleDeleteJob}
          />
        ))}
      </div>

      <Modal
        isOpen={!!jobToDelete}
        onClose={() => setJobToDelete(null)}
        onConfirm={confirmDelete}
        title="Delete Job Application"
        message="Are you sure you want to delete this job application? This action cannot be undone."
      />
    </div>
  );
};

export default Dashboard;