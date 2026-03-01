import React from 'react';
import './Careers.css';

function Careers() {
  return (
    <div className="careers">
      <section className="careers-hero">
        <div className="careers-container">
          <h1 className="careers-hero-title">Join Our Team</h1>
          <p className="careers-hero-subtitle">Build the future of AI-powered software with us</p>
        </div>
      </section>

      <section className="careers-why">
        <div className="careers-container">
          <h2 className="section-title">Why Work at Biltzentech</h2>
          <div className="why-grid">
            <div className="why-card">
              <div className="why-icon">🚀</div>
              <h3>Cutting-Edge Technology</h3>
              <p>Work with the latest AI technologies including GPT-4, LangChain, computer vision, and agentic AI systems.</p>
            </div>
            <div className="why-card">
              <div className="why-icon">📚</div>
              <h3>Continuous Learning</h3>
              <p>Access to courses, conferences, and certifications. We invest in your growth and development.</p>
            </div>
            <div className="why-card">
              <div className="why-icon">🌍</div>
              <h3>Remote-First Culture</h3>
              <p>Work from anywhere with flexible hours. We focus on results, not where you sit.</p>
            </div>
            <div className="why-card">
              <div className="why-icon">💡</div>
              <h3>Real Impact</h3>
              <p>Build production systems used by real businesses. See your work make a difference.</p>
            </div>
            <div className="why-card">
              <div className="why-icon">🤝</div>
              <h3>Collaborative Environment</h3>
              <p>Work with talented engineers who value knowledge sharing and teamwork.</p>
            </div>
            <div className="why-card">
              <div className="why-icon">⚖️</div>
              <h3>Work-Life Balance</h3>
              <p>Reasonable hours, no crunch culture. We believe in sustainable productivity.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="careers-culture">
        <div className="careers-container">
          <h2 className="section-title">Our Culture</h2>
          <div className="culture-content">
            <p>At Biltzentech, we're building more than software—we're building a team of passionate engineers who love solving complex problems. Our culture is built on:</p>
            <div className="culture-points">
              <div className="culture-point">
                <h3>Innovation & Experimentation</h3>
                <p>We encourage trying new approaches and learning from failures. 20% time for personal projects and exploration.</p>
              </div>
              <div className="culture-point">
                <h3>Ownership & Autonomy</h3>
                <p>You own your projects from conception to deployment. We trust you to make decisions.</p>
              </div>
              <div className="culture-point">
                <h3>Transparency & Communication</h3>
                <p>Open communication across all levels. Regular team syncs, demos, and knowledge sharing sessions.</p>
              </div>
              <div className="culture-point">
                <h3>Diversity & Inclusion</h3>
                <p>We're building a diverse team with different backgrounds, perspectives, and experiences.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="careers-roles">
        <div className="careers-container">
          <h2 className="section-title">Open Positions</h2>
          <div className="roles-list">
            <div className="role-item">
              <div className="role-info">
                <h3>Senior AI Engineer</h3>
                <p>Build production AI systems using LLMs, RAG, and agentic workflows</p>
                <div className="role-tags">
                  <span>Full-Time</span>
                  <span>Remote</span>
                  <span>Senior Level</span>
                </div>
              </div>
              <a href="#apply" className="role-apply">Apply Now</a>
            </div>
            <div className="role-item">
              <div className="role-info">
                <h3>Full-Stack Developer (React + Node.js)</h3>
                <p>Develop modern web applications with React, TypeScript, and Node.js</p>
                <div className="role-tags">
                  <span>Full-Time</span>
                  <span>Remote</span>
                  <span>Mid-Senior Level</span>
                </div>
              </div>
              <a href="#apply" className="role-apply">Apply Now</a>
            </div>
            <div className="role-item">
              <div className="role-info">
                <h3>Computer Vision Engineer</h3>
                <p>Build AI-powered visual inspection and object detection systems</p>
                <div className="role-tags">
                  <span>Full-Time</span>
                  <span>Remote</span>
                  <span>Senior Level</span>
                </div>
              </div>
              <a href="#apply" className="role-apply">Apply Now</a>
            </div>
            <div className="role-item">
              <div className="role-info">
                <h3>DevOps Engineer</h3>
                <p>Manage cloud infrastructure, CI/CD pipelines, and deployment automation</p>
                <div className="role-tags">
                  <span>Full-Time</span>
                  <span>Remote</span>
                  <span>Mid-Senior Level</span>
                </div>
              </div>
              <a href="#apply" className="role-apply">Apply Now</a>
            </div>
            <div className="role-item">
              <div className="role-info">
                <h3>Product Designer (UI/UX)</h3>
                <p>Design intuitive user experiences for AI-powered applications</p>
                <div className="role-tags">
                  <span>Full-Time</span>
                  <span>Remote</span>
                  <span>Mid Level</span>
                </div>
              </div>
              <a href="#apply" className="role-apply">Apply Now</a>
            </div>
          </div>
        </div>
      </section>

      <section className="careers-cta">
        <div className="careers-container">
          <div className="cta-box">
            <h2>Don't See Your Role?</h2>
            <p>We're always looking for talented people. Send us your resume and let's talk.</p>
            <a href="mailto:careers@biltzentech.com" className="btn-primary">Send Your Resume</a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Careers;
