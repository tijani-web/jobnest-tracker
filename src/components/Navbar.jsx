import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Briefcase, Plus, Settings, Menu, X } from 'lucide-react';
import { useJobs } from '../context/JobContext';
import '../styles/navbar.css';

const Navbar = () => {
  const location = useLocation();
  const { theme } = useJobs();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`navbar ${theme}`}>
      <div className="navbar-content">
        <Link to="/" className="navbar-brand" onClick={closeMobileMenu}>
          <Briefcase className="navbar-logo" />
          <span>JobNest</span>
        </Link>
        
        {/* Desktop Navigation */}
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

        {/* Mobile Menu Button */}
        <button className="mobile-menu-button" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${isMobileMenuOpen ? 'active' : ''}`} onClick={closeMobileMenu}>
        <div className="mobile-menu-content" onClick={(e) => e.stopPropagation()}>
          <div className="mobile-menu-header">
            <h3>Menu</h3>
            <button className="close-menu-button" onClick={closeMobileMenu}>
              <X size={24} />
            </button>
          </div>
          
          <div className="mobile-nav-links">
            <Link 
              to="/" 
              className={`mobile-nav-link ${location.pathname === '/' ? 'active' : ''}`}
              onClick={closeMobileMenu}
            >
              <Briefcase size={20} />
              Dashboard
            </Link>
            <Link 
              to="/add-job" 
              className={`mobile-nav-link ${location.pathname === '/add-job' ? 'active' : ''}`}
              onClick={closeMobileMenu}
            >
              <Plus size={20} />
              Add Job
            </Link>
            <Link 
              to="/settings" 
              className={`mobile-nav-link ${location.pathname === '/settings' ? 'active' : ''}`}
              onClick={closeMobileMenu}
            >
              <Settings size={20} />
              Settings
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;