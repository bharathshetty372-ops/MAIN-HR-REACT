import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import HRDash from "./pages/HRDash.jsx";
import NotFound from "./pages/NotFound.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";

function App() {
  return (
    <div className="p-6">

      {/* Simple Navigation Bar (optional for dev) */}
      <nav style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/hrdash">Dashboard</Link>
        <Link to="/forgot-password">Forgot Password</Link>
      </nav>

      {/* Define all routes */}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/hrdash" element={<HRDash />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

    </div>
  );
}

export default App;
