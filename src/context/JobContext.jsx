import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { format } from 'date-fns';
import mockJobs from '../data/mockJobs.json';

// Create the context
export const JobContext = createContext();

const jobReducer = (state, action) => {
  switch (action.type) {
    case 'SET_JOBS':
      return { ...state, jobs: action.payload };
    case 'ADD_JOB':
      const newJobs = [...state.jobs, action.payload];
      localStorage.setItem('jobnest_jobs', JSON.stringify(newJobs));
      return { ...state, jobs: newJobs };
    case 'EDIT_JOB':
      const updatedJobs = state.jobs.map(job =>
        job.id === action.payload.id ? action.payload : job
      );
      localStorage.setItem('jobnest_jobs', JSON.stringify(updatedJobs));
      return { ...state, jobs: updatedJobs };
    case 'DELETE_JOB':
      const filteredJobs = state.jobs.filter(job => job.id !== action.payload);
      localStorage.setItem('jobnest_jobs', JSON.stringify(filteredJobs));
      return { ...state, jobs: filteredJobs };
    case 'SET_THEME':
      localStorage.setItem('jobnest_theme', action.payload);
      // ADD THIS LINE - This applies the theme to the body
      document.body.setAttribute('data-theme', action.payload);
      return { ...state, theme: action.payload };
    default:
      return state;
  }
};

const initialState = {
  jobs: [],
  theme: 'light'
};

export const JobProvider = ({ children }) => {
  const [state, dispatch] = useReducer(jobReducer, initialState);

 useEffect(() => {
  // Load jobs from localStorage
  const savedJobs = localStorage.getItem('jobnest_jobs');
  const savedTheme = localStorage.getItem('jobnest_theme') || 'light';
  
  // ADD THIS LINE - Apply theme to body on app start
  document.body.setAttribute('data-theme', savedTheme);
  
  if (savedJobs) {
    // If user has saved jobs, use those
    dispatch({ type: 'SET_JOBS', payload: JSON.parse(savedJobs) });
  } else {
    // If first time user, show mock data
    dispatch({ type: 'SET_JOBS', payload: mockJobs });
    localStorage.setItem('jobnest_jobs', JSON.stringify(mockJobs));
  }
  
  dispatch({ type: 'SET_THEME', payload: savedTheme });
}, []);

  const addJob = (jobData) => {
    const newJob = {
      id: crypto.randomUUID(),
      ...jobData,
      createdAt: new Date().toISOString(),
      isMock: false // User-added jobs are not mock data
    };
    dispatch({ type: 'ADD_JOB', payload: newJob });
  };

  const editJob = (id, jobData) => {
    dispatch({ type: 'EDIT_JOB', payload: { id, ...jobData } });
  };

  const deleteJob = (id) => {
    // Prevent deletion of mock data
    const jobToDelete = state.jobs.find(job => job.id === id);
    if (jobToDelete && jobToDelete.isMock) {
      alert("This is demo data and cannot be deleted. Add your own jobs to manage them!");
      return;
    }
    dispatch({ type: 'DELETE_JOB', payload: id });
  };

  const getJobById = (id) => {
    return state.jobs.find(job => job.id === id);
  };

  const exportJobs = () => {
    const dataStr = JSON.stringify(state.jobs, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `jobnest-backup-${format(new Date(), 'yyyy-MM-dd')}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const importJobs = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedJobs = JSON.parse(e.target.result);
        if (Array.isArray(importedJobs)) {
          dispatch({ type: 'SET_JOBS', payload: importedJobs });
        }
      } catch (error) {
        alert('Invalid JSON file');
      }
    };
    reader.readAsText(file);
  };

  const toggleTheme = () => {
    const newTheme = state.theme === 'light' ? 'dark' : 'light';
    dispatch({ type: 'SET_THEME', payload: newTheme });
  };

  const clearAllJobs = () => {
    // When clearing all, reset to mock data
    dispatch({ type: 'SET_JOBS', payload: mockJobs });
    localStorage.setItem('jobnest_jobs', JSON.stringify(mockJobs));
  };

  const value = {
    jobs: state.jobs,
    theme: state.theme,
    addJob,
    editJob,
    deleteJob,
    getJobById,
    exportJobs,
    importJobs,
    toggleTheme,
    clearAllJobs
  };

  return (
    <JobContext.Provider value={value}>
      {children}
    </JobContext.Provider>
  );
};

// Custom hook to use the job context
export const useJobs = () => {
  const context = useContext(JobContext);
  if (!context) {
    throw new Error('useJobs must be used within a JobProvider');
  }
  return context;
};