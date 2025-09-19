// import React, { useState } from "react";
// import BookingModal from "./BookingModal";

// const WorkerCard = ({ worker }) => {
//   const [showModal, setShowModal] = useState(false);

//   const handleBookingSuccess = () => {
//     setShowModal(false);
//     alert("Booking successful!");
//   };

//   return (
//     <div className="bg-white shadow-md rounded-lg p-4 border hover:shadow-lg transition duration-200">
//       <h2 className="text-lg font-bold text-gray-800">{worker.name}</h2>
//       <p className="text-sm text-gray-500">@{worker.username}</p>
//       <p className="text-sm">Field: {worker.field}</p>
//       <p className="text-sm">Skills: {worker.skills.join(", ")}</p>
//       <p className="text-sm">Experience: {worker.experienceYears} yrs</p>
//       <p className="text-sm">Rate: ₹{worker.hourlyRate}/hr</p>

//       <button
//         onClick={() => setShowModal(true)}
//         className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 w-full"
//       >
//         Book Now
//       </button>

//       {showModal && (
//         <BookingModal
//           worker={worker}
//           onClose={() => setShowModal(false)}
//           onBookingSuccess={handleBookingSuccess}
//         />
//       )}
//     </div>
//   );
// };

// export default WorkerCard;
// src/components/client/WorkerCard.jsx
import React, { useState } from "react";
import BookingModal from "./BookingModal";
import "../../styles/WorkerCard.css";

const WorkerCard = ({ worker }) => {
  const [showModal, setShowModal] = useState(false);

  const handleBookingSuccess = () => {
    setShowModal(false);
    alert("Booking successful!");
  };

  return (
    <div className="worker-card">
      <h2 className="worker-name">{worker.name}</h2>
      <p className="worker-username">@{worker.username}</p>
      <p className="worker-field">Field: {worker.field}</p>
      <p className="worker-skills">Skills: {worker.skills.join(", ")}</p>
      <p className="worker-experience">Experience: {worker.experienceYears} yrs</p>
      <p className="worker-rate">Rate: ₹{worker.hourlyRate}/hr</p>

      <button
        onClick={() => setShowModal(true)}
        className="book-button"
      >
        Book Now
      </button>

      {showModal && (
        <BookingModal
          worker={worker}
          onClose={() => setShowModal(false)}
          onBookingSuccess={handleBookingSuccess}
        />
      )}
    </div>
  );
};

export default WorkerCard;
