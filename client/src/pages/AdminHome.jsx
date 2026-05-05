import React from 'react';
import { Link } from 'react-router-dom';

function AdminHome({ user }) {
  const styles = `
    /* Admin Home Page */
    .admin-home {
      width: 100%;
    }

    /* Admin Hero Section */
    .admin-hero {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 80px 20px;
      text-align: center;
    }

    .admin-hero-content {
      max-width: 800px;
      margin: 0 auto;
    }

    .admin-title {
      font-size: 48px;
      font-weight: bold;
      margin-bottom: 15px;
    }

    .admin-subtitle {
      font-size: 24px;
      margin-bottom: 10px;
      opacity: 0.9;
    }

    .admin-description {
      font-size: 16px;
      opacity: 0.8;
    }

    /* Dashboard Cards Section */
    .dashboard-cards {
      padding: 60px 20px;
      background-color: #f5f7fa;
    }

    .cards-container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 25px;
    }

    .dashboard-card {
      background: white;
      border-radius: 12px;
      padding: 30px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
      transition: all 0.3s ease;
      text-decoration: none;
      color: inherit;
      border-left: 5px solid #667eea;
    }

    .dashboard-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 12px 30px rgba(102, 126, 234, 0.2);
      border-left-color: #764ba2;
    }

    .card-icon {
      font-size: 42px;
      margin-bottom: 15px;
    }

    .card-title {
      font-size: 20px;
      font-weight: bold;
      color: #333;
      margin-bottom: 10px;
    }

    .card-desc {
      font-size: 14px;
      color: #666;
      line-height: 1.6;
      margin-bottom: 20px;
    }

    .card-button {
      display: inline-block;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 10px 20px;
      border-radius: 6px;
      text-decoration: none;
      font-weight: bold;
      font-size: 13px;
      transition: all 0.3s ease;
    }

    .card-button:hover {
      transform: translateX(5px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
    }

    /* Section Title */
    .section-title {
      font-size: 32px;
      font-weight: bold;
      color: #333;
      margin-bottom: 40px;
      text-align: center;
    }

    /* Stats Section */
    .stats-section {
      padding: 60px 20px;
      background-color: white;
    }

    .stats-wrapper {
      max-width: 1200px;
      margin: 0 auto;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
    }

    .stat-box {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 30px;
      border-radius: 12px;
      text-align: center;
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.15);
    }

    .stat-icon {
      font-size: 40px;
      margin-bottom: 15px;
    }

    .stat-number {
      font-size: 32px;
      font-weight: bold;
      margin-bottom: 8px;
    }

    .stat-label {
      font-size: 14px;
      opacity: 0.9;
    }

    /* Overview Section */
    .overview-section {
      padding: 60px 20px;
      background-color: #f5f7fa;
    }

    .overview-wrapper {
      max-width: 1200px;
      margin: 0 auto;
    }

    .overview-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 25px;
    }

    .feature-card {
      background: white;
      padding: 25px;
      border-radius: 12px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
    }

    .feature-icon {
      font-size: 36px;
      margin-bottom: 15px;
    }

    .feature-title {
      font-size: 16px;
      font-weight: bold;
      color: #333;
      margin-bottom: 15px;
    }

    .feature-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .feature-list li {
      font-size: 13px;
      color: #666;
      padding: 8px 0;
      display: flex;
      align-items: center;
    }

    .feature-list li:before {
      content: "✓";
      color: #667eea;
      font-weight: bold;
      margin-right: 10px;
    }

    /* Container */
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .admin-title {
        font-size: 36px;
      }

      .admin-subtitle {
        font-size: 20px;
      }

      .section-title {
        font-size: 26px;
        margin-bottom: 30px;
      }

      .cards-grid,
      .stats-grid,
      .overview-grid {
        grid-template-columns: 1fr;
        gap: 15px;
      }

      .dashboard-card {
        padding: 20px;
      }

      .card-icon {
        font-size: 32px;
      }

      .card-title {
        font-size: 18px;
      }

      .stat-box {
        padding: 20px;
      }

      .stat-number {
        font-size: 28px;
      }
    }

    @media (max-width: 480px) {
      .admin-hero {
        padding: 50px 15px;
      }

      .admin-title {
        font-size: 28px;
        margin-bottom: 10px;
      }

      .admin-subtitle {
        font-size: 18px;
      }

      .dashboard-cards,
      .stats-section,
      .overview-section {
        padding: 40px 15px;
      }

      .cards-grid {
        gap: 15px;
      }

      .dashboard-card {
        padding: 20px;
        border-left: 4px solid #667eea;
      }

      .card-icon {
        font-size: 36px;
      }

      .card-title {
        font-size: 17px;
      }

      .card-desc {
        font-size: 13px;
      }
    }
  `;

  return (
    <>
      <style>{styles}</style>
      <div className="admin-home">
        {/* Admin Hero Section */}
        <section className="admin-hero">
          <div className="admin-hero-content">
            <h1 className="admin-title">Admin Control Panel</h1>
            <p className="admin-subtitle">Welcome back, {user?.username}!</p>
            <p className="admin-description">Manage your institution's courses and students efficiently</p>
          </div>
        </section>

        {/* Dashboard Cards Section */}
        <section className="dashboard-cards">
          <div className="cards-container">
            <h2 className="section-title">Quick Access</h2>
            
            <div className="cards-grid">
              <Link to="/add-course" className="dashboard-card">
                <div className="card-icon">➕</div>
                <h3 className="card-title">Add New Course</h3>
                <p className="card-desc">Create and configure a new course with details, schedule, and instructor information.</p>
                <span className="card-button">Add Course →</span>
              </Link>

              <Link to="/manage-courses" className="dashboard-card">
                <div className="card-icon">📚</div>
                <h3 className="card-title">Manage Courses</h3>
                <p className="card-desc">View all courses, edit details, monitor enrollments, and delete courses.</p>
                <span className="card-button">Manage →</span>
              </Link>

              <Link to="/manage-students" className="dashboard-card">
                <div className="card-icon">👥</div>
                <h3 className="card-title">Manage Students</h3>
                <p className="card-desc">View all enrolled students, manage their accounts, and handle enrollments.</p>
                <span className="card-button">Manage →</span>
              </Link>

              <Link to="/admin-dashboard" className="dashboard-card">
                <div className="card-icon">📊</div>
                <h3 className="card-title">View Analytics</h3>
                <p className="card-desc">Check system statistics, enrollment rates, and course popularity analytics.</p>
                <span className="card-button">Dashboard →</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section">
          <div className="stats-wrapper">
            <h2 className="section-title">Key Metrics</h2>
            
            <div className="stats-grid">
              <div className="stat-box">
                <div className="stat-icon">👥</div>
                <div className="stat-number">15+</div>
                <div className="stat-label">Active Students</div>
              </div>

              <div className="stat-box">
                <div className="stat-icon">📚</div>
                <div className="stat-number">10+</div>
                <div className="stat-label">Courses Available</div>
              </div>

              <div className="stat-box">
                <div className="stat-icon">✅</div>
                <div className="stat-number">100%</div>
                <div className="stat-label">Success Rate</div>
              </div>

              <div className="stat-box">
                <div className="stat-icon">⚡</div>
                <div className="stat-number">20+</div>
                <div className="stat-label">Total Enrollments</div>
              </div>
            </div>
          </div>
        </section>

        {/* System Overview */}
        <section className="overview-section">
          <div className="overview-wrapper">
            <h2 className="section-title">System Features</h2>
            
            <div className="overview-grid">
              <div className="feature-card">
                <div className="feature-icon">⚙️</div>
                <h3 className="feature-title">System Management</h3>
                <ul className="feature-list">
                  <li>Course Management</li>
                  <li>Student Management</li>
                  <li>Enrollment Tracking</li>
                  <li>User Administration</li>
                </ul>
              </div>

              <div className="feature-card">
                <div className="feature-icon">📊</div>
                <h3 className="feature-title">Analytics & Reports</h3>
                <ul className="feature-list">
                  <li>Enrollment Statistics</li>
                  <li>Course Popularity</li>
                  <li>Student Activity</li>
                  <li>System Health Monitoring</li>
                </ul>
              </div>

              <div className="feature-card">
                <div className="feature-icon">🔒</div>
                <h3 className="feature-title">Security</h3>
                <ul className="feature-list">
                  <li>Secure Admin Login</li>
                  <li>JWT Authentication</li>
                  <li>Data Encryption</li>
                  <li>Access Control</li>
                </ul>
              </div>

              <div className="feature-card">
                <div className="feature-icon">🎯</div>
                <h3 className="feature-title">Key Features</h3>
                <ul className="feature-list">
                  <li>Quick Course Setup</li>
                  <li>Easy Student Management</li>
                  <li>Course Scheduling</li>
                  <li>Real-time Updates</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default AdminHome;