// /src/pages/ClientDashboard/PostJob.jsx
import React, { useState } from "react";
import PostJobForm from "../../components/client/PostJobForm";
import '../../styles/PostJob.css';

const PostJob = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="post-job-page">
      <h2>Post a New Job</h2>

      <button className="fab" onClick={() => setShowForm(true)}>+</button>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <PostJobForm onClose={() => setShowForm(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default PostJob;
