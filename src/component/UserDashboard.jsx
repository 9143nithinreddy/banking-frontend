import React from "react";
import Sidebar from "./Sidebar";
import ViewBooks from "./ViewBooks";
import "../styles/dashboard.css";

const UserDashboard = () => {
  return (
    <div className="dashboard-page">
      <Sidebar />
      <div className="dashboard-content">
        <h2>User Dashboard</h2>
        <ViewBooks />
      </div>
    </div>
  );
};

export default UserDashboard;
