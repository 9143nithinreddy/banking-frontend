import React, { useState } from "react";
import { loginUser } from "../api/api";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";


const Login = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await loginUser(form);
      const response = res.data;

      setMessage(response);
      localStorage.setItem("username", form.username);

      // 🧭 Redirect based on role in message
      if (response.includes("ADMIN")) {
        localStorage.setItem("role", "ADMIN");
        navigate("/admin-dashboard");
      } else if (response.includes("USER")) {
        localStorage.setItem("role", "USER");
        navigate("/user-dashboard");
      }
    } catch (err) {
      setMessage("Error logging in");
    }
  };

  return (
    <div className="login-container">
      <h3>Login</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Login</button>
      </form>
      {message && <p>{message}</p>}
      <p>Don’t have an account? <a href="/register">Register</a></p>
    </div>
  );
};

export default Login;
