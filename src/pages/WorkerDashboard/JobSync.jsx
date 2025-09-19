import React, { useEffect, useState } from 'react';
import { fetchWorkerApplications } from '../../api/workerAPI';
import '../../styles/WorkerJobSync.css';

const JobSync = () => {
  const workerId = localStorage.getItem('userId');
  const [applications, setApplications] = useState([]);

  const loadApplications = async () => {
    const data = await fetchWorkerApplications(workerId);
    setApplications(data);
  };

  useEffect(() => {
    loadApplications();
  }, []);

  return (
    <div className="worker-jobsync-container">
      <h2>📝 My Applications</h2>
      {applications.length === 0 && <p>No applications yet.</p>}
      {applications.map((app) => (
        <div key={app._id} className={`worker-app-card ${app.status.toLowerCase()}`}>
          <p>💼 Job: {app.jobTitle}</p>
          <p>📍 Area: {app.area}</p>
          <p>💰 ₹{app.compensation}/day</p>
          <p>📅 Applied: {new Date(app.appliedAt).toLocaleDateString()}</p>
          <p>Status: <strong>{app.status}</strong></p>
        </div>
      ))}
    </div>
  );
};

export default JobSync;
