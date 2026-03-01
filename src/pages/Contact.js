import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    inquiryType: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will get back to you within 24 hours.');
    setFormData({ name: '', email: '', company: '', inquiryType: '', message: '' });
  };

  return (
    <div className="contact">
      <section className="contact-hero">
        <div className="contact-container">
          <h1 className="contact-hero-title">Get in Touch</h1>
          <p className="contact-hero-subtitle">Let's discuss how we can help you build intelligent software</p>
        </div>
      </section>

      <section className="contact-main">
        <div className="contact-container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Contact Information</h2>
              <div className="info-item">
                <h3>📧 Email</h3>
                <a href="mailto:hello@biltzentech.com">hello@biltzentech.com</a>
              </div>
              <div className="info-item">
                <h3>📞 Phone</h3>
                <a href="tel:+1234567890">+1 (234) 567-890</a>
              </div>
              <div className="info-item">
                <h3>💼 Business Hours</h3>
                <p>Monday - Friday: 9:00 AM - 6:00 PM EST</p>
              </div>
              <div className="info-item">
                <h3>🌍 Location</h3>
                <p>Remote-first company</p>
                <p>Serving clients globally</p>
              </div>
              
              <div className="contact-cta-box">
                <h3>Prefer a Call?</h3>
                <p>Schedule a free 30-minute consultation to discuss your project</p>
                <a href="#schedule" className="btn-secondary">Schedule Call</a>
              </div>
            </div>

            <div className="contact-form-wrapper">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@company.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="company">Company Name</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your Company"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="inquiryType">Inquiry Type *</label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select an option</option>
                    <option value="ai-project">AI Project</option>
                    <option value="software-development">Software Development</option>
                    <option value="hire-developers">Hire Developers / Staffing</option>
                    <option value="consulting">Consulting</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Tell us about your project or requirements..."
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
