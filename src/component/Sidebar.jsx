import React from "react";
import { Link } from "react-router-dom";
import "../styles/sidebar.css";

const Sidebar = () => {
  const role = localStorage.getItem("role");

  return (
    <div className="dashboard-sidebar">
      <h3>{role === "ADMIN" ? "Admin Panel" : "User Panel"}</h3>

      <ul>
        <li><Link to={role === "ADMIN" ? "/admin-dashboard" : "/user-dashboard"}>📚 View Books</Link></li>

        {role === "ADMIN" && (
          <>
            <li><Link to="/add-book">➕ Add Book</Link></li>
            <li><Link to="/search-book">🔍 Search Book</Link></li>
            <li>👥 View Users</li>
            <li>⏱ Borrow Records</li>
          </>
        )}
      </ul>
    </div>
  );
};

export default Sidebar;
