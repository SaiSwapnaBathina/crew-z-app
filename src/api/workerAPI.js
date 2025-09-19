import axios from "./axiosInstance";

// ✅ Find Jobs
export const fetchOpenJobs = () => axios.get("/workers/jobs");

// ✅ Apply
export const applyForJob = (jobId) =>
  axios.post(`/workers/jobs/${jobId}/apply`);

// ✅ Job Sync (Applications)
export const fetchWorkerApplications = (workerId) =>
  axios.get(`/workers/${workerId}/applications`);

// ✅ Bookings
export const fetchWorkerBookings = (workerId) =>
  axios.get(`/workers/${workerId}/bookings`);
