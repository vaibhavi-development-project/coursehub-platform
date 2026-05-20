import React, { useState, useEffect } from 'react';

function CourseList({ isLoggedIn }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const API_URL = process.env.REACT_APP_API_URL;
 

  const fetchCourses = async () => {
    try {
      const response = await fetch(`${API_URL}/courses`);
      if (!response.ok) {
        throw new Error('Failed to fetch courses');
      }
      const data = await response.json();
      setCourses(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (courseId) => {
    if (!isLoggedIn) {
      alert('Please login to enroll in a course');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/courses/${courseId}/enroll`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Enrollment failed');
      }

      alert('Enrolled successfully!');
      fetchCourses();
    } catch (err) {
      alert(err.message);
    }
  };
useEffect(() => {
  fetchCourses();
  // eslint-disable-next-line
}, []);

  if (loading) {
    return <div className="container"><div className="spinner"></div></div>;
  }

  if (error) {
    return <div className="container"><div className="alert alert-error">{error}</div></div>;
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Available Courses</h2>
        {courses.length > 0 ? (
          <table className="table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Course Name</th>
                <th>Credits</th>
                <th>Instructor</th>
                <th>Capacity</th>
                <th>Enrolled</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr key={course._id}>
                  <td>{course.courseCode}</td>
                  <td>{course.courseName}</td>
                  <td>{course.credits}</td>
                  <td>{course.instructor}</td>
                  <td>{course.capacity}</td>
                  <td>{course.enrolledStudents?.length || 0}</td>
                  <td>
                    <button
                      onClick={() => handleEnroll(course._id)}
                      className="button button-primary"
                      style={{ padding: '5px 10px', fontSize: '12px' }}
                    >
                      Enroll
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No courses available</p>
        )}
      </div>
    </div>
  );
}
  
 
export default CourseList;