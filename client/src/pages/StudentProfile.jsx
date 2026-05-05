import React, { useState, useEffect } from 'react';

function StudentProfile({ user }) {
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const API_URL = process.env.REACT_APP_API_URL;

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/auth/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch profile');
      }

      const data = await response.json();
      setProfile(data);
      setFormData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/auth/me`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          phone: formData.phone
        })
      });

      if (!response.ok) {
        throw new Error('Update failed');
      }

      const data = await response.json();
      setProfile(data);
      setIsEditing(false);
      alert('Profile updated successfully!');
    } catch (err) {
      setError(err.message);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="container"><div className="spinner"></div></div>;

  if (error) return <div className="container"><div className="alert alert-error">{error}</div></div>;

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2>Student Profile</h2>

        {profile && !isEditing ? (
          <div>
            <div style={{ marginTop: '20px' }}>
              <div style={{ marginBottom: '15px', padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '4px' }}>
                <p style={{ margin: '0 0 5px 0' }}><strong>First Name:</strong></p>
                <p style={{ margin: '0', color: '#333' }}>{profile.firstName}</p>
              </div>

              <div style={{ marginBottom: '15px', padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '4px' }}>
                <p style={{ margin: '0 0 5px 0' }}><strong>Last Name:</strong></p>
                <p style={{ margin: '0', color: '#333' }}>{profile.lastName}</p>
              </div>

              <div style={{ marginBottom: '15px', padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '4px' }}>
                <p style={{ margin: '0 0 5px 0' }}><strong>Email:</strong></p>
                <p style={{ margin: '0', color: '#333' }}>{profile.email}</p>
              </div>

              <div style={{ marginBottom: '15px', padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '4px' }}>
                <p style={{ margin: '0 0 5px 0' }}><strong>Phone:</strong></p>
                <p style={{ margin: '0', color: '#333' }}>{profile.phone || 'Not provided'}</p>
              </div>

              <div style={{ marginBottom: '15px', padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '4px' }}>
                <p style={{ margin: '0 0 5px 0' }}><strong>Gender:</strong></p>
                <p style={{ margin: '0', color: '#333' }}>{profile.gender || 'Not provided'}</p>
              </div>

              <div style={{ marginBottom: '15px', padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '4px' }}>
                <p style={{ margin: '0 0 5px 0' }}><strong>Registration Number:</strong></p>
                <p style={{ margin: '0', color: '#333' }}>{profile.registrationNumber}</p>
              </div>

              <div style={{ marginBottom: '15px', padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '4px' }}>
                <p style={{ margin: '0 0 5px 0' }}><strong>Status:</strong></p>
                <p style={{ margin: '0', color: '#333' }}>{profile.status || 'Active'}</p>
              </div>

              <div style={{ marginBottom: '15px', padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '4px' }}>
                <p style={{ margin: '0 0 5px 0' }}><strong>GPA:</strong></p>
                <p style={{ margin: '0', color: '#333' }}>{profile.gpa || '0'}</p>
              </div>
            </div>

            <button
              onClick={() => setIsEditing(true)}
              className="button button-primary"
              style={{ marginTop: '20px', width: '100%' }}
            >
              ✏️ Edit Profile
            </button>
          </div>
        ) : profile && isEditing ? (
          <form>
            <div className="form-group">
              <label>First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName || ''}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName || ''}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email (Read-only)</label>
              <input
                type="email"
                value={formData.email || ''}
                disabled
                style={{ backgroundColor: '#f0f0f0', cursor: 'not-allowed' }}
              />
            </div>

            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone || ''}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Gender (Read-only)</label>
              <input
                type="text"
                value={formData.gender || ''}
                disabled
                style={{ backgroundColor: '#f0f0f0', cursor: 'not-allowed' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button
                type="button"
                onClick={handleUpdate}
                className="button button-primary"
                disabled={loading}
                style={{ flex: 1 }}
              >
                {loading ? '💾 Saving...' : '💾 Save Changes'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setFormData(profile);
                }}
                className="button button-danger"
                style={{ flex: 1 }}
              >
                ❌ Cancel
              </button>
            </div>
          </form>
        ) : null}
      </div>
    </div>
  );
}

export default StudentProfile;