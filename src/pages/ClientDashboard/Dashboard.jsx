// // import React from "react";
// // import { Outlet } from "react-router-dom";

// // const ClientDashboard = () => {
// //   return (
// //     <div>
// //       {/* Add layout like header/sidebar */}
// //       <Outlet />
// //     </div>
// //   );
// // };

// // export default ClientDashboard;
// // pages/ClientDashboard/Dashboard.jsx
// import React from "react";
// import { Outlet, NavLink } from "react-router-dom";
// import '../../styles/Dashboard.css';

// const ClientDashboard = () => {
//   return (
//     <div className="client-dashboard">
//       <aside className="sidebar">
//         <h2>Crew-Z</h2>
//         <nav>
//           <NavLink to="find-workers" activeclassname="active">👷‍♀️ Find Workers</NavLink>
//           <NavLink to="post-job" activeclassname="active">📝 Post Job</NavLink>
//           <NavLink to="job-sync" activeclassname="active">🔄 Job Sync</NavLink>
//           <NavLink to="bookings" activeclassname="active">📅 Bookings</NavLink>
//         </nav>
//       </aside>

//       <main className="dashboard-content">
//         <Outlet />
//       </main>
//     </div>
//   );
// };

// export default ClientDashboard;
import React, { useState, useEffect } from "react";
import FindWorkers from "./FindWorkers";
import PostJob from "./PostJob";
import JobSync from "./JobSync";
import Bookings from "./Bookings";
import '../../styles/Dashboard.css';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("FindWorkers");
  const [clientName, setClientName] = useState("");

  useEffect(() => {
    const name = localStorage.getItem("name") || "Client";
    setClientName(name);
  }, []);

  const renderTab = () => {
    switch (activeTab) {
      case "FindWorkers":
        return <FindWorkers />;
      case "PostJob":
        return <PostJob />;
      case "JobSync":
        return <JobSync />;
      case "Bookings":
        return <Bookings />;
      default:
        return <FindWorkers />;
    }
  };

  return (
    <div className="dashboard-wrapper">
      <aside className="sidebar">
        <div className="profile-section">
          <div className="profile-icon">👤</div>
          <span className="profile-name">{clientName}</span>
        </div>
        <nav className="nav-tabs">
          <button
            className={activeTab === "FindWorkers" ? "tab active" : "tab"}
            onClick={() => setActiveTab("FindWorkers")}
          >
            🔍 Find Workers
          </button>
          <button
            className={activeTab === "PostJob" ? "tab active" : "tab"}
            onClick={() => setActiveTab("PostJob")}
          >
            📌 Post Job
          </button>
          <button
            className={activeTab === "JobSync" ? "tab active" : "tab"}
            onClick={() => setActiveTab("JobSync")}
          >
            🔁 Job Sync
          </button>
          <button
            className={activeTab === "Bookings" ? "tab active" : "tab"}
            onClick={() => setActiveTab("Bookings")}
          >
            📅 Bookings
          </button>
        </nav>
      </aside>
      <main className="dashboard-content">{renderTab()}</main>
    </div>
  );
};

export default Dashboard;
