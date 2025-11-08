import React from "react";
//import Sidebar from "./Sidebar";
//import "../App.css";

const AdminDashboard = () => {
  const username = localStorage.getItem("username");

  return (
    <div className="dashboard-page">
      <Sidebar />
      <div className="dashboard-content">
        <h2>Welcome, Admin {username}</h2>
        <p>This is your admin dashboard.</p>
        <div className="dashboard-options">
          <ul>
            <li>📚 Manage Books</li>
            <li>👥 View Users</li>
            <li>⏱ Borrow Records</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
