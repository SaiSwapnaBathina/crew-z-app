import axios from "./axiosInstance";

// ✅ Find Workers
export const fetchWorkers = () => axios.get("/client/workers");

// ✅ Post Job
export const createJob = (jobData) => axios.post("/client/jobs", jobData);

// ✅ Job List
export const fetchClientJobs = () => axios.get("/client/jobs");

// ✅ Job Sync – Accept / Reject approveApplicant, rejectApplicant
export const approveApplicant = (jobId, workerId) =>
  axios.post(`/client/jobs/${jobId}/accept/${workerId}`);

export const rejectApplicant = (jobId, workerId) =>
  axios.delete(`/client/jobs/${jobId}/reject/${workerId}`);

// ✅ Bookings
export const fetchClientBookings = () => axios.get("/client/bookings");

export const createBooking = (data) => axios.post("/client/bookings", data);
