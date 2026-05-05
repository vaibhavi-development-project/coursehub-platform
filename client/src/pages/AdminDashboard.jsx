import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminDashboard({ user }) {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const API_URL = process.env.REACT_APP_API_URL;

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/admin-login');
      return;
    }

    fetchDashboardData();
  }, [user, navigate]);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL.replace('/api', '')}/api/admin/dashboard`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch dashboard data');
      }

      const data = await response.json();
      setDashboardData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="container"><div className="spinner"></div></div>;
  if (error) return <div className="container"><div className="alert alert-error">{error}</div></div>;
  if (!dashboardData) return <div className="container"><p>No data available</p></div>;

  const { stats, topCourses, recentStudents } = dashboardData;

  return (
    <div className="container">
      <div className="card" style={{ marginBottom: '30px' }}>
        <h1>Admin Dashboard</h1>
        <p style={{ color: '#666', marginTop: '10px' }}>Welcome, {user.username}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div className="card" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '30px' }}>
          <h3 style={{ margin: '0 0 10px 0', opacity: 0.8 }}>Total Students</h3>
          <h2 style={{ margin: '0', fontSize: '36px' }}>{stats.totalStudents}</h2>
        </div>

        <div className="card" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white', padding: '30px' }}>
          <h3 style={{ margin: '0 0 10px 0', opacity: 0.8 }}>Total Courses</h3>
          <h2 style={{ margin: '0', fontSize: '36px' }}>{stats.totalCourses}</h2>
        </div>

        <div className="card" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white', padding: '30px' }}>
          <h3 style={{ margin: '0 0 10px 0', opacity: 0.8 }}>Enrollments</h3>
          <h2 style={{ margin: '0', fontSize: '36px' }}>{stats.totalEnrollments}</h2>
        </div>

        <div className="card" style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: 'white', padding: '30px' }}>
          <h3 style={{ margin: '0 0 10px 0', opacity: 0.8 }}>Active Students</h3>
          <h2 style={{ margin: '0', fontSize: '36px' }}>{stats.activeStudents}</h2>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '30px' }}>
        <h2>Top Courses by Enrollment</h2>
        {topCourses && topCourses.length > 0 ? (
          <table className="table" style={{ marginTop: '20px' }}>
            <thead>
              <tr>
                <th>Course Code</th>
                <th>Course Name</th>
                <th>Enrolled</th>
                <th>Capacity</th>
                <th>Fill Rate</th>
              </tr>
            </thead>
            <tbody>
              {topCourses.map((course, index) => (
                <tr key={index}>
                  <td><strong>{course.courseCode}</strong></td>
                  <td>{course.courseName}</td>
                  <td>{course.enrolled}</td>
                  <td>{course.capacity}</td>
                  <td>{course.percentage}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No courses yet</p>
        )}
      </div>

      <div className="card">
        <h2>Recent Student Registrations</h2>
        {recentStudents && recentStudents.length > 0 ? (
          <table className="table" style={{ marginTop: '20px' }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Registration #</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentStudents.map((student) => (
                <tr key={student._id}>
                  <td>{student.firstName} {student.lastName}</td>
                  <td>{student.email}</td>
                  <td><strong>{student.registrationNumber}</strong></td>
                  <td>{new Date(student.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No students yet</p>
        )}
      </div>

      <div style={{ marginTop: '30px', display: 'flex', gap: '10px', flexWrap: 'wrap',marginBottom: '30px' }}>
        <a href="/add-course" className="button button-primary"  style={{ textDecoration: "none" }}>➕ Add Course</a>
        <a href="/manage-courses" className="button button-primary"  style={{ textDecoration: "none" }}>📚 Manage Courses</a>
        <a href="/manage-students" className="button button-primary"  style={{ textDecoration: "none" }}>👥 Manage Students</a>
      </div>
    </div>
  );
}

export default AdminDashboard;