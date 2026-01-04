import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./component/Register";
import Login from "./component/Login";
import Navbar from "./component/Navbar";
import AdminDashboard from "./component/AdminDashboard";
import UserDashboard from "./component/UserDashboard";
import AddBook from "./component/AddBook";
import SearchBook from "./component/SearchBook";
import "./App.css";


function App() {
  return (
    <Router>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
           <Route path="/user-dashboard" element={<UserDashboard />} />
           <Route path="/add-book" element={<AddBook />} />
           <Route path="/search-book" element={<SearchBook />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
