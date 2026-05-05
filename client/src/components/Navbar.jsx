import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar({ isLoggedIn, user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          📚 CourseHub 
        </Link>
        <div className="navbar-menu">
          <Link to="/" className="navbar-link">Home</Link>
          <Link to="/courses" className="navbar-link">Courses</Link>

          {!isLoggedIn ? (
            <>
              <Link to="/register" className="navbar-link">Register</Link>
              <Link to="/login" className="navbar-link navbar-login">Login</Link>
              <Link to="/admin-login" className="navbar-link navbar-admin">Admin</Link>
            </>
          ) : (
            <>
              {user?.role === 'student' || !user?.role ? (
                <>
                  <Link to="/dashboard" className="navbar-link">Dashboard</Link>
                  <Link to="/profile" className="navbar-link">Profile</Link>
                </>
              ) : user?.role === 'admin' ? (
                <>
                  <Link to="/admin-dashboard" className="navbar-link navbar-admin-active">Admin Dashboard</Link>
                  <Link to="/manage-courses" className="navbar-link">Manage Courses</Link>
                  <Link to="/manage-students" className="navbar-link">Manage Students</Link>
                </>
              ) : null}
              <button onClick={handleLogout} className="navbar-logout">Logout</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;