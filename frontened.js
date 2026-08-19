import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ isAuthenticated, user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo">AWKGTS&E</span>
        </Link>

        <div className="nav-menu">
          {isAuthenticated ? (
            <>
              <span className="nav-user">Welcome, {user?.name}</span>
              <span className="nav-role">({user?.role})</span>
              {user?.role === 'user' && (
                <Link to="/user-dashboard" className="nav-link">Dashboard</Link>
              )}
              {user?.role === 'admin' && (
                <Link to="/admin-dashboard" className="nav-link">Dashboard</Link>
              )}
              {user?.role === 'owner' && (
                <Link to="/owner-dashboard" className="nav-link">Dashboard</Link>
              )}
              <button onClick={handleLogout} className="nav-btn logout-btn">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="nav-link">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;