// // src/pages/ClientDashboard/FindWorkers.jsx
// import React, { useEffect, useState } from "react";
// import { fetchWorkers } from "../../api/clientAPI";
// import WorkerCard from "../../components/client/WorkerCard";

// const FindWorkers = () => {
//   const [workers, setWorkers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const loadWorkers = async () => {
//       try {
//         const response = await fetchWorkers();
//         setWorkers(response.data);
//       } catch (error) {
//         console.error("Failed to fetch workers", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     loadWorkers();
//   }, []);

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-semibold mb-4">Find Workers</h1>

//       {loading ? (
//         <p>Loading workers...</p>
//       ) : workers.length === 0 ? (
//         <p>No workers found.</p>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {workers.map((worker) => (
//             <WorkerCard key={worker._id} worker={worker} />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default FindWorkers;
// src/pages/ClientDashboard/FindWorkers.jsx
import React, { useEffect, useState } from "react";
import { fetchWorkers } from "../../api/clientAPI";
import WorkerCard from "../../components/client/WorkerCard";
import '../../styles/FindWorkers.css';

const FindWorkers = () => {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadWorkers = async () => {
      try {
        const response = await fetchWorkers();
        setWorkers(response.data);
      } catch (error) {
        console.error("Failed to fetch workers", error);
      } finally {
        setLoading(false);
      }
    };
    loadWorkers();
  }, []);

  return (
    <div className="find-workers-container">
      <h1 className="find-workers-title">Find Workers</h1>

      {loading ? (
        <p>Loading workers...</p>
      ) : workers.length === 0 ? (
        <p>No workers found.</p>
      ) : (
        <div className="workers-grid">
          {workers.map((worker) => (
            <WorkerCard key={worker._id} worker={worker} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FindWorkers;
