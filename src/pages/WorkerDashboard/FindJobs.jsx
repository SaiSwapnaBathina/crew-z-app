import React, { useEffect, useState } from 'react';
import { fetchOpenJobs, applyForJob, fetchWorkerApplications } from '../../api/workerAPI';
import JobCard from '../../components/worker/JobCard';
import '../../styles/WorkerFindJobs.css';

const FindJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loadingJobId, setLoadingJobId] = useState(null);

  const workerId = localStorage.getItem('userId'); // replace with your auth storage

  // Load jobs + application statuses
  const loadJobs = async () => {
    try {
      const jobRes = await fetchOpenJobs();
      const applicationRes = await fetchWorkerApplications(workerId);
  
      const allJobs = jobRes.data || [];
      const applications = applicationRes.data || [];
  
      const jobsWithStatus = allJobs.map((job) => {
        const app = applications.find((a) => a.jobId === job._id);
        return { ...job, appliedStatus: app ? app.status : null };
      });
  
      setJobs(jobsWithStatus);
    } catch (err) {
      console.error("Failed to load jobs:", err);
      setJobs([]);
    }
  };
  

  const handleApply = async (jobId) => {
    setLoadingJobId(jobId);
    await applyForJob(jobId);
    setLoadingJobId(null);
    loadJobs(); // refresh status dynamically
  };

  useEffect(() => {
    loadJobs();
  }, []);

  return (
    <div className="worker-findjobs-container">
      <h2>💼 Available Jobs</h2>
      {jobs.length === 0 && <p>No jobs available currently.</p>}
      {jobs.map((job) => (
        <JobCard
          key={job._id}
          job={job}
          onApply={handleApply}
          applying={loadingJobId === job._id}
        />
      ))}
    </div>
  );
};

export default FindJobs;
