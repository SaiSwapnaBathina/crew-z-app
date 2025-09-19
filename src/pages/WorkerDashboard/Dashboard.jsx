// // import React from "react";
// // import { Outlet } from "react-router-dom";

// // const WorkerDashboard = () => {
// //   return (
// //     <div>
// //       {/* Add layout like header/sidebar */}
// //       <Outlet />
// //     </div>
// //   );
// // };

// // export default WorkerDashboard;
// import React, { useState, useEffect } from 'react';
// import Header from '../../components/common/Header';
// import Sidebar from '../../components/common/Sidebar';
// import FindJobs from './FindJobs';
// import JobSync from './JobSync';
// import Bookings from './Bookings';
// import '../../styles/WorkerDashboard.css';

// const WorkerDashboard = () => {
//   const [activeTab, setActiveTab] = useState('FindJobs');
//   const [workerName, setWorkerName] = useState('');

//   useEffect(() => {
//     // Get name from localStorage (or global state)
//     const name = localStorage.getItem('name') || 'Worker';
//     setWorkerName(name);
//   }, []);

//   const renderTab = () => {
//     switch (activeTab) {
//       case 'FindJobs':
//         return <FindJobs />;
//       case 'JobSync':
//         return <JobSync />;
//       case 'Bookings':
//         return <Bookings />;
//       default:
//         return <FindJobs />;
//     }
//   };

//   return (
//     <div className="dashboard-layout">
//       <Sidebar
//         role="worker"
//         name={workerName}
//         tabs={['FindJobs', 'JobSync', 'Bookings']}
//         onTabSelect={setActiveTab}
//         activeTab={activeTab}
//       />
//       <div className="dashboard-main">
//         <Header title={`Welcome, ${workerName}`} />
//         {renderTab()}
//       </div>
//     </div>
//   );
// };

// export default WorkerDashboard;
import React, { useState, useEffect } from 'react';
import Header from '../../components/common/Header';
import Sidebar from '../../components/common/Sidebar';
import FindJobs from './FindJobs';
import JobSync from './JobSync';
import Bookings from './Bookings';
import '../../styles/WorkerDashboard.css';

const WorkerDashboard = () => {
  const [activeTab, setActiveTab] = useState('FindJobs');
  const [workerName, setWorkerName] = useState('');

  useEffect(() => {
    const name = localStorage.getItem('name') || 'Worker';
    setWorkerName(name);
  }, []);

  const renderTab = () => {
    switch (activeTab) {
      case 'FindJobs':
        return <FindJobs />;
      case 'JobSync':
        return <JobSync />;
      case 'Bookings':
        return <Bookings />;
      default:
        return <FindJobs />;
    }
  };

  return (
    <div className="dashboard-wrapper">
      <Sidebar
        role="worker"
        name={workerName}
        tabs={['FindJobs', 'JobSync', 'Bookings']}
        onTabSelect={setActiveTab}
        activeTab={activeTab}
      />
      <div className="dashboard-content">
        <Header title={`Welcome, ${workerName}`} />
        {renderTab()}
      </div>
    </div>
  );
};

export default WorkerDashboard;
