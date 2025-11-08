import React, { useState, useEffect } from 'react';
import { auth } from './firebase';
import { Link } from 'react-router-dom';
import Login from './components/Login';

import './Home.css';
import { FaLaptopCode, FaChartLine, FaPaintBrush, FaNetworkWired, FaUserTie, FaBullhorn, FaShieldAlt } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
{}
<section className="featured-categories">
  <div className="container">
    <div className="section-header">
      <h2 className="section-title">Explore by Category</h2>
      <p className="section-subtitle">Find the job that matches your skills and interests</p>
    </div>

    <div className="categories-grid">
      <div className="category-card">
        <div className="category-icon">
          <FaLaptopCode />
        </div>
        <h3>Programming</h3>
        <p>2,345 jobs available</p>
      </div>

      <div className="category-card">
        <div className="category-icon">
          <FaChartLine />
        </div>
        <h3>Data Science</h3>
        <p>1,245 jobs available</p>
      </div>

      <div className="category-card">
        <div className="category-icon">
          <FaPaintBrush />
        </div>
        <h3>Designing</h3>
        <p>876 jobs available</p>
      </div>

      <div className="category-card">
        <div className="category-icon">
          <FaNetworkWired />
        </div>
        <h3>Networking</h3>
        <p>543 jobs available</p>
      </div>

      <div className="category-card">
        <div className="category-icon">
          <FaUserTie />
        </div>
        <h3>Management</h3>
        <p>1,098 jobs available</p>
      </div>

      <div className="category-card">
        <div className="category-icon">
          <FaBullhorn />
        </div>
        <h3>Marketing</h3>
        <p>765 jobs available</p>
      </div>

      <div className="category-card">
        <div className="category-icon">
          <FaShieldAlt />
        </div>
        <h3>Cybersecurity</h3>
        <p>432 jobs available</p>
      </div>

      <div className="category-card">
        <div className="category-icon">
          <FiArrowRight />
        </div>
        <h3>View All</h3>
        <p>10,000+ jobs available</p>
      </div>
    </div>
  </div>
</section>

{}
<section className="stats">
  <div className="container">
    <h2 className="section-title">Why Choose careerNest?</h2>
    <p className="section-subtitle">We connect top talent with leading companies worldwide</p>

    <div className="stats-grid">
      <div className="stat-item">
        <h3>10,000+</h3>
        <p>Job Listings</p>
      </div>
      <div className="stat-item">
        <h3>2,500+</h3>
        <p>Companies</p>
      </div>
      <div className="stat-item">
        <h3>95%</h3>
        <p>Success Rate</p>
      </div>
      <div className="stat-item">
        <h3>1M+</h3>
        <p>Monthly Visitors</p>
      </div>
    </div>
  </div>
</section>

{}
<section className="testimonials">
  <div className="container">
    <div className="section-header">
      <h2 className="section-title">Success Stories</h2>
      <p className="section-subtitle">What our candidates say about us</p>
    </div>

    <div className="testimonials-slider">
      <div className="testimonial-card">
        <p className="testimonial-content">
          "I found my dream job through careerNest within two weeks of searching. The platform is incredibly user-friendly and the job recommendations were spot on!"
        </p>
        <div className="testimonial-author">
          <img
            src="https://randomuser.me/api/portraits/women/32.jpg"
            alt="Sarah Johnson"
            className="author-avatar"
          />
          <div className="author-info">
            <h4>Sarah Johnson</h4>
            <p>Senior UX Designer at Adobe</p>
          </div>
        </div>
      </div>

      <div className="testimonial-card">
        <p className="testimonial-content">
          "As a recruiter, careerNest has helped us find top talent quickly and efficiently. The quality of candidates is consistently high."
        </p>
        <div className="testimonial-author">
          <img
            src="https://randomuser.me/api/portraits/men/45.jpg"
            alt="Michael Chen"
            className="author-avatar"
          />
          <div className="author-info">
            <h4>Michael Chen</h4>
            <p>HR Director at Microsoft</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [user, setUser] = useState(null);
  const [authMessage, setAuthMessage] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 5;
  const [selectedLocations, setSelectedLocations] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const locations = ['Bangalore', 'Washington', 'Hyderabad', 'Mumbai', 'California'];
  const categories = ['Programming', 'Data Science', 'Designing', 'Networking', 'Management', 'Marketing', 'Cybersecurity'];

  const jobs = [
    {
      title: "Graphic Designer",
      location: "Chennai",
      category: "Designing",
      level: "Intermediate Level",
      description: "Join our creative team as a Graphic Designer and bring innovative ideas to life through stunning visual designs.",
      responsibilities: ["Design marketing materials", "Create social media content"]
    },
    {
      title: "Cloud Engineer",
      location: "Bangalore",
      category: "Programming",
      level: "Intermediate Level",
      description: "Build and maintain scalable cloud infrastructure using modern technologies and best practices.",
      responsibilities: ["Design cloud architecture", "Implement DevOps practices"]
    },
    {
      title: "Network Security Engineer",
      location: "Chennai",
      category: "Cybersecurity",
      level: "Intermediate Level",
      description: "Protect our network infrastructure from cyber threats and ensure robust security protocols.",
      responsibilities: ["Monitor network security", "Implement security measures"]
    },
    {
      title: "Software Tester",
      location: "California",
      category: "Programming",
      level: "Intermediate Level",
      description: "Ensure software quality through comprehensive testing strategies and automation frameworks.",
      responsibilities: ["Develop test cases", "Perform automated testing"]
    },
    {
      title: "Data Analyst",
      location: "Washington",
      category: "Data Science",
      level: "Intermediate Level",
      description: "Transform raw data into actionable insights that drive business decisions and growth.",
      responsibilities: ["Analyze data trends", "Create visualizations"]
    },
    {
      title: "Content Marketing Manager",
      location: "Bangalore",
      category: "Marketing",
      level: "Senior Level",
      description: "Lead our content strategy and create compelling narratives that engage our target audience.",
      responsibilities: ["Develop content strategy", "Manage content calendar"]
    },
    {
      title: "Human Resources Specialist",
      location: "California",
      category: "Management",
      level: "Intermediate Level",
      description: "Support our growing team through strategic HR initiatives and employee development programs.",
      responsibilities: ["Recruit talent", "Manage employee relations"]
    },
    {
      title: "Sales Manager",
      location: "Mumbai",
      category: "Marketing",
      level: "Senior Level",
      description: "Drive revenue growth through strategic sales initiatives and team leadership.",
      responsibilities: ["Develop sales strategy", "Manage sales team"]
    },
    {
      title: "DevOps Engineer",
      location: "Mumbai",
      category: "Programming",
      level: "Senior Level",
      description: "Streamline development and deployment processes using cutting-edge DevOps methodologies.",
      responsibilities: ["Automate deployments", "Monitor system performance"]
    },
    {
      title: "UX/UI Designer",
      location: "Mumbai",
      category: "Designing",
      level: "Senior Level",
      description: "Create intuitive and beautiful user experiences that delight our customers.",
      responsibilities: ["Design user interfaces", "Conduct user research"]
    },
    {
      title: "Data Scientist",
      location: "Mumbai",
      category: "Data Science",
      level: "Senior Level",
      description: "Leverage machine learning and statistical analysis to solve complex business problems.",
      responsibilities: ["Build ML models", "Analyze complex datasets"]
    },
    {
      title: "Marketing Specialist",
      location: "Mumbai",
      category: "Marketing",
      level: "Senior Level",
      description: "Execute innovative marketing campaigns that drive brand awareness and customer acquisition.",
      responsibilities: ["Plan marketing campaigns", "Analyze campaign performance"]
    },
  ];

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
      if (user) {
        setAuthMessage(`Welcome, ${user.displayName || user.email}!`);
      }
    });
    return unsubscribe;
  }, []);

  const handleLogout = async () => {
    try {
      await auth.signOut();
      setAuthMessage('Logged out successfully');
    } catch (error) {
      setAuthMessage(error.message);
    }
  };

  const renderAuthButtons = () => {
    if (user) {
      return (
        <div className="auth-buttons">
          <span className="user-email">{user.email}</span>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      );
    }
    return (
      <button className="login-btn" onClick={() => setShowLoginModal(true)}>
        Login
      </button>
    );
  };
useEffect(() => {
  // Store jobs in localStorage so JobDetail can access them if needed
  localStorage.setItem('allJobs', JSON.stringify(jobs));
}, []);
  // Handle location filter change
  const handleLocationChange = (location) => {
    setCurrentPage(1);
    if (selectedLocations.includes(location)) {
      setSelectedLocations(selectedLocations.filter(loc => loc !== location));
    } else {
      setSelectedLocations([...selectedLocations, location]);
    }
  };

  // Handle category filter change
  const handleCategoryChange = (category) => {
    setCurrentPage(1);
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter(cat => cat !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  // Filter jobs based on selected filters
  const filteredJobs = jobs.filter(job => {
    const locationMatch = selectedLocations.length === 0 || selectedLocations.includes(job.location);
    const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(job.category);
    return locationMatch && categoryMatch;
  });

  // Pagination logic
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="career-nest">
      <nav className="navbar">
        <div className="container">
          <div className="navbar-brand">
            <h1 className="logo">careerNest</h1>
            <button
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="menu-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          <div className={`navbar-links ${mobileMenuOpen ? 'active' : ''}`}>
            <ul className="nav-menu">
              <li><a href="/">Home</a></li>
              <li><a href="/jobs">Jobs</a></li>
              <li><a href="/companies">Companies</a></li>
              <li><a href="/About">About</a></li>
            </ul>

            <div className="auth-buttons">
              {renderAuthButtons()}
            </div>
          </div>
        </div>
      </nav>

      {}
{}
<section className="hero" style={{
  backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  color: 'white'
}}>
  <div className="container">
    <h1 className="hero-title">Find Your Dream Job Today</h1>
    <p className="hero-subtitle">Join thousands of professionals who found their perfect career match</p>
    {}
    <div className="search-box">
      <input type="text" placeholder="Job title, keywords" className="search-input" />
      <input type="text" placeholder="Location" className="search-input" />
      <button className="search-btn">Find Jobs</button>
    </div>
    <div className="hero-tags">
      <span>Popular Searches: </span>
      <a href="#">Software Engineer</a>
      <a href="#">Data Analyst</a>
      <a href="#">Product Manager</a>
      <a href="#">UX Designer</a>
    </div>
  </div>
</section>
{}
<section className="trusted-companies">
  <div className="container">
    <h3>Trusted by leading companies worldwide</h3>
    <div className="company-logos">
      <img src="https://logo.clearbit.com/microsoft.com" alt="Microsoft" />
      <img src="https://logo.clearbit.com/google.com" alt="Google" />
      <img src="https://logo.clearbit.com/amazon.com" alt="Amazon" />
      <img src="https://logo.clearbit.com/apple.com" alt="Apple" />
      <img src="https://logo.clearbit.com/facebook.com" alt="Facebook" />
    </div>
  </div>
</section>
{}
<section className="how-it-works">
  <div className="container">
    <h2>How CareerNest Works</h2>
    <div className="steps">
      <div className="step">
        <img src="https://cdn-icons-png.flaticon.com/512/3652/3652191.png" alt="Create Profile" />
        <h3>1. Create Profile</h3>
        <p>Build your professional profile in minutes</p>
      </div>
      <div className="step">
        <img src="https://cdn-icons-png.flaticon.com/512/3652/3652270.png" alt="Search Jobs" />
        <h3>2. Search Jobs</h3>
        <p>Find opportunities matching your skills</p>
      </div>
      <div className="step">
        <img src="https://cdn-icons-png.flaticon.com/512/3652/3652287.png" alt="Apply" />
        <h3>3. Apply</h3>
        <p>One-click application process</p>
      </div>
    </div>
  </div>
</section>
      {}
      <main className="main-content">
        <div className="container">
          <div className="content-wrapper">
            {}
            <aside className="filters">
              <div className="filter-card">
                <div className="filter-group">
                  <h3 className="filter-title">Categories</h3>
                  <div className="filter-options">
                    {categories.map(category => (
                      <label key={category} className="filter-option">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(category)}
                          onChange={() => handleCategoryChange(category)}
                          className="filter-checkbox"
                        />
                        <div className="custom-checkbox">
                          <svg className="check-icon" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="filter-label">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="filter-group">
                  <h3 className="filter-title">Location</h3>
                  <div className="filter-options">
                    {locations.map(location => (
                      <label key={location} className="filter-option">
                        <input
                          type="checkbox"
                          checked={selectedLocations.includes(location)}
                          onChange={() => handleLocationChange(location)}
                          className="filter-checkbox"
                        />
                        <div className="custom-checkbox">
                          <svg className="check-icon" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="filter-label">{location}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {}
            <section className="jobs-list">
              <div className="section-header">
                <h2 className="section-title">Latest Jobs</h2>
                <p className="jobs-count">{filteredJobs.length} jobs found</p>
              </div>

              <div className="jobs-grid">
                {currentJobs.map((job, index) => (
                  <div key={index} className="job-card">
                    <div className="job-header">
                      <div className="job-info">
                        <h3 className="job-title">{job.title}</h3>
                        <div className="job-meta">
                          <span className="job-location">📍 {job.location}</span>
                          <span className="job-level">{job.level}</span>
                          <span className="job-category">{job.category}</span>
                        </div>
                      </div>
                      <div className="job-actions">=
                        // In your jobs-grid mapping, update the Link component:
                        <Link
                          to={`/jobs/${job.title.toLowerCase().replace(/\s+/g, '-')}`}
                          className="apply-btn"
                          state={{ jobData: job }} // Pass the entire job object as state
                        >
                          Apply Now
                        </Link>
                        <button className="learn-btn">Learn More</button>
                      </div>
                    </div>

                    <p className="job-description">{job.description}</p>

                    {job.responsibilities?.length > 0 && (
                      <div className="job-responsibilities">
                        <h4 className="responsibilities-title">Key Responsibilities:</h4>
                        <ul className="responsibilities-list">
                          {job.responsibilities.map((item, i) => (
                            <li key={i} className="responsibility-item">{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {}
              {filteredJobs.length > 0 && (
                <div className="pagination">
                  <button
                    onClick={() => paginate(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="pagination-btn"
                  >
                    <svg className="pagination-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(number => (
                    <button
                      key={number}
                      onClick={() => paginate(number)}
                      className={`pagination-btn ${currentPage === number ? 'active' : ''}`}
                    >
                      {number}
                    </button>
                  ))}

                  <button
                    onClick={() => paginate(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="pagination-btn"
                  >
                    <svg className="pagination-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              )}

              {filteredJobs.length === 0 && (
                <div className="no-jobs">
                  <div className="no-jobs-icon">😔</div>
                  <h3 className="no-jobs-title">No jobs found</h3>
                  <p className="no-jobs-message">No jobs match your selected filters. Please try different criteria.</p>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      {}
      <section className="mobile-app">
        <div className="container">
          <h2 className="app-title">Download Mobile App For Better Experience</h2>
          <p className="app-subtitle">
            Get instant notifications for new jobs and apply on the go with our mobile app.
          </p>
          <div className="app-buttons">
            <button className="app-button play-store">
              <div className="app-button-content">
                <div className="app-button-text">GET IT ON</div>
                <div className="app-button-name">Google Play</div>
              </div>
            </button>
            <button className="app-button app-store">
              <div className="app-button-content">
                <div className="app-button-text">Download on the</div>
                <div className="app-button-name">App Store</div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {}
      <footer className="footer">
        <div className="container">
          <p>Instderjobs | Copyright ©GreatStock.dor / All right reserved.</p>
        </div>
      </footer>

      {showLoginModal && (
        <Login
          onLoginSuccess={() => {
            setShowLoginModal(false);
            setAuthMessage('Login successful!');
          }}
          onClose={() => setShowLoginModal(false)}
        />
      )}

      {authMessage && (
        <div className={`auth-message ${user ? 'success' : 'error'}`}>
          {authMessage}
        </div>
      )}
    </div>
  );
}

export default Home;
