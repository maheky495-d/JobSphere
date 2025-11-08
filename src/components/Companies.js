import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Companies.css';

// Import images (create these in src/components/images)
const googleLogo = 'https://logo.clearbit.com/google.com';
const microsoftLogo = 'https://logo.clearbit.com/microsoft.com';
const amazonLogo = 'https://logo.clearbit.com/amazon.com';

const Companies = () => {
  const navigate = useNavigate();
  const featuredCompanies = [
    {
      id: 1,
      name: "Google",
      logo: googleLogo,
      jobs: 124,
      description: "A global technology company specializing in Internet-related services and products."
    },
    {
      id: 2,
      name: "Microsoft",
      logo: microsoftLogo,
      jobs: 98,
      description: "Leading developer of personal-computer software systems and applications."
    },
    {
      id: 3,
      name: "Amazon",
      logo: amazonLogo,
      jobs: 156,
      description: "Multinational technology company focusing on e-commerce, cloud computing, and AI."
    }
  ];

  return (
    <div>
      {}
      <nav className="companies-navbar">
        <div className="navbar-brand">CareerNest</div>
        <div className="navbar-links">
          <button className="nav-link" onClick={() => navigate('/')}>Home</button>
          <button className="nav-link" onClick={() => navigate('/jobs')}>Jobs</button>
          <button className="nav-link" onClick={() => navigate('/companies')}>Companies</button>
          <button className="nav-link" onClick={() => navigate('/about')}>About</button>
        </div>
        <div className="navbar-user">maheky234@gmail.com</div>
      </nav>

      {}
      <div className="companies-container">
        <section className="companies-hero">
          <h1>Top Companies Hiring Now</h1>
          <p>Discover opportunities at the world's leading organizations</p>
        </section>

        <section className="companies-grid">
          {featuredCompanies.map(company => (
            <div key={company.id} className="company-card">
              <div className="company-logo">
                <img src={company.logo} alt={`${company.name} logo`} />
              </div>
              <div className="company-info">
                <h2>{company.name}</h2>
                <p className="job-count">{company.jobs} open positions</p>
                <p className="company-description">{company.description}</p>
                <button
                  className="view-jobs-btn"
                  onClick={() => navigate(`/jobs?company=${company.name}`)}
                >
                  View Jobs
                </button>
              </div>
            </div>
          ))}
        </section>

        <section className="all-companies-cta">
          <h2>Looking for more companies?</h2>
          <button
            className="browse-btn"
            onClick={() => navigate('/jobs')}
          >
            Browse All Companies
          </button>
        </section>
      </div>
    </div>
  );
};

export default Companies;
