import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-page">
      <div className="about-container">
        
        {/* Header Section */}
        <div className="about-header">
          <h1 className="about-title">About <span>EventXport</span></h1>
          <p className="about-subtitle">Your Ultimate Destination for Unforgettable Experiences</p>
        </div>

        {/* Content Section */}
        <div className="about-content">
          <div className="about-text-card">
            <h2>Our Mission</h2>
            <p>
              At EventXport, we believe that every event should be an unforgettable experience. 
              Our mission is to seamlessly connect passionate organizers with enthusiastic attendees 
              by providing a robust, beautiful, and easy-to-use platform.
            </p>
            <p>
              Whether it's a massive music festival, a professional tech conference, or an intimate 
              local workshop, we make discovering and booking events effortless.
            </p>
          </div>

          <div className="about-stats-container">
            <div className="stat-card">
              <span className="stat-number">10K+</span>
              <span className="stat-label">Events Hosted</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">5M+</span>
              <span className="stat-label">Tickets Sold</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">50+</span>
              <span className="stat-label">Cities</span>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="about-team-section">
          <h2 className="team-title">Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon"> <img src="premium.png" alt="" /> </div>
              <h3>Premium Experience</h3>
              <p>We offer a world-class UI/UX that makes booking tickets an absolute joy.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"> <img src="lock.png" alt="" /> </div>
              <h3>Secure Platform</h3>
              <p>Your data and payments are protected with industry-leading security standards.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Lightning Fast</h3>
              <p>Get your tickets in seconds. No waiting, no buffering, just pure speed.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
