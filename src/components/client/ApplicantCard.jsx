// import React, { useState } from 'react';
// import { approveApplicant, rejectApplicant } from '../../api/clientAPI';
// import '../../styles/ApplicantCard.css';

// const ApplicantCard = ({ applicant, jobId, refresh }) => {
//   const [loading, setLoading] = useState(false);

//   const handleApprove = async () => {
//     setLoading(true);
//     await approveApplicant(jobId, applicant._id);
//     setLoading(false);
//     refresh();
//   };

//   const handleReject = async () => {
//     setLoading(true);
//     await rejectApplicant(jobId, applicant._id);
//     setLoading(false);
//     refresh();
//   };

//   return (
//     <div className="applicant-card">
//       <p>🔹 {applicant.name}</p>
//       <p>⚒️ Skills: {applicant.skills.join(', ')}</p>
//       {applicant.phone && <p>📞 Phone: {applicant.phone}</p>}
//       <p>🧠 Exp: {applicant.experience} years</p>
//       <div className="applicant-actions">
//         <button onClick={handleApprove} disabled={loading} className="approve">
//           ✅ Approve
//         </button>
//         <button onClick={handleReject} disabled={loading} className="reject">
//           ❌ Reject
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ApplicantCard;
// src/components/client/ApplicantCard.jsx
import React, { useState } from 'react';
import { approveApplicant, rejectApplicant } from '../../api/clientAPI';
import '../../styles/ApplicantCard.css';

const ApplicantCard = ({ applicant, jobId, refresh }) => {
  const [loading, setLoading] = useState(false);

  const handleApprove = async () => {
    setLoading(true);
    await approveApplicant(jobId, applicant._id);
    setLoading(false);
    refresh();
  };

  const handleReject = async () => {
    setLoading(true);
    await rejectApplicant(jobId, applicant._id);
    setLoading(false);
    refresh();
  };

  return (
    <div className="applicant-card">
      <p>🔹 {applicant.name}</p>
      <p>⚒️ Skills: {applicant.skills?.join(', ') || "N/A"}</p>
      {applicant.phone && <p>📞 Phone: {applicant.phone}</p>}
      <p>🧠 Exp: {applicant.experience || 0} years</p>
      <div className="applicant-actions">
        <button onClick={handleApprove} disabled={loading} className="approve">
          ✅ Approve
        </button>
        <button onClick={handleReject} disabled={loading} className="reject">
          ❌ Reject
        </button>
      </div>
    </div>
  );
};

export default ApplicantCard;
