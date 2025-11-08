import React from "react";
import { Link, useNavigate } from "react-router-dom";
//import "../App.css";

const Navbar = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };
  return (
    <nav className="navbar">
      <div className="navbar-title">Library System</div>

      <div className="nav-links">
        {/* Show Register/Login only when user is not logged in */}
        {!username ? (
          <>
            <Link to="/register">Register</Link>
            <Link to="/login">Login</Link>
          </>
        ) : (
          <>
            {/* Optional Dashboard Shortcut */}
            {role === "ADMIN" ? (
              <Link to="/admin-dashboard">Dashboard</Link>
            ) : (
              <Link to="/user-dashboard">Dashboard</Link>
            )}
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
