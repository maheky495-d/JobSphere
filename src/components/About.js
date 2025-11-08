import React from 'react';
import { useNavigate } from 'react-router-dom';
import './About.css';

// Import images (you'll need to add these to your project)
import teamImage from './images/team.jpg';
import officeImage from './images/office.jpg';
import missionImage from './images/mission.jpg';

const About = () => {
    const navigate = useNavigate();

    return (
        <div>
            {}
            <nav className="about-navbar">
                <div className="navbar-brand">CareerNest</div>
                <div className="navbar-links">
                    <button className="nav-link" onClick={() => navigate('/')}>Home</button>
                    <button className="nav-link" onClick={() => navigate('/applied-jobs')}>
                        Applied Jobs
                    </button>
                </div>
                <div className="navbar-user">maheky234@gmail.com</div>
            </nav>

            {}
            <div className="about-container">
                <section className="about-hero">
                    <h1>About CareerNest</h1>
                    <p>Connecting talent with opportunity since 2023</p>
                </section>

                <section className="about-section">
                    <div className="about-content">
                        <h2>Our Story</h2>
                        <p>
                            Founded in 2023, CareerNest began with a simple mission: to make job searching
                            and hiring more efficient, transparent, and human. What started as a small team
                            of passionate recruiters and technologists has grown into a platform trusted by
                            thousands of job seekers and companies worldwide.
                        </p>
                    </div>
                    <div className="about-image">
                        <img src={teamImage} alt="Our team working together" />
                    </div>
                </section>

                <section className="about-section reverse">
                    <div className="about-content">
                        <h2>Our Mission</h2>
                        <p>
                            We believe everyone deserves meaningful work and every company deserves
                            the right talent. Our platform uses smart matching technology to connect
                            candidates with jobs that truly fit their skills, experience, and aspirations.
                        </p>
                        <ul className="mission-list">
                            <li>Simplify the job search process</li>
                            <li>Reduce hiring bias</li>
                            <li>Provide transparent salary data</li>
                            <li>Support career growth at every stage</li>
                        </ul>
                    </div>
                    <div className="about-image">
                        <img src={missionImage} alt="Our mission illustration" />
                    </div>
                </section>

                <section className="about-section">
                    <div className="about-content">
                        <h2>Our Values</h2>
                        <div className="values-grid">
                            <div className="value-card">
                                <h3>Integrity</h3>
                                <p>We're honest and transparent in all our dealings</p>
                            </div>
                            <div className="value-card">
                                <h3>Innovation</h3>
                                <p>We constantly seek better ways to solve problems</p>
                            </div>
                            <div className="value-card">
                                <h3>Inclusion</h3>
                                <p>We build for everyone, without bias</p>
                            </div>
                            <div className="value-card">
                                <h3>Impact</h3>
                                <p>We measure success by lives changed</p>
                            </div>
                        </div>
                    </div>
                    <div className="about-image">
                        <img src={officeImage} alt="Our office space" />
                    </div>
                </section>

                <section className="about-cta">
                    <h2>Ready to find your dream job?</h2>
                    <button className="cta-button" onClick={() => navigate('/jobs')}>
                        Browse Jobs
                    </button>
                </section>
            </div>
        </div>
    );
};

export default About;
