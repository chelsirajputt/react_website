import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="home">
      <section className="home-hero">
        <div className="hero-bg"></div>
        <div className="home-container">
          <div className="hero-content fade-in">
            <h1 className="hero-title">Engineering Intelligence into Business</h1>
            <p className="hero-subtitle">We build production-grade AI platforms and intelligent automation systems that drive real business outcomes. Not demos. Real systems.</p>
            <div className="hero-cta">
              <Link to="/contact" className="btn-primary">Book Consultation</Link>
              <Link to="/case-studies" className="btn-secondary">See Our Work</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home-trust fade-in">
        <div className="home-container">
          <h2 className="section-title">Why Companies Trust Biltzentech</h2>
          <div className="trust-grid">
            <div className="trust-card">
              <h3>⚡ Faster Delivery</h3>
              <p>Agile sprints and proven frameworks get your product to market 40% faster</p>
            </div>
            <div className="trust-card">
              <h3>💰 Cost Advantage</h3>
              <p>Enterprise-grade engineering at 60% lower cost than Western agencies</p>
            </div>
            <div className="trust-card">
              <h3>🏗️ Production Quality</h3>
              <p>Scalable architecture, security-first design, and DevOps excellence</p>
            </div>
          </div>
        </div>
      </section>

      <section className="home-capabilities fade-in">
        <div className="home-container">
          <h2 className="section-title">Our Capabilities</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <div className="capability-icon">🤖</div>
              <h3>Generative AI Applications</h3>
              <p>Custom GPT solutions, RAG systems, and LLM integrations</p>
            </div>
            <div className="capability-card">
              <div className="capability-icon">💬</div>
              <h3>Conversational AI Avatars</h3>
              <p>Human-like AI agents with voice and video capabilities</p>
            </div>
            <div className="capability-card">
              <div className="capability-icon">⚙️</div>
              <h3>AI Automation</h3>
              <p>Workflow automation and intelligent process optimization</p>
            </div>
            <div className="capability-card">
              <div className="capability-icon">👁️</div>
              <h3>Computer Vision Systems</h3>
              <p>Defect detection, surveillance, and visual intelligence</p>
            </div>
            <div className="capability-card">
              <div className="capability-icon">💻</div>
              <h3>Custom Software Development</h3>
              <p>Full-stack web and mobile application development</p>
            </div>
            <div className="capability-card">
              <div className="capability-icon">📱</div>
              <h3>Mobile & Web Platforms</h3>
              <p>React, React Native, Node.js, Python ecosystems</p>
            </div>
          </div>
        </div>
      </section>

      <section className="home-differentiator fade-in">
        <div className="home-container">
          <div className="diff-content">
            <h2 className="section-title">Beyond Chatbots: Real AI That Works</h2>
            <p className="diff-text">We don't build AI demos. We engineer agentic workflows that automate complex business processes, reduce operational costs by 50-70%, and deliver measurable ROI within 90 days.</p>
            <ul className="diff-list">
              <li>✓ Agentic AI systems that take actions, not just answer questions</li>
              <li>✓ Multi-step automation workflows across your entire business</li>
              <li>✓ Integration with existing tools and databases</li>
              <li>✓ Real-time analytics and performance monitoring</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="home-usecases fade-in">
        <div className="home-container">
          <h2 className="section-title">Featured Use Cases</h2>
          <div className="usecases-grid">
            <div className="usecase-card">
              <h3>Manufacturing Defect Detection</h3>
              <p>AI-powered visual inspection reducing defects by 95%</p>
            </div>
            <div className="usecase-card">
              <h3>AI Customer Support Agent</h3>
              <p>24/7 intelligent support handling 80% of queries autonomously</p>
            </div>
            <div className="usecase-card">
              <h3>Sales Automation Assistant</h3>
              <p>Lead qualification and outreach automation increasing conversions 3x</p>
            </div>
            <div className="usecase-card">
              <h3>Healthcare Document Intelligence</h3>
              <p>Medical record processing and analysis with 99% accuracy</p>
            </div>
            <div className="usecase-card">
              <h3>Fitness Membership Engagement</h3>
              <p>AI-driven personalization boosting retention by 45%</p>
            </div>
          </div>
        </div>
      </section>

      <section className="home-engagement fade-in">
        <div className="home-container">
          <h2 className="section-title">Two Ways to Work With Biltzentech</h2>
          <div className="engagement-grid">
            <div className="engagement-card">
              <h3>Option 1: We Build Your Product</h3>
              <p>End-to-end product development from concept to deployment</p>
              <ul>
                <li>Fixed Scope Projects</li>
                <li>MVP Development Sprints</li>
                <li>AI Consulting & Strategy</li>
                <li>Ongoing Support & Scaling</li>
              </ul>
              <Link to="/services" className="engagement-link">Explore Services →</Link>
            </div>
            <div className="engagement-card">
              <h3>Option 2: We Provide Engineers</h3>
              <p>Dedicated remote teams that integrate with your workflow</p>
              <ul>
                <li>Staff Augmentation</li>
                <li>Dedicated Development Teams</li>
                <li>AI/ML Engineers</li>
                <li>Full-Stack Developers</li>
              </ul>
              <Link to="/staffing" className="engagement-link">View Staffing Options →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home-cta fade-in">
        <div className="home-container">
          <div className="cta-box">
            <h2>Ready to Build Something Intelligent?</h2>
            <p>Schedule a free 30-minute consultation to discuss your AI and software needs</p>
            <Link to="/contact" className="btn-primary">Book Your Consultation</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
