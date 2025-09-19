// import React from 'react';
// import ApplicantCard from './ApplicantCard';
// import '../../styles/JobSyncCard.css';

// const JobSyncCard = ({ job, refresh }) => {
//   return (
//     <div className="job-card">
//       <div className="job-card-header">
//         <h3>{job.title}</h3>
//         <span className={`job-status ${job.status.toLowerCase()}`}>{job.status}</span>
//       </div>
//       <div className="job-card-details">
//         <p>📅 Posted: {new Date(job.createdAt).toLocaleDateString()}</p>
//         <p>💰 ₹{job.compensation}/day</p>
//         <p>📍 {job.area}</p>
//       </div>
//       <div className="applicants-section">
//         <details>
//           <summary>🔽 View Applicants ({job.applicants.length})</summary>
//           {job.applicants.length === 0 ? (
//             <p>No applications yet.</p>
//           ) : (
//             job.applicants.map((applicant) => (
//               <ApplicantCard
//                 key={applicant._id}
//                 applicant={applicant}
//                 jobId={job._id}
//                 refresh={refresh}
//               />
//             ))
//           )}
//         </details>
//       </div>
//     </div>
//   );
// };

// export default JobSyncCard;
// src/components/client/JobSyncCard.jsx
import React from 'react';
import ApplicantCard from './ApplicantCard';
import '../../styles/JobSyncCard.css';

const JobSyncCard = ({ job, refresh }) => {
  console.log(job.applicants)
  const validApplicants = (job.applicants || []).filter(Boolean); // Remove nulls

  return (
    <div className="job-card">
      <div className="job-card-header">
        <h3 className="job-heading">{job.title}</h3>
        <span className={`job-status ${job.status.toLowerCase()}`}>{job.status}</span>
      </div>

      <div className="job-card-details">
        <p>📅 Posted: {new Date(job.createdAt).toLocaleDateString()}</p>
        <p>💰 ₹{job.budget}/day</p>
        <p>📍 {job.location.city}, {job.location.state}</p>
        {/* 🔽 */}
      </div>

      <div className="applicants-section">
        <details>
          <summary> View Applicants ({validApplicants.length})</summary> 
          {validApplicants.length === 0 ? (
            <p className='job-heading'>No applications yet.</p>
          ) : (
            validApplicants.map((applicant) => (
              <ApplicantCard
                key={applicant._id}
                applicant={applicant}
                jobId={job._id}
                refresh={refresh}
              />
            ))
          )}
        </details>
      </div>
    </div>
  );
};

export default JobSyncCard;
