import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!formData.username || !formData.email || !formData.password) {
      setMessage("All fields are required!");
      return;
    }

    try {
      await axios.post("http://127.0.0.1:8000/api/users/register/", formData, {
        headers: { "Content-Type": "application/json" },
      });
      setMessage("Registration successful! Redirecting...");
      setTimeout(() => navigate("/success"), 1000);
    } catch (error) {
      console.error(error.response?.data || error.message);
      setMessage("Registration failed!");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minHeight: "100vh", justifyContent: "center", backgroundColor: "#f5f5f5" }}>
      <h2>Register</h2>
      {message && <p style={{ color: message.includes("successful") ? "green" : "red" }}>{message}</p>}

      <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: "10px", width: "300px" }}>
        <input type="text" name="username" placeholder="Username" value={formData.username} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
        <button type="submit" style={{ padding: "12px", backgroundColor: "#4CAF50", color: "white", fontWeight: "bold", border: "none", borderRadius: "5px", cursor: "pointer", fontSize: "16px" }}>
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;

