import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@300;400;500&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  .register-page {
    min-height: 100vh;
    background: #0a0a0f;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'DM Sans', sans-serif;
    position: relative;
    overflow: hidden;
  }

  .register-page::before {
    content: '';
    position: absolute;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(99, 57, 255, 0.15) 0%, transparent 70%);
    top: -100px;
    right: -100px;
    pointer-events: none;
  }

  .register-page::after {
    content: '';
    position: absolute;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(255, 87, 140, 0.1) 0%, transparent 70%);
    bottom: -80px;
    left: -80px;
    pointer-events: none;
  }

  .register-card {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(20px);
    border-radius: 24px;
    padding: 52px 48px;
    width: 100%;
    max-width: 440px;
    position: relative;
    animation: fadeUp 0.6s ease forwards;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .register-card::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 24px;
    padding: 1px;
    background: linear-gradient(135deg, rgba(99,57,255,0.5), transparent 50%, rgba(255,87,140,0.3));
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }

  .register-eyebrow {
    font-family: 'DM Sans', sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: rgba(99, 57, 255, 0.9);
    margin-bottom: 12px;
  }

  .register-title {
    font-family: 'Playfair Display', serif;
    font-size: 36px;
    font-weight: 700;
    color: #f0eeff;
    line-height: 1.2;
    margin-bottom: 8px;
  }

  .register-subtitle {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.35);
    margin-bottom: 40px;
    font-weight: 300;
  }

  .form-group {
    margin-bottom: 20px;
    position: relative;
  }

  .form-label {
    display: block;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.45);
    margin-bottom: 8px;
  }

  .form-input {
    width: 100%;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    padding: 14px 18px;
    font-size: 15px;
    font-family: 'DM Sans', sans-serif;
    color: #f0eeff;
    outline: none;
    transition: all 0.25s ease;
    caret-color: #6339ff;
  }

  .form-input::placeholder {
    color: rgba(255, 255, 255, 0.2);
  }

  .form-input:focus {
    border-color: rgba(99, 57, 255, 0.6);
    background: rgba(99, 57, 255, 0.06);
    box-shadow: 0 0 0 4px rgba(99, 57, 255, 0.1);
  }

  .submit-btn {
    width: 100%;
    margin-top: 8px;
    padding: 15px;
    background: linear-gradient(135deg, #6339ff 0%, #a855f7 100%);
    border: none;
    border-radius: 12px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 500;
    color: #fff;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    letter-spacing: 0.5px;
  }

  .submit-btn::before {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(255,255,255,0.12);
    opacity: 0;
    transition: opacity 0.2s ease;
  }

  .submit-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(99, 57, 255, 0.4);
  }

  .submit-btn:hover::before {
    opacity: 1;
  }

  .submit-btn:active {
    transform: translateY(0);
  }

  .submit-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }

  .message-box {
    margin-top: 20px;
    padding: 12px 16px;
    border-radius: 10px;
    font-size: 13.5px;
    font-weight: 400;
    text-align: center;
    animation: fadeUp 0.3s ease;
  }

  .message-box.success {
    background: rgba(34, 197, 94, 0.1);
    border: 1px solid rgba(34, 197, 94, 0.25);
    color: #4ade80;
  }

  .message-box.error {
    background: rgba(255, 87, 140, 0.1);
    border: 1px solid rgba(255, 87, 140, 0.25);
    color: #ff8fab;
  }

  .divider {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 28px 0;
  }

  .divider-line {
    flex: 1;
    height: 1px;
    background: rgba(255,255,255,0.08);
  }

  .divider-text {
    font-size: 12px;
    color: rgba(255,255,255,0.25);
    letter-spacing: 1px;
  }

  .login-link {
    text-align: center;
    font-size: 13.5px;
    color: rgba(255,255,255,0.3);
  }

  .login-link a {
    color: #a78bfa;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.2s;
  }

  .login-link a:hover {
    color: #c4b5fd;
  }

  .input-icon-wrapper {
    position: relative;
  }

  .input-icon {
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
    color: rgba(255,255,255,0.2);
    font-size: 16px;
    pointer-events: none;
  }

  .dots {
    display: flex;
    gap: 6px;
    margin-bottom: 32px;
  }

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: rgba(255,255,255,0.12);
  }

  .dot.active {
    background: #6339ff;
    box-shadow: 0 0 8px rgba(99,57,255,0.6);
  }
`;

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!formData.username || !formData.email || !formData.password) {
      setMessage("All fields are required!");
      setIsSuccess(false);
      return;
    }
    setLoading(true);
    try {
      await axios.post(
        "http://127.0.0.1:8000/api/users/register/",
        formData,
        { headers: { "Content-Type": "application/json" } }
      );
      setMessage("Registration successful! Redirecting to login...");
      setIsSuccess(true);
      setTimeout(() => navigate("/login"), 1000); // <-- Redirect to login
    } catch (error) {
      console.error(error.response?.data || error.message);
      setMessage("Registration failed. Please try again.");
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="register-page">
        <div className="register-card">
          <div className="dots">
            <div className="dot active" />
            <div className="dot" />
            <div className="dot" />
          </div>

          <p className="register-eyebrow">Create Account</p>
          <h1 className="register-title">Welcome<br />Aboard.</h1>
          <p className="register-subtitle">
            Sign up to get started with your new account.
          </p>

          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label className="form-label" htmlFor="username">Username</label>
              <div className="input-icon-wrapper">
                <input
                  id="username"
                  className="form-input"
                  type="text"
                  name="username"
                  placeholder="your_username"
                  value={formData.username}
                  onChange={handleChange}
                  autoComplete="username"
                />
                <span className="input-icon">@</span>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">Email</label>
              <div className="input-icon-wrapper">
                <input
                  id="email"
                  className="form-input"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
                <span className="input-icon">✉</span>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <div className="input-icon-wrapper">
                <input
                  id="password"
                  className="form-input"
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                />
                <span className="input-icon">🔒</span>
              </div>
            </div>

            <button className="submit-btn" type="submit" disabled={loading}>
              {loading ? "Creating account..." : "Create Account →"}
            </button>
          </form>

          {message && (
            <div className={`message-box ${isSuccess ? "success" : "error"}`}>
              {message}
            </div>
          )}

          <div className="divider">
            <div className="divider-line" />
            <span className="divider-text">OR</span>
            <div className="divider-line" />
          </div>

          <p className="login-link">
            Already have an account? <a href="/login">Sign in</a>
          </p>
        </div>
      </div>
    </>
  );
};

export default Register;
