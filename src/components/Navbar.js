import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <img src="/logo.png" alt="Biltzentech Logo" className="logo-image" />
        </Link>
        
        <div className={`navbar-menu ${mobileOpen ? 'active' : ''}`}>
          <Link to="/" className="navbar-link">Home</Link>
          <Link to="/services" className="navbar-link">Services</Link>
          <Link to="/ai-solutions" className="navbar-link">AI Solutions</Link>
          <Link to="/staffing" className="navbar-link">Staffing</Link>
          <Link to="/industries" className="navbar-link">Industries</Link>
          <Link to="/case-studies" className="navbar-link">Case Studies</Link>
          <Link to="/about" className="navbar-link">About</Link>
          <Link to="/blog" className="navbar-link">Blog</Link>
          <Link to="/careers" className="navbar-link">Careers</Link>
          <Link to="/contact" className="navbar-cta">Contact Us</Link>
        </div>

        <button className="navbar-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
