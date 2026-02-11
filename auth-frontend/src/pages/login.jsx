import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@300;400;500&display=swap');

  .login-page {
    width: 100vw;
    min-height: 100vh;
    background: #0a0a0f;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'DM Sans', sans-serif;
    position: relative;
    overflow: hidden;
    padding: 40px 16px;
  }

  .login-page::before {
    content: '';
    position: absolute;
    width: 500px;
    height: 500px;
    background: radial-gradient(circle, rgba(255, 87, 140, 0.12) 0%, transparent 70%);
    top: -80px;
    left: -80px;
    pointer-events: none;
  }

  .login-page::after {
    content: '';
    position: absolute;
    width: 500px;
    height: 500px;
    background: radial-gradient(circle, rgba(99, 57, 255, 0.12) 0%, transparent 70%);
    bottom: -80px;
    right: -80px;
    pointer-events: none;
  }

  .login-card {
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

  .login-card::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 24px;
    padding: 1px;
    background: linear-gradient(135deg, rgba(255,87,140,0.4), transparent 50%, rgba(99,57,255,0.3));
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }

  .login-eyebrow {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: rgba(255, 87, 140, 0.9);
    margin-bottom: 12px;
  }

  .login-title {
    font-family: 'Playfair Display', serif;
    font-size: 36px;
    font-weight: 700;
    color: #f0eeff;
    line-height: 1.2;
    margin-bottom: 8px;
  }

  .login-subtitle {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.35);
    margin-bottom: 40px;
    font-weight: 300;
  }

  .form-group {
    margin-bottom: 20px;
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

  .input-icon-wrapper {
    position: relative;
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
    caret-color: #ff578c;
  }

  .form-input::placeholder {
    color: rgba(255, 255, 255, 0.2);
  }

  .form-input:focus {
    border-color: rgba(255, 87, 140, 0.6);
    background: rgba(255, 87, 140, 0.06);
    box-shadow: 0 0 0 4px rgba(255, 87, 140, 0.1);
  }

  .input-icon {
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
    color: rgba(255, 255, 255, 0.2);
    font-size: 16px;
    pointer-events: none;
  }

  .forgot-link {
    text-align: right;
    margin-top: 6px;
  }

  .forgot-link a {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.3);
    text-decoration: none;
    transition: color 0.2s;
  }

  .forgot-link a:hover {
    color: #ff8fab;
  }

  .submit-btn {
    width: 100%;
    margin-top: 8px;
    padding: 15px;
    background: linear-gradient(135deg, #ff578c 0%, #a855f7 100%);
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
    background: rgba(255, 255, 255, 0.12);
    opacity: 0;
    transition: opacity 0.2s ease;
  }

  .submit-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(255, 87, 140, 0.4);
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
    background: rgba(255, 255, 255, 0.08);
  }

  .divider-text {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.25);
    letter-spacing: 1px;
  }

  .register-link {
    text-align: center;
    font-size: 13.5px;
    color: rgba(255, 255, 255, 0.3);
  }

  .register-link a {
    color: #c084fc;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.2s;
  }

  .register-link a:hover {
    color: #e9d5ff;
  }

  .welcome-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(255, 87, 140, 0.1);
    border: 1px solid rgba(255, 87, 140, 0.2);
    border-radius: 100px;
    padding: 6px 14px;
    margin-bottom: 28px;
  }

  .welcome-badge-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #ff578c;
    box-shadow: 0 0 8px rgba(255, 87, 140, 0.8);
    animation: pulse 2s infinite;
  }

  .welcome-badge-text {
    font-size: 12px;
    color: rgba(255, 87, 140, 0.9);
    letter-spacing: 1px;
    font-weight: 500;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
  }
`;

const Login = () => {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/users/login/",
        formData,
        { headers: { "Content-Type": "application/json" } }
      );

      // localStorage.setItem("access_token", response.data.access);

      setMessage("Login successful! Redirecting...");
      setIsSuccess(true);
      setTimeout(() => navigate("/success"), 1000);
    } catch (error) {
      console.error(error.response?.data || error.message);
      setMessage(
        error.response?.data?.error ||
          JSON.stringify(error.response?.data) ||
          "Login failed."
      );
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="login-page">
        <div className="login-card">

          <div className="welcome-badge">
            <div className="welcome-badge-dot" />
            <span className="welcome-badge-text">SECURE LOGIN</span>
          </div>

          <p className="login-eyebrow">Welcome Back</p>
          <h1 className="login-title">Good to<br />See You.</h1>
          <p className="login-subtitle">
            Sign in to continue to your account.
          </p>

          <form onSubmit={handleLogin}>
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
                  required
                  autoComplete="username"
                />
                <span className="input-icon">@</span>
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
                  required
                  autoComplete="current-password"
                />
                <span className="input-icon">🔒</span>
              </div>
              <div className="forgot-link">
                <a href="/forgot-password">Forgot password?</a>
              </div>
            </div>

            <button className="submit-btn" type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign In →"}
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

          <p className="register-link">
            Don't have an account? <a href="/register">Create one</a>
          </p>

        </div>
      </div>
    </>
  );
};

export default Login;
