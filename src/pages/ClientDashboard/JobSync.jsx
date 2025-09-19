// // import React, { useEffect, useState } from 'react';
// // import { fetchClientJobs} from '../../api/clientAPI';
// // import JobSyncCard from '../../components/client/JobSyncCard';
// // import '../../styles/JobSync.css';

// // const JobSync = () => {
// //   const [jobs, setJobs] = useState([]);

// //   const fetchJobs = async () => {
// //     const data = await fetchClientJobs();
// //     setJobs(data);
// //   };

// //   // useEffect(() => {
// //   //   fetchJobs();
// //   // }, []);
// //   useEffect(() => {
// //     const fetchJobs = async () => {
// //       try {
// //         const data = await fetchClientJobs(); // Should be an array
// //         if (Array.isArray(data)) {
// //           setJobs(data);
// //         } else {
// //           console.error("Expected an array, got:", data);
// //           setJobs([]);
// //         }
// //       } catch (err) {
// //         console.error("Failed to fetch jobs:", err);
// //         setJobs([]);
// //       }
// //     };
  
// //     fetchJobs();
// //   }, []);
  

// //   return (
// //     <div className="job-sync-container">
// //       <h2 className="job-sync-heading">📋 Job Sync</h2>
// //       {jobs.map((job) => (
// //         <JobSyncCard key={job._id} job={job} refresh={fetchJobs} />
// //       ))}
// //     </div>
// //   );
// // };

// // export default JobSync;
// // src/pages/ClientDashboard/JobSync.jsx
// import React, { useEffect, useState } from 'react';
// import { fetchClientJobs } from '../../api/clientAPI';
// import JobSyncCard from '../../components/client/JobSyncCard';
// import '../../styles/JobSync.css';

// const JobSync = () => {
//   const [jobs, setJobs] = useState([]);
//   const [error, setError] = useState("");

//   const fetchJobs = async () => {
//     try {
//       const data = await fetchClientJobs();

//       if (Array.isArray(data)) {
//         setJobs(data);
//       } else {
//         console.error("Expected array, got:", data);
//         setJobs([]);
//         setError("Unexpected response format.");
//       }
//     } catch (err) {
//       console.error("Error fetching jobs:", err);
//       setError("Failed to load jobs.");
//     }
//   };

//   useEffect(() => {
//     fetchJobs();
//   }, []);

//   return (
//     <div className="job-sync-container">
//       <h2 className="job-sync-heading">📋 Job Sync</h2>
//       {error && <p style={{ color: "red" }}>{error}</p>}
//       {jobs.length === 0 ? (
//         <p>No jobs found.</p>
//       ) : (
//         jobs.map((job) => (
//           <JobSyncCard key={job._id} job={job} refresh={fetchJobs} />
//         ))
//       )}
//     </div>
//   );
// };

// export default JobSync;
import React, { useEffect, useState } from 'react';
import { fetchClientJobs } from '../../api/clientAPI';
import JobSyncCard from '../../components/client/JobSyncCard';
import '../../styles/JobSync.css';

const JobSync = () => {
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState("");

  const fetchJobs = async () => {
    try {
      const response = await fetchClientJobs();

      // ✅ Extract the job array correctly from Axios response
      const jobsData = response.data;

      if (Array.isArray(jobsData)) {
        setJobs(jobsData);
      } else {
        console.error("Unexpected jobs response format:", jobsData);
        setError("Unexpected data format.");
        setJobs([]);
      }
    } catch (err) {
      console.error("Error fetching jobs:", err);
      setError("Failed to load jobs.");
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div className="job-sync-container">
      <h2 className="job-sync-heading">📋 Job Sync</h2>

      {error && <p className="error-text">{error}</p>}

      {jobs.length === 0 && !error ? (
        <p>No jobs found.</p>
      ) : (
        jobs.map((job) => (
          <JobSyncCard key={job._id} job={job} refresh={fetchJobs} />
        ))
      )}
    </div>
  );
};

export default JobSync;
