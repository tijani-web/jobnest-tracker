import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Briefcase, Plus, Settings } from 'lucide-react';
import { useJobs } from '../context/JobContext';
import '../styles/navbar.css';

const Navbar = () => {
  const location = useLocation();
  const { theme } = useJobs();

  return (
    <nav className={`navbar ${theme}`}>
      <div className="navbar-content">
        <Link to="/" className="navbar-brand">
          <Briefcase className="navbar-logo" />
          <span>JobNest</span>
        </Link>
        
        <div className="navbar-links">
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            Dashboard
          </Link>
          <Link 
            to="/add-job" 
            className={`nav-link ${location.pathname === '/add-job' ? 'active' : ''}`}
          >
            <Plus size={16} />
            Add Job
          </Link>
          <Link 
            to="/settings" 
            className={`nav-link ${location.pathname === '/settings' ? 'active' : ''}`}
          >
            <Settings size={16} />
            Settings
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;