import React, { useState } from 'react';
import { format } from 'date-fns';
import { useJobs } from '../context/JobContext';
import '../styles/jobForm.css';

const JobForm = ({ initialData, onSubmit, onCancel }) => {
  const { theme } = useJobs();
  const [formData, setFormData] = useState(initialData || {
    company: '',
    title: '',
    status: 'applied',
    applicationDate: format(new Date(), 'yyyy-MM-dd'),
    notes: ''
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.company.trim()) newErrors.company = 'Company name is required';
    if (!formData.title.trim()) newErrors.title = 'Job title is required';
    if (!formData.applicationDate) newErrors.applicationDate = 'Application date is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      onSubmit(formData);
    } else {
      setErrors(newErrors);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <form className={`job-form ${theme}`} onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="company">Company Name *</label>
        <input
          type="text"
          id="company"
          value={formData.company}
          onChange={(e) => handleChange('company', e.target.value)}
          className={errors.company ? 'error' : ''}
          placeholder="Enter company name"
        />
        {errors.company && <span className="error-message">{errors.company}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="title">Job Title *</label>
        <input
          type="text"
          id="title"
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          className={errors.title ? 'error' : ''}
          placeholder="Enter job title"
        />
        {errors.title && <span className="error-message">{errors.title}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            value={formData.status}
            onChange={(e) => handleChange('status', e.target.value)}
          >
            <option value="applied">Applied</option>
            <option value="interviewing">Interviewing</option>
            <option value="offer">Offer</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="applicationDate">Application Date *</label>
          <input
            type="date"
            id="applicationDate"
            value={formData.applicationDate}
            onChange={(e) => handleChange('applicationDate', e.target.value)}
            className={errors.applicationDate ? 'error' : ''}
          />
          {errors.applicationDate && <span className="error-message">{errors.applicationDate}</span>}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="notes">Notes</label>
        <textarea
          id="notes"
          rows="4"
          value={formData.notes}
          onChange={(e) => handleChange('notes', e.target.value)}
          placeholder="Add any notes about this application..."
        />
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
        <button type="submit" className="btn-primary">
          {initialData ? 'Update Job' : 'Save Job'}
        </button>
      </div>
    </form>
  );
};

export default JobForm;