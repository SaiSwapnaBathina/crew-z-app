import React, { useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import "./auth.css";

const ClientSignupForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    name: "",
    email: "",
    password: "",
    phone: "",
    city: "",
    state: "",
    preferredCategories: [],
    notesForWorker: ""
  });

  const [categoryInput, setCategoryInput] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleAddCategory = () => {
    if (categoryInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        preferredCategories: [...prev.preferredCategories, categoryInput.trim()]
      }));
      setCategoryInput("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axiosInstance.post("/auth/register/client", {
        ...formData,
        address: {
          city: formData.city,
          state: formData.state,
        },
        role: "client",
      });

      const { token, user } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("role", user.role);
      localStorage.setItem("userId", user._id);

      navigate("/client/find-workers"); 

    } catch (err) {
      setError(err.response?.data?.error || "Signup failed");
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>Create Client Account</h2>
      {error && <p className="auth-error">{error}</p>}

      <input type="text" name="username" placeholder="Username" onChange={handleChange} required />
      <input type="text" name="name" placeholder="Full Name" onChange={handleChange} required />
      <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
      <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
      <input type="tel" name="phone" placeholder="Phone Number" onChange={handleChange} required />

      <input type="text" name="city" placeholder="City" onChange={handleChange} required />
      <input type="text" name="state" placeholder="State" onChange={handleChange} required />

      <div className="category-input-wrapper">
        <input
          type="text"
          placeholder="Add Preferred Category"
          value={categoryInput}
          onChange={(e) => setCategoryInput(e.target.value)}
        />
        <button type="button" onClick={handleAddCategory}>Add</button>
      </div>

      <div className="category-tags">
        {formData.preferredCategories.map((cat, i) => (
          <span key={i} className="category-tag">{cat}</span>
        ))}
      </div>

      <textarea
        name="notesForWorker"
        placeholder="Notes for Worker (optional)"
        onChange={handleChange}
      ></textarea>

      <button type="submit" className="auth-submit">Register as Client</button>
    </form>
  );
};

export default ClientSignupForm;
