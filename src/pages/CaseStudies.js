import React from 'react';
import './CaseStudies.css';

function CaseStudies() {
  return (
    <div className="case-studies">
      <section className="case-hero">
        <div className="case-container">
          <h1 className="case-hero-title">Case Studies</h1>
          <p className="case-hero-subtitle">Real results from real projects</p>
        </div>
      </section>

      <section className="case-main">
        <div className="case-container">
          <div className="case-study">
            <div className="case-header">
              <h2>Manufacturing Defect Detection System</h2>
              <span className="case-tag">Computer Vision</span>
            </div>
            <div className="case-content">
              <div className="case-problem">
                <h3>Problem</h3>
                <p>A mid-sized electronics manufacturer was experiencing 12% defect rates in their production line. Manual inspection was slow, inconsistent, and costly with 8 quality inspectors working full-time.</p>
              </div>
              <div className="case-solution">
                <h3>Solution</h3>
                <p>We deployed an AI-powered computer vision system using custom-trained models to detect defects in real-time. The system integrated with existing production cameras and provided instant alerts.</p>
                <p><strong>Technology:</strong> Python, TensorFlow, OpenCV, AWS, React dashboard</p>
              </div>
              <div className="case-results">
                <h3>Results</h3>
                <div className="results-grid">
                  <div className="result-item">
                    <div className="result-number">95%</div>
                    <div className="result-label">Defect detection accuracy</div>
                  </div>
                  <div className="result-item">
                    <div className="result-number">$480K</div>
                    <div className="result-label">Annual cost savings</div>
                  </div>
                  <div className="result-item">
                    <div className="result-number">75%</div>
                    <div className="result-label">Reduction in inspection time</div>
                  </div>
                  <div className="result-item">
                    <div className="result-number">3 months</div>
                    <div className="result-label">ROI achieved</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="case-study">
            <div className="case-header">
              <h2>Healthcare AI Assistant for Patient Support</h2>
              <span className="case-tag">Conversational AI</span>
            </div>
            <div className="case-content">
              <div className="case-problem">
                <h3>Problem</h3>
                <p>A healthcare network with 15 clinics was overwhelmed with patient inquiries. Average wait time was 18 minutes, and 40% of calls were for simple appointment scheduling or basic questions.</p>
              </div>
              <div className="case-solution">
                <h3>Solution</h3>
                <p>We built an AI-powered voice and chat assistant that handles appointment scheduling, answers common questions, and routes complex queries to human staff. Integrated with their EHR system.</p>
                <p><strong>Technology:</strong> GPT-4, RAG, Twilio, React, Node.js, HIPAA-compliant infrastructure</p>
              </div>
              <div className="case-results">
                <h3>Results</h3>
                <div className="results-grid">
                  <div className="result-item">
                    <div className="result-number">82%</div>
                    <div className="result-label">Queries handled autonomously</div>
                  </div>
                  <div className="result-item">
                    <div className="result-number">2 min</div>
                    <div className="result-label">Average response time</div>
                  </div>
                  <div className="result-item">
                    <div className="result-number">$320K</div>
                    <div className="result-label">Annual savings</div>
                  </div>
                  <div className="result-item">
                    <div className="result-number">94%</div>
                    <div className="result-label">Patient satisfaction</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="case-study">
            <div className="case-header">
              <h2>Sales Automation Platform for B2B SaaS</h2>
              <span className="case-tag">AI Automation</span>
            </div>
            <div className="case-content">
              <div className="case-problem">
                <h3>Problem</h3>
                <p>A B2B SaaS startup was spending 60% of their sales team's time on lead qualification and follow-ups. Only 15% of leads were qualified, wasting significant resources.</p>
              </div>
              <div className="case-solution">
                <h3>Solution</h3>
                <p>We developed an agentic AI system that automatically qualifies leads, sends personalized outreach, schedules meetings, and updates CRM. The AI learns from successful conversions.</p>
                <p><strong>Technology:</strong> LangChain, GPT-4, Python, Salesforce API, email automation</p>
              </div>
              <div className="case-results">
                <h3>Results</h3>
                <div className="results-grid">
                  <div className="result-item">
                    <div className="result-number">3x</div>
                    <div className="result-label">Increase in qualified leads</div>
                  </div>
                  <div className="result-item">
                    <div className="result-number">65%</div>
                    <div className="result-label">Time saved per rep</div>
                  </div>
                  <div className="result-item">
                    <div className="result-number">$1.2M</div>
                    <div className="result-label">Additional revenue (6 months)</div>
                  </div>
                  <div className="result-item">
                    <div className="result-number">45 days</div>
                    <div className="result-label">Development time</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="case-study">
            <div className="case-header">
              <h2>Fitness Membership Engagement Platform</h2>
              <span className="case-tag">Mobile App + AI</span>
            </div>
            <div className="case-content">
              <div className="case-problem">
                <h3>Problem</h3>
                <p>A fitness chain with 25 locations had 35% annual member churn. Generic communication and lack of personalization were driving members away.</p>
              </div>
              <div className="case-solution">
                <h3>Solution</h3>
                <p>We built a mobile app with AI-driven personalization, workout recommendations, progress tracking, and automated engagement campaigns based on member behavior.</p>
                <p><strong>Technology:</strong> React Native, Python ML models, Firebase, push notifications</p>
              </div>
              <div className="case-results">
                <h3>Results</h3>
                <div className="results-grid">
                  <div className="result-item">
                    <div className="result-number">45%</div>
                    <div className="result-label">Increase in retention</div>
                  </div>
                  <div className="result-item">
                    <div className="result-number">78%</div>
                    <div className="result-label">App adoption rate</div>
                  </div>
                  <div className="result-item">
                    <div className="result-number">$890K</div>
                    <div className="result-label">Additional annual revenue</div>
                  </div>
                  <div className="result-item">
                    <div className="result-number">4.8/5</div>
                    <div className="result-label">App store rating</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CaseStudies;
