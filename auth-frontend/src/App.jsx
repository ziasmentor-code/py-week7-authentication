// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register";
import Success from "./pages/success";
import Users from "./pages/users";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />          {/* Login page */}
        <Route path="/login" element={<Login />} />    {/* Optional alias for login */}
        <Route path="/register" element={<Register />} /> {/* Registration page */}
        <Route path="/success" element={<Success />} />    {/* Success page after registration */}
        <Route path="/users" element={<Users />} />        {/* List of users */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
