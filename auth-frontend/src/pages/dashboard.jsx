import React from "react";

const Dashboard = () => {
  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
    color: "#fff",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: "20px",
    boxSizing: "border-box",
  };

  const cardStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    padding: "40px",
    borderRadius: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
    textAlign: "center",
    backdropFilter: "blur(10px)",
  };

  const headingStyle = {
    fontSize: "2.5rem",
    marginBottom: "15px",
  };

  const paragraphStyle = {
    fontSize: "1.2rem",
    opacity: 0.9,
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={headingStyle}>Dashboard</h2>
        <p style={paragraphStyle}>Welcome! You are logged in.</p>
      </div>
    </div>
  );
};

export default Dashboard;
