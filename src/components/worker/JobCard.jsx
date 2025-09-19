import React, { useEffect, useState } from 'react';
import '../../styles/WorkerJobCard.css';

const JobCard = ({ job, onApply, applying }) => {
  const [appliedStatus, setAppliedStatus] = useState(job.appliedStatus || null);
  console.log(applying);
  useEffect(() => {
    setAppliedStatus(job.appliedStatus);
  }, [job]);

  const handleApply = async () => {
    setAppliedStatus('Applying...');
    await onApply(job._id);
    setAppliedStatus('Pending');
  };

  return (
    <div className="worker-job-card">
      <div className="job-header">
        <h3 className="job-heading">{job.title}</h3>
        <span className={`job-status ${job.status.toLowerCase()}`}>{job.status}</span>
      </div>
      <div className="job-details">
        <p>📅 Posted: {new Date(job.createdAt).toLocaleDateString()}</p>
        <p>💰 ₹{job.compensation}/day</p>
        <p>📍 {job.area}</p>
      </div>
      <button
        onClick={handleApply}
        disabled={appliedStatus === 'Pending' || appliedStatus === 'Approved' || appliedStatus === 'Applying...'}
        className={`apply-btn ${appliedStatus?.toLowerCase()}`}
      >
        {appliedStatus ? appliedStatus : 'Apply'}
      </button>
    </div>
  );
};

export default JobCard;
