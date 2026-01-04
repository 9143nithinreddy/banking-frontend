import React from "react";
import { Link } from "react-router-dom";
import ViewBooks from "./ViewBooks";
import "../styles/dashboard.css";

const AdminDashboard = () => {
  const username = localStorage.getItem("username");

  return (
    <div className="dashboard-page">
      
      {/* Left Navigation */}
      <div className="dashboard-sidebar">
        <h3>Admin Panel</h3>
        <ul>
          <li><Link to="/add-book">➕ Add Book</Link></li>
          <li><Link to="/search-book">🔍 Search Book</Link></li>
          <li><Link to="/admin-dashboard">📚 View Books</Link></li>
          <li>👥 View Users</li>
          <li>⏱ Borrow Records</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        <h2>Welcome, Admin {username}</h2>
        <p>This is your admin dashboard.</p>

        {/* Shared Component */}
        <ViewBooks />
      </div>

    </div>
  );
};

export default AdminDashboard;
