import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about">
      <section className="about-hero">
        <div className="about-container">
          <h1 className="about-hero-title">About Biltzentech</h1>
          <p className="about-hero-subtitle">Making AI practical for businesses worldwide</p>
        </div>
      </section>

      <section className="about-story">
        <div className="about-container">
          <h2 className="section-title">Our Story</h2>
          <div className="story-content">
            <p>Biltzentech was founded by engineers who saw a gap in the market: companies were excited about AI but struggled to implement it in production. Too many agencies delivered demos and prototypes that never made it to real users.</p>
            <p>We started with a simple mission: build AI systems that actually work in production and deliver measurable business value. Not hype. Not demos. Real systems that handle real traffic and solve real problems.</p>
            <p>Today, we're a team of AI engineers, full-stack developers, and product strategists who partner with startups, SMBs, and enterprises to build intelligent software platforms.</p>
          </div>
        </div>
      </section>

      <section className="about-mission">
        <div className="about-container">
          <div className="mission-grid">
            <div className="mission-card">
              <h2>Mission</h2>
              <p>To make advanced AI technology accessible and practical for businesses of all sizes, delivering solutions that drive real ROI and competitive advantage.</p>
            </div>
            <div className="mission-card">
              <h2>Vision</h2>
              <p>To be the most trusted AI-first product engineering partner for companies building the future of intelligent software.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="about-container">
          <h2 className="section-title">Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">💡</div>
              <h3>Practical Innovation</h3>
              <p>We focus on technologies that solve real business problems, not just what's trendy. Every solution must deliver measurable value.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Honest Delivery</h3>
              <p>We set realistic expectations and deliver on our promises. No overpromising, no hidden costs, no surprises.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌱</div>
              <h3>Long-Term Partnership</h3>
              <p>We're not just vendors—we're your extended engineering team. Your success is our success.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">⚡</div>
              <h3>Engineering Excellence</h3>
              <p>We maintain the highest standards in code quality, architecture, security, and performance.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-approach">
        <div className="about-container">
          <h2 className="section-title">Our Approach</h2>
          <div className="approach-content">
            <div className="approach-item">
              <h3>Business-First Thinking</h3>
              <p>We start with your business goals, not the technology. AI is a tool, not the solution itself.</p>
            </div>
            <div className="approach-item">
              <h3>Production-Grade Quality</h3>
              <p>Every system we build is designed for scale, security, and reliability from day one.</p>
            </div>
            <div className="approach-item">
              <h3>Transparent Communication</h3>
              <p>Regular updates, clear documentation, and open collaboration throughout the project.</p>
            </div>
            <div className="approach-item">
              <h3>Continuous Improvement</h3>
              <p>We don't just launch and leave. We monitor, optimize, and enhance your systems over time.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-team">
        <div className="about-container">
          <h2 className="section-title">Our Team</h2>
          <div className="team-content">
            <p>We're a distributed team of 50+ engineers, designers, and strategists with expertise across:</p>
            <div className="expertise-grid">
              <div className="expertise-item">AI & Machine Learning</div>
              <div className="expertise-item">Full-Stack Development</div>
              <div className="expertise-item">Cloud Architecture</div>
              <div className="expertise-item">Product Design</div>
              <div className="expertise-item">DevOps & Infrastructure</div>
              <div className="expertise-item">Mobile Development</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
