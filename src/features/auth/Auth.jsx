import React, { useState } from "react";
import ClientSignupForm from "./ClientSignupForm";
import WorkerSignupForm from "./WorkerSignupForm";
import LoginForm from "./LoginForm";
import "./auth.css";

const Auth = () => {
  const [role, setRole] = useState("client");     // 'client' or 'worker'
  const [authMode, setAuthMode] = useState("login"); // 'login' or 'signup'

  const handleRoleToggle = (selectedRole) => setRole(selectedRole);
  const handleModeToggle = (mode) => setAuthMode(mode);

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Welcome to Crew-Z</h1>

        <div className="toggle-group">
          <button
            className={`toggle-button ${role === "client" ? "active" : ""}`}
            onClick={() => handleRoleToggle("client")}
          >
            Client
          </button>
          <button
            className={`toggle-button ${role === "worker" ? "active" : ""}`}
            onClick={() => handleRoleToggle("worker")}
          >
            Worker
          </button>
        </div>

        <div className="toggle-group secondary-toggle">
          <button
            className={`toggle-button ${authMode === "login" ? "active" : ""}`}
            onClick={() => handleModeToggle("login")}
          >
            Login
          </button>
          <button
            className={`toggle-button ${authMode === "signup" ? "active" : ""}`}
            onClick={() => handleModeToggle("signup")}
          >
            Sign Up
          </button>
        </div>

        <div className="form-wrapper">
          {authMode === "login" ? (
            <LoginForm role={role} />
          ) : role === "client" ? (
            <ClientSignupForm />
          ) : (
            <WorkerSignupForm />
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;
