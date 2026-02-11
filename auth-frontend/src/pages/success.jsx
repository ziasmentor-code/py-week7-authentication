import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@300;400;500&display=swap');

  .success-page {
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

  .success-page::before {
    content: '';
    position: absolute;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(34, 197, 94, 0.1) 0%, transparent 70%);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
    animation: glowPulse 3s ease-in-out infinite;
  }

  @keyframes glowPulse {
    0%, 100% { opacity: 0.6; transform: translate(-50%, -50%) scale(1); }
    50%       { opacity: 1;   transform: translate(-50%, -50%) scale(1.1); }
  }

  .success-card {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(20px);
    border-radius: 24px;
    padding: 56px 48px;
    width: 100%;
    max-width: 440px;
    position: relative;
    text-align: center;
    animation: fadeUp 0.6s ease forwards;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .success-card::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 24px;
    padding: 1px;
    background: linear-gradient(135deg, rgba(34,197,94,0.5), transparent 50%, rgba(99,57,255,0.3));
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }

  .success-icon-wrapper {
    position: relative;
    width: 80px;
    height: 80px;
    margin: 0 auto 32px;
  }

  .success-icon-ring {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid rgba(34, 197, 94, 0.3);
    animation: ringExpand 1.5s ease-out forwards;
  }

  .success-icon-ring:nth-child(2) {
    animation-delay: 0.3s;
    border-color: rgba(34, 197, 94, 0.15);
  }

  @keyframes ringExpand {
    from { transform: scale(0.6); opacity: 0; }
    to   { transform: scale(1.4); opacity: 1; }
  }

  .success-icon-circle {
    position: absolute;
    inset: 8px;
    background: rgba(34, 197, 94, 0.12);
    border: 1px solid rgba(34, 197, 94, 0.4);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  }

  @keyframes popIn {
    from { transform: scale(0); opacity: 0; }
    to   { transform: scale(1); opacity: 1; }
  }

  .success-checkmark {
    font-size: 26px;
    animation: checkPop 0.4s 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }

  @keyframes checkPop {
    from { transform: scale(0) rotate(-20deg); }
    to   { transform: scale(1) rotate(0deg); }
  }

  .success-eyebrow {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: rgba(34, 197, 94, 0.9);
    margin-bottom: 12px;
    animation: fadeUp 0.5s 0.2s ease both;
  }

  .success-title {
    font-family: 'Playfair Display', serif;
    font-size: 36px;
    font-weight: 700;
    color: #f0eeff;
    line-height: 1.2;
    margin-bottom: 12px;
    animation: fadeUp 0.5s 0.3s ease both;
  }

  .success-subtitle {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.35);
    font-weight: 300;
    margin-bottom: 40px;
    line-height: 1.6;
    animation: fadeUp 0.5s 0.4s ease both;
  }

  .success-stats {
    display: flex;
    gap: 1px;
    background: rgba(255,255,255,0.06);
    border-radius: 14px;
    overflow: hidden;
    margin-bottom: 32px;
    animation: fadeUp 0.5s 0.5s ease both;
  }

  .stat-item {
    flex: 1;
    padding: 16px 12px;
    background: rgba(255,255,255,0.02);
    text-align: center;
  }

  .stat-value {
    font-size: 20px;
    font-weight: 600;
    color: #f0eeff;
    display: block;
  }

  .stat-label {
    font-size: 11px;
    color: rgba(255,255,255,0.3);
    letter-spacing: 0.5px;
    margin-top: 2px;
    display: block;
  }

  .home-btn {
    width: 100%;
    padding: 15px;
    background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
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
    animation: fadeUp 0.5s 0.6s ease both;
  }

  .home-btn::before {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(255,255,255,0.12);
    opacity: 0;
    transition: opacity 0.2s ease;
  }

  .home-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(34, 197, 94, 0.35);
  }

  .home-btn:hover::before { opacity: 1; }
  .home-btn:active { transform: translateY(0); }

  .confetti-dot {
    position: absolute;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    animation: confettiFall linear forwards;
    pointer-events: none;
  }

  @keyframes confettiFall {
    0%   { transform: translateY(-20px) rotate(0deg);   opacity: 1; }
    100% { transform: translateY(120px) rotate(360deg); opacity: 0; }
  }

  .countdown-bar {
    width: 100%;
    height: 3px;
    background: rgba(255,255,255,0.06);
    border-radius: 2px;
    margin-top: 20px;
    overflow: hidden;
    animation: fadeUp 0.5s 0.7s ease both;
  }

  .countdown-fill {
    height: 100%;
    background: linear-gradient(90deg, #22c55e, #16a34a);
    border-radius: 2px;
    animation: countdown 4s linear forwards;
  }

  @keyframes countdown {
    from { width: 100%; }
    to   { width: 0%; }
  }
`;

const CONFETTI_COLORS = ["#22c55e", "#a855f7", "#ff578c", "#6339ff", "#fbbf24"];

const Confetti = () => {
  const dots = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    duration: `${0.8 + Math.random() * 1.2}s`,
    delay: `${Math.random() * 0.8}s`,
    top: `${Math.random() * 40}%`,
  }));

  return (
    <>
      {dots.map((d) => (
        <div
          key={d.id}
          className="confetti-dot"
          style={{
            left: d.left,
            top: d.top,
            background: d.color,
            animationDuration: d.duration,
            animationDelay: d.delay,
          }}
        />
      ))}
    </>
  );
};

const Success = () => {
  const navigate = useNavigate();
  const [secondsLeft, setSecondsLeft] = useState(4);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(interval);
          navigate("/");
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [navigate]);

  return (
    <>
      <style>{styles}</style>
      <div className="success-page">
        <Confetti />
        <div className="success-card">

          <div className="success-icon-wrapper">
            <div className="success-icon-ring" />
            <div className="success-icon-ring" />
            <div className="success-icon-circle">
              <span className="success-checkmark">✓</span>
            </div>
          </div>

          <p className="success-eyebrow">Authenticated</p>
          <h1 className="success-title">You're In!</h1>
          <p className="success-subtitle">
            Login was successful. Welcome to your dashboard.<br />
            Redirecting in {secondsLeft}s...
          </p>

          <div className="success-stats">
            <div className="stat-item">
              <span className="stat-value">✓</span>
              <span className="stat-label">Verified</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">🔒</span>
              <span className="stat-label">Secure</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">⚡</span>
              <span className="stat-label">Active</span>
            </div>
          </div>

          <button className="home-btn" onClick={() => navigate("/")}>
            Go to Dashboard →
          </button>

          <div className="countdown-bar">
            <div className="countdown-fill" />
          </div>

        </div>
      </div>
    </>
  );
};

export default Success;


