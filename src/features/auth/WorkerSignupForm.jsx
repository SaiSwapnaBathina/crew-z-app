import React, { useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import "./auth.css";

const WorkerSignupForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    name: "",
    email: "",
    password: "",
    phone: "",
    location: "",
    bio: "",
    skills: [],
    experienceYears: 0,
    hourlyRate: 0,
    field: "Home Service",
    languages: ["English"],
  });

  const [skillInput, setSkillInput] = useState("");
  const [error, setError] = useState("");

  const availabilityDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const timeSlots = ["Morning", "Afternoon", "Evening"];

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleAddSkill = () => {
    if (skillInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        skills: [...prev.skills, skillInput.trim()],
      }));
      setSkillInput("");
    }
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setError("");

  //   try {
  //     console.log("Form Data:", {
  //       ...formData,
  //       availability: {
  //         days: availabilityDays,
  //         timeSlots: timeSlots,
  //       },
  //       role: "worker",
  //     });
      
  //     const res = await axios.post("/auth/register/worker", {
  //       ...formData,
  //       availability: {
  //         days: availabilityDays,
  //         timeSlots: timeSlots,
  //       },
  //       role: "worker",
  //     });

  //     const { token, user } = res.data;

  //     localStorage.setItem("token", token);
  //     localStorage.setItem("role", user.role);
  //     localStorage.setItem("userId", user._id);

  //     navigate("/worker/find-jobs");
  //   } catch (err) {
  //     setError(err.response?.data?.error || "Signup failed");
  //   }
  // };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
  
    try {
      const res = await axiosInstance.post("/auth/register/worker", {
        ...formData,
        experienceYears: Number(formData.experienceYears),
        hourlyRate: Number(formData.hourlyRate),
        availability: {
          days: availabilityDays,
          timeSlots: timeSlots,
        },
        role: "worker",
      });
  
      const { token, user } = res.data;
  
      localStorage.setItem("token", token);
      localStorage.setItem("role", user.role);
      localStorage.setItem("userId", user._id);
  
      navigate("/worker/find-jobs");
    } catch (err) {
      setError(err.response?.data?.error || "Signup failed");
    }
  };
  
  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>Create Worker Account</h2>
      {error && <p className="auth-error">{error}</p>}

      <input type="text" name="username" placeholder="Username" onChange={handleChange} required />
      <input type="text" name="name" placeholder="Full Name" onChange={handleChange} required />
      <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
      <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
      <input type="tel" name="phone" placeholder="Phone Number" onChange={handleChange} required />
      <input type="text" name="location" placeholder="Location" onChange={handleChange} />
      <input type="text" name="bio" placeholder="Bio (optional)" onChange={handleChange} />

      <div className="category-input-wrapper">
        <input
          type="text"
          placeholder="Add Skill"
          value={skillInput}
          onChange={(e) => setSkillInput(e.target.value)}
        />
        <button type="button" onClick={handleAddSkill}>Add</button>
      </div>

      <div className="category-tags">
        {formData.skills.map((skill, i) => (
          <span key={i} className="category-tag">{skill}</span>
        ))}
      </div>

      <input type="number" name="experienceYears" placeholder="Years of Experience" onChange={handleChange} />
      <input type="number" name="hourlyRate" placeholder="Hourly Rate (₹)" onChange={handleChange} />

      <select name="field" onChange={handleChange} required>
        <option value="Home Service">Home Service</option>
        <option value="Construction">Construction</option>
        <option value="Agriculture">Agriculture</option>
        <option value="Education">Education</option>
        <option value="Electrical">Electrical</option>
      </select>

      <button type="submit" className="auth-submit">Register as Worker</button>
    </form>
  );
};

export default WorkerSignupForm;
