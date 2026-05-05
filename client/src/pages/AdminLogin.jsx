import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function AdminLogin({ setIsLoggedIn, setUser }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const API_URL = process.env.REACT_APP_API_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL.replace('/api', '')}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Login failed');
      }

      const data = await response.json();
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify({ ...data.admin, role: 'admin' }));
      setIsLoggedIn(true);
      setUser({ ...data.admin, role: 'admin' });
      navigate('/admin-dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '450px', margin: '50px auto', padding: '40px' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{ fontSize: '48px', margin: '0 0 10px 0' }}>🔐</h1>
          <h2 style={{ color: '#ff9800', margin: '10px 0' }}>Admin Login</h2>
          <p style={{ color: '#666', fontSize: '14px' }}>Enter your credentials to access admin panel</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>👤 Username</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter username" required />
          </div>

          <div className="form-group">
            <label>🔑 Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" required />
          </div>

          <button type="submit" className="button button-primary" disabled={loading} style={{ width: '100%' }}>
            {loading ? 'Logging in...' : 'Admin Login'}
          </button>
        </form>

        <p style={{ marginTop: '20px', textAlign: 'center' }}>
          Student? <Link to="/login">Student Login</Link>
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;