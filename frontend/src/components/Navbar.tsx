import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { notificationService } from '../services/notificationService';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (isAuthenticated) {
      notificationService.getUnreadCount()
        .then(setUnreadCount)
        .catch(() => {});
    }
  }, [isAuthenticated]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          eLibrary
        </Link>

        <div className="navbar-links">
          <Link to="/books" className="navbar-link">Browse Books</Link>

          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="navbar-link">Dashboard</Link>
              <Link to="/notifications" className="navbar-link notifications-link">
                Notifications
                {unreadCount > 0 && <span className="badge badge-danger">{unreadCount}</span>}
              </Link>
              <div className="navbar-user">
                <span className="user-name">{user?.firstName} {user?.lastName}</span>
                <span className="user-role badge badge-info">{user?.role}</span>
              </div>
              <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-link">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;