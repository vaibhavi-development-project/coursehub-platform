import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import AdminHome from './pages/AdminHome';
import Register from './pages/Register';
import Login from './pages/Login';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import Dashboard from './pages/Dashboard';
import CourseList from './pages/CourseList';
import AddCourse from './pages/AddCourse';
import ManageCourses from './pages/ManageCourses';
import ManageStudents from './pages/ManageStudents';
import StudentProfile from './pages/StudentProfile';

import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const token = localStorage.getItem('token');
      const userData = localStorage.getItem('user');
      
      if (token && userData) {
        setIsLoggedIn(true);
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Error loading user:', error);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setUser(null);
  };

  // Protected Admin Route
  const AdminRoute = ({ element }) => {
    if (loading) {
      return <div style={{ padding: '40px', textAlign: 'center' }}>Loading...</div>;
    }
    
    if (!isLoggedIn || user?.role !== 'admin') {
      return <Navigate to="/admin-login" replace />;
    }
    
    return element;
  };

  // Protected Student Route
  const StudentRoute = ({ element }) => {
    if (loading) {
      return <div style={{ padding: '40px', textAlign: 'center' }}>Loading...</div>;
    }
    
    if (!isLoggedIn || user?.role === 'admin') {
      return <Navigate to="/login" replace />;
    }
    
    return element;
  };

  return (
    <BrowserRouter>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar 
          isLoggedIn={isLoggedIn} 
          user={user} 
          onLogout={handleLogout} 
        />
        
        <main style={{ flex: 1 }}>
          <Routes>
            {/* Home Route - Dynamic based on user role */}
            <Route 
              path="/" 
              element={
                loading ? (
                  <div style={{ padding: '40px', textAlign: 'center' }}>Loading...</div>
                ) : isLoggedIn && user?.role === 'admin' ? (
                  <AdminHome user={user} />
                ) : (
                  <Home isLoggedIn={isLoggedIn} />
                )
              } 
            />
            
            {/* Auth Routes - No Protection */}
            <Route 
              path="/register" 
              element={<Register setIsLoggedIn={setIsLoggedIn} setUser={setUser} />} 
            />
            <Route 
              path="/login" 
              element={<Login setIsLoggedIn={setIsLoggedIn} setUser={setUser} />} 
            />
            <Route 
              path="/admin-login" 
              element={<AdminLogin setIsLoggedIn={setIsLoggedIn} setUser={setUser} />} 
            />

            {/* Admin Routes - PROTECTED */}
            <Route 
              path="/admin-home" 
              element={<AdminRoute element={<AdminHome user={user} />} />} 
            />
            <Route 
              path="/admin-dashboard" 
              element={<AdminRoute element={<AdminDashboard user={user} />} />} 
            />
            <Route 
              path="/add-course" 
              element={<AdminRoute element={<AddCourse />} />} 
            />
            <Route 
              path="/manage-courses" 
              element={<AdminRoute element={<ManageCourses />} />} 
            />
            <Route 
              path="/manage-students" 
              element={<AdminRoute element={<ManageStudents />} />} 
            />

            {/* Student Routes - PROTECTED */}
            <Route 
              path="/dashboard" 
              element={<StudentRoute element={<Dashboard user={user} />} />} 
            />
            <Route path="/courses" element={<CourseList isLoggedIn={isLoggedIn} />} />
            <Route 
              path="/profile" 
              element={<StudentRoute element={<StudentProfile user={user} />} />} 
            />

            {/* Catch All */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;