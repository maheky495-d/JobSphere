import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AppliedJobs.css';

const AppliedJobs = () => {
  const navigate = useNavigate();
  const [appliedJobs, setAppliedJobs] = useState([]);

  useEffect(() => {
    // Load applied jobs from localStorage
    const savedJobs = JSON.parse(localStorage.getItem('appliedJobs')) || [];
    setAppliedJobs(savedJobs);
  }, []);

  const handleRemoveJob = (jobId) => {
    const updatedJobs = appliedJobs.filter(job => job.id !== jobId);
    localStorage.setItem('appliedJobs', JSON.stringify(updatedJobs));
    setAppliedJobs(updatedJobs);
  };

  return (
    <div className="applied-jobs-container">
      {}
      <nav className="applied-jobs-navbar">
        <div className="navbar-brand">Insiderjobs</div>
        <div className="navbar-links">
          <button className="nav-link" onClick={() => navigate('/')}>Home</button>
          <button className="nav-link" onClick={() => navigate('/jobs')}>Jobs</button>
          <button className="nav-link" onClick={() => navigate('/applied-jobs')}>Applied Jobs</button>
        </div>
        <div className="navbar-user">Hi, Great Stock</div>
      </nav>

      <div className="applied-jobs-content">
        <h1>Your Job Applications</h1>

        <section className="resume-section">
          <h2>Your Resume</h2>
          <button className="edit-resume-btn">Edit</button>
        </section>

        <section className="jobs-applied">
          <h2>Jobs Applied</h2>
          <div className="table-container">
            <table className="jobs-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Job Title</th>
                  <th>Location</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {appliedJobs.length > 0 ? (
                  appliedJobs.map((job) => (
                    <tr key={job.id}>
                      <td>{job.company}</td>
                      <td>{job.title}</td>
                      <td>{job.location}</td>
                      <td>{new Date(job.date).toLocaleDateString()}</td>
                      <td>
                        <span className={`status-badge ${job.status.toLowerCase()}`}>
                          {job.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="remove-btn"
                          onClick={() => handleRemoveJob(job.id)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="no-jobs">
                      You haven't applied to any jobs yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AppliedJobs;
