// // /src/components/client/PostJobForm.jsx
// import React, { useState } from "react";
// import { createJob } from "../../api/clientAPI";
// import "../../styles/PostJobForm.css";

// const PostJobForm = ({ onClose }) => {
//   const [form, setForm] = useState({
//     title: "",
//     description: "",
//     category: "",
//     budget: "",
//     skillsRequired: [], // ✅ Add this
//     location: {
//       city: "",
//       state: ""
//     },
//     schedule: {
//       preferredDate: "",
//       timeSlot: "Morning"
//     }
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     if (name.startsWith("location.")) {
//       const key = name.split(".")[1];
//       setForm({ ...form, location: { ...form.location, [key]: value } });
//     } else if (name.startsWith("schedule.")) {
//       const key = name.split(".")[1];
//       setForm({ ...form, schedule: { ...form.schedule, [key]: value } });
//     } else {
//       setForm({ ...form, [name]: value });
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await createJob(form);
//       alert("Job posted successfully!");
//       onClose();
//     } catch (err) {
//       alert("Failed to post job.");
//       console.error(err);
//     }
//   };

//   return (
//     <form className="post-job-form" onSubmit={handleSubmit}>
//       <h3>New Job Details</h3>

//       <input name="title" placeholder="Job Title" onChange={handleChange} required />
//       <textarea name="description" placeholder="Description" onChange={handleChange} required />
//       <input name="category" placeholder="Category" onChange={handleChange} required />
//       <input name="budget" type="number" placeholder="Budget" onChange={handleChange} required />
      
//       <input name="location.city" placeholder="City" onChange={handleChange} required />
//       <input name="location.state" placeholder="State" onChange={handleChange} required />

//       <input name="schedule.preferredDate" type="date" onChange={handleChange} />
//       <select name="schedule.timeSlot" onChange={handleChange}>
//         <option value="Morning">Morning</option>
//         <option value="Afternoon">Afternoon</option>
//         <option value="Evening">Evening</option>
//       </select>

//       <div className="form-actions">
//         <button type="submit">Post Job</button>
//         <button type="button" onClick={onClose}>Cancel</button>
//       </div>
//     </form>
//   );
// };

// export default PostJobForm;
// /src/components/client/PostJobForm.jsx
import React, { useState } from "react";
import { createJob } from "../../api/clientAPI";
import "../../styles/PostJobForm.css";

const PostJobForm = ({ onClose }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    budget: "",
    skillsRequired: [], // ✅ Required field
    location: {
      city: "",
      state: ""
    },
    schedule: {
      preferredDate: "",
      timeSlot: "Morning"
    }
  });

  const [skillInput, setSkillInput] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith("location.")) {
      const key = name.split(".")[1];
      setForm({ ...form, location: { ...form.location, [key]: value } });
    } else if (name.startsWith("schedule.")) {
      const key = name.split(".")[1];
      setForm({ ...form, schedule: { ...form.schedule, [key]: value } });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleAddSkill = () => {
    if (skillInput.trim()) {
      setForm((prev) => ({
        ...prev,
        skillsRequired: [...prev.skillsRequired, skillInput.trim()],
      }));
      setSkillInput("");
    }
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   try {
  //     console.log("Submitting job:", form);
  //     await createJob(form);
  //     alert("Job posted successfully!");
  //     onClose();
  //   } catch (err) {
  //     alert("Failed to post job.");
  //     console.error(err);
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const clientId = localStorage.getItem("userId");
  
    const cleanedForm = {
      ...form,
      budget: Number(form.budget),
      client: clientId, // 🔥 Inject client ID here
    };
  
    try {
      console.log("Submitting job:", cleanedForm);
      await createJob(cleanedForm);
      alert("Job posted successfully!");
      onClose();
    } catch (err) {
      console.error("Error details:", err.response?.data || err.message);
      alert("Failed to post job.");
    }
  };
  
  

  return (
    <form className="post-job-form" onSubmit={handleSubmit}>
      <h3>New Job Details</h3>

      <input name="title" placeholder="Job Title" onChange={handleChange} required />
      <textarea name="description" placeholder="Description" onChange={handleChange} required />
      <input name="category" placeholder="Category" onChange={handleChange} required />
      <input name="budget" type="number" placeholder="Budget" onChange={handleChange} required />

      {/* ✅ Skills Input */}
      <div className="skills-input-wrapper">
        <input
          type="text"
          placeholder="Enter skill"
          value={skillInput}
          onChange={(e) => setSkillInput(e.target.value)}
        />
        <button type="button" onClick={handleAddSkill}>Add</button>
      </div>

      <div className="skills-tags">
        {form.skillsRequired.map((skill, i) => (
          <span key={i} className="tag">{skill}</span>
        ))}
      </div>

      <input name="location.city" placeholder="City" onChange={handleChange} required />
      <input name="location.state" placeholder="State" onChange={handleChange} required />

      <input name="schedule.preferredDate" type="date" onChange={handleChange} />
      <select name="schedule.timeSlot" onChange={handleChange}>
        <option value="Morning">Morning</option>
        <option value="Afternoon">Afternoon</option>
        <option value="Evening">Evening</option>
      </select>

      <div className="form-actions">
        <button type="submit">Post Job</button>
        <button type="button" onClick={onClose}>Cancel</button>
      </div>
    </form>
  );
};

export default PostJobForm;
