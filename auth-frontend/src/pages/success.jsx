import React from "react";
import { useNavigate } from "react-router-dom";

const Success = () => {
  const navigate = useNavigate();
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Login Successful!</h2>
      <p>Welcome to your dashboard.</p>
      <button onClick={() => navigate("/")} style={{ padding: "10px 20px", marginTop: "20px" }}>
        Go Home
      </button>
    </div>
  );
};

export default Success;



