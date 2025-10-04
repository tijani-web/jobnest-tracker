import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { JobProvider } from './context/JobContext';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import AddJob from './components/AddJob';
import JobDetails from './components/JobDetails';
import EditJob from './components/EditJob';
import Settings from './components/Settings';
import './styles/global.css'

function App() {
  return (
    <JobProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/add-job" element={<AddJob />} />
              <Route path="/job/:id" element={<JobDetails />} />
              <Route path="/edit-job/:id" element={<EditJob />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
      </Router>
    </JobProvider>
  );
}

export default App;