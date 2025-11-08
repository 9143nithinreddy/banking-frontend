import React from "react";
import Sidebar from "./Sidebar";
import "../App.css";

const UserDashboard = () => {
  const username = localStorage.getItem("username");

  return (
    <div className="dashboard-page">
      <Sidebar />
      <div className="dashboard-content">
        <h2>Welcome, {username}</h2>
        <p>This is your user dashboard.</p>
      </div>
    </div>
  );
};

export default UserDashboard;
