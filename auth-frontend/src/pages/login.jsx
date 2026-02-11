import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/users/login/",  // login endpoint
        formData,
        { headers: { "Content-Type": "application/json" } }
      );

      // Save token if using JWT, else skip
      // localStorage.setItem("access_token", response.data.access);

      setMessage("Login successful! Redirecting...");
      setTimeout(() => navigate("/success"), 1000);  // redirect after login
    } catch (error) {
      console.error(error.response?.data || error.message);
      setMessage(
        error.response?.data?.error ||
          JSON.stringify(error.response?.data) ||
          "Login failed."
      );
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minHeight: "100vh", justifyContent: "center", backgroundColor: "#f5f5f5" }}>
      <h2>Login</h2>
      {message && <p style={{ color: message.includes("successful") ? "green" : "red" }}>{message}</p>}

      <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "10px", width: "300px" }}>
        <input type="text" name="username" placeholder="Username" value={formData.username} onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
        <button type="submit" style={{ padding: "12px", backgroundColor: "#4CAF50", color: "white", fontWeight: "bold", border: "none", borderRadius: "5px", cursor: "pointer", fontSize: "16px" }}>Login</button>
      </form>

      <p style={{ marginTop: "10px" }}>
        Don't have an account? <span style={{ color: "blue", cursor: "pointer" }} onClick={() => navigate("/register")}>Register here</span>
      </p>
    </div>
  );
};

export default Login;
