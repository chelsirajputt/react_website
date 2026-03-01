import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-col">
            <Link to="/" className="footer-logo-link">
              <img src="/logo.png" alt="Biltzentech Logo" className="footer-logo-image" />
            </Link>
            <p className="footer-desc">Engineering Intelligence into Business. AI-first product engineering company building production systems.</p>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-title">Company</h4>
            <Link to="/about" className="footer-link">About Us</Link>
            <Link to="/careers" className="footer-link">Careers</Link>
            <Link to="/case-studies" className="footer-link">Case Studies</Link>
            <Link to="/blog" className="footer-link">Blog</Link>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-title">Services</h4>
            <Link to="/services" className="footer-link">All Services</Link>
            <Link to="/ai-solutions" className="footer-link">AI Solutions</Link>
            <Link to="/staffing" className="footer-link">Staffing & Teams</Link>
            <Link to="/industries" className="footer-link">Industries</Link>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-title">Contact</h4>
            <Link to="/contact" className="footer-link">Get in Touch</Link>
            <a href="mailto:hello@biltzentech.com" className="footer-link">hello@biltzentech.com</a>
            <a href="tel:+1234567890" className="footer-link">+1 (234) 567-890</a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Biltzentech. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#privacy" className="footer-legal-link">Privacy Policy</a>
            <a href="#terms" className="footer-legal-link">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
