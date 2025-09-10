import React from 'react';
import './about.css';

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <h2 className="about-title">About MindCare AI</h2>
        <p className="about-subtitle">
          We understand the unique challenges facing today's youth. Our comprehensive mental wellness platform combines cutting-edge AI technology with evidence-based therapeutic approaches to provide accessible, confidential support whenever you need it.
        </p>
        <div className="about-features-container">
          {/* Feature 1 - Voice Chat */}
          <div className="about-feature-card">
            <div className="about-feature-icon voice-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                <line x1="12" y1="19" x2="12" y2="23"/>
                <line x1="8" y1="23" x2="16" y2="23"/>
              </svg>
            </div>
            <h3>AI Voice Companion</h3>
            <p>Experience natural, empathetic conversations through our advanced voice AI. Speak freely and receive real-time emotional support with human-like understanding and response.</p>
          </div>

          {/* Feature 2 - Text Chat */}
          <div className="about-feature-card">
            <div className="about-feature-icon chat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                <path d="M8 10h.01"/>
                <path d="M12 10h.01"/>
                <path d="M16 10h.01"/>
              </svg>
            </div>
            <h3>Secure Text Conversations</h3>
            <p>Engage in thoughtful text-based sessions with our AI counselor. Perfect for those who prefer writing or need discreet support during busy schedules.</p>
          </div>

          {/* Feature 3 - Mood Analysis */}
          <div className="about-feature-card">
            <div className="about-feature-icon mood-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 3v5h5"/>
                <path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/>
                <circle cx="12" cy="12" r="1"/>
                <path d="M12 7v5l3 3"/>
              </svg>
            </div>
            <h3>Intelligent Mood Analytics</h3>
            <p>Track your emotional wellbeing with weekly and monthly mood analysis. Receive personalized insights, progress reports, and evidence-based recommendations for sustained mental wellness.</p>
          </div>

          {/* Feature 4 - Privacy & Security */}
          <div className="about-feature-card">
            <div className="about-feature-icon security-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12l2 2 4-4"/>
                <path d="M21 12c.552 0 1-.449 1-1V5c0-.552-.448-1-1-1H3c-.552 0-1 .448-1 1v6c0 .551.448 1 1 1"/>
                <path d="M3 12v7c0 .552.448 1 1 1h16c.552 0 1-.448 1-1v-7"/>
              </svg>
            </div>
            <h3>Complete Confidentiality</h3>
            <p>Your privacy is paramount. All conversations are encrypted end-to-end, completely anonymous, and designed to create a safe space free from judgment or stigma.</p>
          </div>

          {/* Feature 5 - Professional Approach */}
          <div className="about-feature-card">
            <div className="about-feature-icon professional-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
                <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
                <path d="M9 14l2 2 4-4"/>
              </svg>
            </div>
            <h3>Evidence-Based Support</h3>
            <p>Our AI is trained on proven therapeutic methodologies including CBT, mindfulness, and positive psychology to provide professionally-grounded mental health support.</p>
          </div>

          {/* Feature 6 - Accessibility */}
          <div className="about-feature-card">
            <div className="about-feature-icon accessibility-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <circle cx="12" cy="12" r="4"/>
                <line x1="21.17" y1="8" x2="12" y2="8"/>
                <line x1="3.95" y1="6.06" x2="8.54" y2="14"/>
                <line x1="10.88" y1="21.94" x2="15.46" y2="14"/>
              </svg>
            </div>
            <h3>24/7 Accessibility</h3>
            <p>Mental health support shouldn't have business hours. Access our platform anytime, anywhere, ensuring help is always available when you need it most.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
