import React from 'react';
import './howItWorks.css';

function HowItWorks() {
  return (
    <section id="how-it-works" className="how-it-works-section">
      <div className="how-it-works-container">
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle">
          Discover how our comprehensive mental wellness platform supports your journey to better mental health through AI-powered conversations and intelligent mood tracking.
        </p>

        {/* Feature 1: AI Chatbot */}
        <div className="feature-block">
          <div className="feature-content">
            <div className="feature-text">
              <div className="feature-header">
                <div className="feature-icon-small">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                    <path d="M13 8H7"/>
                    <path d="M17 12H7"/>
                  </svg>
                </div>
                <h3>Smart AI Chatbot</h3>
              </div>
              <p className="feature-description">
                Start a conversation anytime with our intelligent AI companion. Simply type your thoughts, concerns, or questions, and receive empathetic, personalized responses. Our chatbot uses advanced natural language processing to understand context, emotions, and provide relevant coping strategies based on evidence-based therapeutic techniques.
              </p>
              <div className="feature-steps">
                <div className="step">
                  <span className="step-number">1</span>
                  <span className="step-text">Open the chat interface and begin typing</span>
                </div>
                <div className="step">
                  <span className="step-number">2</span>
                  <span className="step-text">Share your feelings, thoughts, or concerns</span>
                </div>
                <div className="step">
                  <span className="step-number">3</span>
                  <span className="step-text">Receive personalized support and guidance</span>
                </div>
              </div>
            </div>
            <div className="feature-image-placeholder">
              <div className="image-placeholder">
                <span>Chatbot Interface Screenshot</span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 2: Voice Chat */}
        <div className="feature-block reverse">
          <div className="feature-content">
            <div className="feature-image-placeholder">
              <div className="image-placeholder">
                <span>Voice Chat Interface Screenshot</span>
              </div>
            </div>
            <div className="feature-text">
              <div className="feature-header">
                <div className="feature-icon-small voice">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                    <line x1="12" y1="19" x2="12" y2="23"/>
                    <line x1="8" y1="23" x2="16" y2="23"/>
                  </svg>
                </div>
                <h3>Natural Voice Conversations</h3>
              </div>
              <p className="feature-description">
                Experience the comfort of speaking out loud with our voice-enabled AI. Perfect for those who prefer verbal expression, our voice chat feature provides real-time emotional support through natural, human-like conversations. The AI analyzes your tone, pace, and emotional cues to provide more nuanced responses.
              </p>
              <div className="feature-steps">
                <div className="step">
                  <span className="step-number">1</span>
                  <span className="step-text">Click the microphone button to start</span>
                </div>
                <div className="step">
                  <span className="step-number">2</span>
                  <span className="step-text">Speak naturally about your concerns</span>
                </div>
                <div className="step">
                  <span className="step-number">3</span>
                  <span className="step-text">Listen to AI's empathetic voice response</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 3: Mood Calendar */}
        <div className="feature-block">
          <div className="feature-content">
            <div className="feature-text">
              <div className="feature-header">
                <div className="feature-icon-small calendar">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                    <path d="M8 14h.01"/>
                    <path d="M12 14h.01"/>
                    <path d="M16 14h.01"/>
                    <path d="M8 18h.01"/>
                    <path d="M12 18h.01"/>
                    <path d="M16 18h.01"/>
                  </svg>
                </div>
                <h3>Intelligent Mood Calendar</h3>
              </div>
              <p className="feature-description">
                Track your emotional journey with our comprehensive mood calendar. Log your daily feelings, receive weekly summaries, and get monthly insights that reveal patterns and triggers. Our AI analyzes your mood data to provide personalized recommendations and early intervention strategies.
              </p>
              <div className="mood-tracking-features">
                <div className="tracking-item">
                  <div className="tracking-icon daily">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12,6 12,12 16,14"/>
                    </svg>
                  </div>
                  <div className="tracking-content">
                    <h4>Daily Check-ins</h4>
                    <p>Quick mood logging with emotion intensity tracking and trigger identification</p>
                  </div>
                </div>
                <div className="tracking-item">
                  <div className="tracking-icon weekly">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M3 3v18h18"/>
                      <path d="m19 9-5 5-4-4-3 3"/>
                    </svg>
                  </div>
                  <div className="tracking-content">
                    <h4>Weekly Analytics</h4>
                    <p>Comprehensive mood trends and pattern recognition with actionable insights</p>
                  </div>
                </div>
                <div className="tracking-item">
                  <div className="tracking-icon monthly">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M12 2v6.5l3 3L12 15l-3-3.5L12 8V2z"/>
                      <path d="M21 16V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z"/>
                    </svg>
                  </div>
                  <div className="tracking-content">
                    <h4>Monthly Reports</h4>
                    <p>Detailed progress analysis with personalized mental health recommendations</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="feature-image-placeholder">
              <div className="image-placeholder large">
                <span>Mood Calendar Dashboard Screenshot</span>
              </div>
            </div>
          </div>
        </div>

        {/* Getting Started Section */}
        <div className="getting-started">
          <h3>Ready to Begin Your Wellness Journey?</h3>
          <p>Start with any feature that feels comfortable to you. Whether it's a quick chat, voice conversation, or mood check-in, our platform adapts to your preferences and grows with your needs.</p>
          <div className="cta-buttons">
            <button className="cta-primary">Start Chatting Now</button>
            <button className="cta-secondary">Try Voice Chat</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
