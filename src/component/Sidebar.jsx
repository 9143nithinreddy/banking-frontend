import React from "react";
import { Link, useNavigate } from "react-router-dom";
//import "../App.css";

const Sidebar = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="sidebar">
      <h3>Welcome {username}</h3>

      {role === "ADMIN" ? (
        <ul>
          <li><Link to="/admin-dashboard">🏠 Dashboard</Link></li>
          <li><Link to="/manage-books">📚 Manage Books</Link></li>
          <li><Link to="/view-users">👥 View Users</Link></li>
          <li><Link to="/borrow-records">🕓 Borrow Records</Link></li>
        </ul>
      ) : (
        <ul>
          <li><Link to="/user-dashboard">🏠 Dashboard</Link></li>
          <li><Link to="/view-books">📖 View Books</Link></li>
          <li><Link to="/borrow-history">📜 Borrow History</Link></li>
        </ul>
      )}

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default Sidebar;
