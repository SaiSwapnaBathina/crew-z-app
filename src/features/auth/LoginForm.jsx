import React, { useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import "./auth.css";

const LoginForm = ({ role }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };


  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setError("");
  //   console.log(formData);
  //   try {
  //     const res = await axiosInstance.post("/auth/login", {
  //       ...formData,
  //       role
  //     });

  //     const { token, user } = res.data;
  //     console.log(token);
  //     console.log(user);
  //     // Store token & role
  //     localStorage.setItem("token", token);
  //     localStorage.setItem("role", user.role);
  //     localStorage.setItem("userId", user._id);

  //     // Redirect
  //     if (user.role === "client") {
  //       navigate("/client/dashboard");
  //     } else {
  //       navigate("/worker/dashboard");
  //     }
  //   } catch (err) {
  //     setError(err.response?.data?.error || "Login failed. Try again.");
  //   }
  // };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
  
    try {
      const res = await axiosInstance.post("/auth/login", {
        ...formData,
        role,
      });
  
      const { token, id, name, role: userRole } = res.data;
  
      console.log("Token:", token);
      console.log("User ID:", id);
      console.log("Name:", name);
      console.log("Role:", userRole);
  
      // Store in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("userId", id);
      localStorage.setItem("role", userRole);
      localStorage.setItem("name", name);
  
      // Redirect
      if (userRole === "client") {
        navigate("/client/find-workers");
      } else {
        navigate("/worker/find-jobs");
      }
  
    } catch (err) {
      setError(err.response?.data?.error || "Login failed. Try again.");
    }
  };

  
  return (
    <form onSubmit={handleSubmit} className="auth-form">
      {error && <p className="auth-error">{error}</p>}

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        required
      />

      <button type="submit" className="auth-submit">
        Login as {role}
      </button>
    </form>
  );
};

export default LoginForm;
