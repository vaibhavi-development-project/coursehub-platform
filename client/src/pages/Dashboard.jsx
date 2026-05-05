import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard({ user }) {
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const API_URL = process.env.REACT_APP_API_URL;

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    fetchStudentData();
  }, [user, navigate]);

  const fetchStudentData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/auth/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch student data');
      }

      const data = await response.json();
      setStudentData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container"><div className="spinner"></div></div>;
  }

  if (error) {
    return <div className="container"><div className="alert alert-error">{error}</div></div>;
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Dashboard</h2>
        {studentData && (
          <div>
            <div style={{ marginBottom: '30px' }}>
              <h3>Student Information</h3>
              <table className="table">
                <tbody>
                  <tr>
                    <td><strong>Name:</strong></td>
                    <td>{studentData.firstName} {studentData.lastName}</td>
                  </tr>
                  <tr>
                    <td><strong>Email:</strong></td>
                    <td>{studentData.email}</td>
                  </tr>
                  <tr>
                    <td><strong>Phone:</strong></td>
                    <td>{studentData.phone}</td>
                  </tr>
                  <tr>
                    <td><strong>Registration #:</strong></td>
                    <td>{studentData.registrationNumber}</td>
                  </tr>
                  <tr>
                    <td><strong>Status:</strong></td>
                    <td>{studentData.status}</td>
                  </tr>
                  <tr>
                    <td><strong>GPA:</strong></td>
                    <td>{studentData.gpa}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div>
              <h3>Enrolled Courses</h3>
              {studentData.enrolledCourses && studentData.enrolledCourses.length > 0 ? (
                <table className="table">
                  <thead>
                    <tr>
                      <th>Course Code</th>
                      <th>Course Name</th>
                      <th>Credits</th>
                      <th>Instructor</th>
                    </tr>
                  </thead>
                  <tbody>
                    {studentData.enrolledCourses.map((course) => (
                      <tr key={course._id}>
                        <td>{course.courseCode}</td>
                        <td>{course.courseName}</td>
                        <td>{course.credits}</td>
                        <td>{course.instructor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p>No courses enrolled yet</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;