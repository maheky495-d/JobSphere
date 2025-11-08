import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import './JobDetail.css';

const JobDetail = () => {
  const { jobId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [hasApplied, setHasApplied] = useState(false);

  useEffect(() => {
    // Get job data from location state or find it from a jobs list
    if (location.state?.jobData) {
      setJob(location.state.jobData);
    } else {
      // Fallback: If page is refreshed, you might need to load jobs from an API or localStorage
      const allJobs = JSON.parse(localStorage.getItem('allJobs')) || [];
      const foundJob = allJobs.find(j =>
        j.title.toLowerCase().replace(/\s+/g, '-') === jobId
      );
      setJob(foundJob);
    }

    // Check if already applied
    const savedApplications = JSON.parse(localStorage.getItem('appliedJobs')) || [];
    setHasApplied(savedApplications.some(app => app.id === jobId));
  }, [jobId, location.state]);

  const handleApply = () => {
    if (!job) return;

    const jobData = {
      id: jobId,
      company: "Google", // You might want to make this dynamic too
      title: job.title,
      location: job.location,
      date: new Date().toISOString(),
      status: "Pending"
    };

    const savedApplications = JSON.parse(localStorage.getItem('appliedJobs')) || [];

    if (savedApplications.some(app => app.id === jobId)) {
      alert('You have already applied to this job');
      return;
    }

    const newApplications = [...savedApplications, jobData];
    localStorage.setItem('appliedJobs', JSON.stringify(newApplications));
    setHasApplied(true);
    alert('Application submitted successfully!');
  };

  if (!job) {
    return <div>Loading job details...</div>;
  }

  return (
    <div>
      <nav className="job-detail-navbar">
        <div className="navbar-brand">CareerNest</div>
        <div className="navbar-links">
          <button className="nav-link" onClick={() => navigate('/')}>Home</button>
          <button className="nav-link" onClick={() => navigate('/applied-jobs')}>
            Applied Jobs
          </button>
        </div>
      </nav>

      <div className="job-detail-container">
        <header className="job-header">
          <h1>{job.title}</h1>
          <h2>Google</h2> {}
          <div className="job-meta">
            <span>{job.location}</span>
            <span>{job.level}</span>
            <span>CTC: ₹10.2 LPA</span> {}
          </div>
        </header>

        <div className="job-content">
          <section className="job-description">
            <h3>Job description</h3>
            <p>{job.description}</p>
          </section>

          <section className="job-responsibilities">
            <h3>Key Responsibilities</h3>
            <ol>
              {job.responsibilities?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ol>
          </section>

          <div className="job-actions">
            <button
              className={`apply-btn ${hasApplied ? 'applied' : ''}`}
              onClick={handleApply}
              disabled={hasApplied}
            >
              {hasApplied ? 'Applied' : 'Apply now'}
            </button>
            <button className="learn-more-btn">Learn more</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
