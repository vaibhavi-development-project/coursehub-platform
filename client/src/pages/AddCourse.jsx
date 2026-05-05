import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddCourse() {
  const [formData, setFormData] = useState({
    courseCode: '',
    courseName: '',
    description: '',
    credits: 3,
    instructor: '',
    semester: 'Fall 2024',
    capacity: 30,
    schedule: {
      days: ['Monday'],
      startTime: '09:00',
      endTime: '10:30',
      room: ''
    }
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const API_URL = process.env.REACT_APP_API_URL;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleScheduleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      schedule: {
        ...formData.schedule,
        [name]: value
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/courses`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create course');
      }

      alert('Course created successfully!');
      navigate('/manage-courses');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '700px', margin: '0 auto' }}>
        <h2>Add New Course</h2>
        
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Course Code *</label>
            <input
              type="text"
              name="courseCode"
              value={formData.courseCode}
              onChange={handleChange}
              placeholder="e.g., CS101"
              required
            />
          </div>

          <div className="form-group">
            <label>Course Name *</label>
            <input
              type="text"
              name="courseName"
              value={formData.courseName}
              onChange={handleChange}
              placeholder="e.g., Introduction to Computer Science"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Course description"
              rows="3"
            ></textarea>
          </div>

          <div className="form-group">
            <label>Credits (1-4) *</label>
            <input
              type="number"
              name="credits"
              value={formData.credits}
              onChange={handleChange}
              min="1"
              max="4"
              required
            />
          </div>

          <div className="form-group">
            <label>Instructor *</label>
            <input
              type="text"
              name="instructor"
              value={formData.instructor}
              onChange={handleChange}
              placeholder="e.g., Dr. Smith"
              required
            />
          </div>

          <div className="form-group">
            <label>Semester *</label>
            <input
              type="text"
              name="semester"
              value={formData.semester}
              onChange={handleChange}
              placeholder="e.g., Fall 2024"
              required
            />
          </div>

          <div className="form-group">
            <label>Capacity (Max Students) *</label>
            <input
              type="number"
              name="capacity"
              value={formData.capacity}
              onChange={handleChange}
              min="1"
              required
            />
          </div>

          <h3 style={{ marginTop: '30px', marginBottom: '20px' }}>Schedule</h3>

          <div className="form-group">
            <label>Room/Location *</label>
            <input
              type="text"
              name="room"
              value={formData.schedule.room}
              onChange={handleScheduleChange}
              placeholder="e.g., A101"
              required
            />
          </div>

          <div className="form-group">
            <label>Start Time *</label>
            <input
              type="time"
              name="startTime"
              value={formData.schedule.startTime}
              onChange={handleScheduleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>End Time *</label>
            <input
              type="time"
              name="endTime"
              value={formData.schedule.endTime}
              onChange={handleScheduleChange}
              required
            />
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '30px' }}>
            <button
              type="submit"
              className="button button-primary"
              disabled={loading}
              style={{ flex: 1 }}
            >
              {loading ? 'Creating Course...' : 'Create Course'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/manage-courses')}
              className="button button-danger"
              style={{ flex: 1 }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddCourse;