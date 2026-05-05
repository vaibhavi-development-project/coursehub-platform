import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home({ isLoggedIn }) {
  const [activeStep, setActiveStep] = useState(null);

  const steps = [
    {
      id: 1,
      number: '1',
      title: 'Create Account',
      description: 'Sign up with your email and create a secure password',
      details: 'Fill in your personal information, create a strong password, and verify your email address to get started with your academic journey.',
      icon: '📝',
      actionButtons: !isLoggedIn ? [
        { text: '👤 Register Now', link: '/register', style: 'primary' }
      ] : [
        { text: '✅ Already Registered', link: '#', style: 'success', disabled: true }
      ]
    },
    {
      id: 2,
      number: '2',
      title: 'Browse Courses',
      description: 'Explore our extensive catalog of available courses',
      details: 'Scroll through hundreds of courses across different disciplines. Read detailed descriptions, check instructor information, view course schedules, capacity, and credits. Find the perfect courses for your learning goals!',
      icon: '🔍',
      actionButtons: [
        { text: '📚 Browse All Courses', link: '/courses', style: 'primary' },
        { text: '📊 View Course Details', link: '/courses', style: 'secondary' }
      ]
    },
    {
      id: 3,
      number: '3',
      title: 'Enroll in Courses',
      description: 'Click enroll to register for your chosen courses',
      details: 'Found a course you love? Click the Enroll button! You can enroll in multiple courses at once. Review the course details one more time before confirming your enrollment. Your courses will be added to your dashboard.',
      icon: '✅',
      actionButtons: isLoggedIn ? [
        { text: '✅ Enroll in Courses', link: '/courses', style: 'primary' },
        { text: '📋 View My Dashboard', link: '/dashboard', style: 'secondary' }
      ] : [
        { text: '🔐 Login to Enroll', link: '/login', style: 'primary' },
        { text: '📝 Register Account', link: '/register', style: 'secondary' }
      ]
    },
    {
      id: 4,
      number: '4',
      title: 'Learn & Succeed',
      description: 'Access course materials and track your progress',
      details: 'Once enrolled, visit your dashboard to see all your courses. Track your academic progress, view course information, instructor details, schedule, and manage your enrolled courses. Start your learning journey and succeed!',
      icon: '🎓',
      actionButtons: isLoggedIn ? [
        { text: '🎓 Go to Dashboard', link: '/dashboard', style: 'primary' },
        { text: '👤 View My Profile', link: '/profile', style: 'secondary' }
      ] : [
        { text: '🔐 Login Now', link: '/login', style: 'primary' },
        { text: '📝 Sign Up', link: '/register', style: 'secondary' }
      ]
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">CourseHub – Enroll. Learn. Grow.</h1>
          <p className="hero-subtitle">Manage your academic journey with ease</p>
          
          {!isLoggedIn ? (
            <div className="hero-buttons">
              <Link to="/register" className="btn btn-primary btn-large">
                🚀 Get Started
              </Link>
              <Link to="/login" className="btn btn-secondary btn-large">
                🔐 Sign In
              </Link>
            </div>
          ) : (
            <div className="hero-buttons">
              <Link to="/dashboard" className="btn btn-primary btn-large">
                📊 Go to Dashboard
              </Link>
              <Link to="/courses" className="btn btn-secondary btn-large">
                📚 Browse Courses
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Us?</h2>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3>Wide Course Selection</h3>
              <p>Access hundreds of courses across various disciplines and subjects to enhance your knowledge.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Expert Instructors</h3>
              <p>Learn from experienced and dedicated instructors who are passionate about teaching.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Track Progress</h3>
              <p>Monitor your academic progress with detailed statistics and course enrollment history.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Quick Registration</h3>
              <p>Register for courses in seconds with our streamlined and user-friendly platform.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure & Safe</h3>
              <p>Your data is protected with modern security measures and encrypted connections.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Flexible Learning</h3>
              <p>Study at your own pace with flexible course schedules that fit your lifestyle.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive How It Works Section */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">Click on each step to learn more and take action</p>
          
          <div className="interactive-steps">
            {steps.map((step, index) => (
              <div key={step.id}>
                {/* Step Card */}
                <div 
                  className={`step-card ${activeStep === step.id ? 'active' : ''}`}
                  onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}
                >
                  <div className="step-left">
                    <div className="step-number">{step.number}</div>
                    <div className="step-info">
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </div>
                  <div className="step-right">
                    <span className="step-icon">{step.icon}</span>
                    <span className="expand-icon">{activeStep === step.id ? '−' : '+'}</span>
                  </div>
                </div>

                {/* Expanded Details */}
                {activeStep === step.id && (
                  <div className="step-details">
                    <p className="details-text">{step.details}</p>
                    
                    {/* Action Buttons */}
                    <div className="action-buttons">
                      {step.actionButtons.map((btn, idx) => (
                        <Link 
                          key={idx}
                          to={btn.link} 
                          className={`btn btn-${btn.style} btn-medium`}
                          onClick={(e) => btn.disabled && e.preventDefault()}
                          style={btn.disabled ? { opacity: 0.6, cursor: 'default' } : {}}
                        >
                          {btn.text}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="step-connector"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Active Students</div>
            </div>

            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Available Courses</div>
            </div>

            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Success Rate</div>
            </div>

            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      {!isLoggedIn && (
        <section className="cta">
          <div className="cta-content">
            <h2>Ready to Start Your Journey?</h2>
            <p>Join thousands of students already learning with us</p>
            
            <div className="cta-buttons">
              <Link to="/register" className="btn btn-primary btn-large">
                📝 Register Now
              </Link>
              <Link to="/admin-login" className="btn btn-primary btn-large">
                🔐 Admin Portal
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Footer Info */}
      <section className="home-footer-info">
        <div className="container">
          <div className="info-grid">
            <div className="info-box">
              <h4>📞 Contact Us</h4>
              <p>Email: info@student-registration.com</p>
              <p>Phone: +1 (555) 123-4567</p>
            </div>

            <div className="info-box">
              <h4>🕐 Business Hours</h4>
              <p>Monday - Friday: 9AM - 6PM</p>
              <p>Saturday - Sunday: 10AM - 4PM</p>
            </div>

            <div className="info-box">
              <h4>📍 Location</h4>
              <p>Auburn University of Montgomery</p>
              <p>Montgomery,AL State 36117</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;