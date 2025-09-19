import React, { Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Common
import ProtectedRoute from "../components/common/ProtectedRoute";
import Loader from "../components/common/Loader";

// Dashboard Shells
import ClientDashboard from "../pages/ClientDashboard/Dashboard";
import WorkerDashboard from "../pages/WorkerDashboard/Dashboard";

// Lazy-loaded Auth
const AuthPage = React.lazy(() => import("../features/auth/Auth"));

// Lazy-loaded Client Pages
const FindWorkers = React.lazy(() => import("../pages/ClientDashboard/FindWorkers"));
const PostJob = React.lazy(() => import("../pages/ClientDashboard/PostJob"));
const ClientJobSync = React.lazy(() => import("../pages/ClientDashboard/JobSync"));
const ClientBookings = React.lazy(() => import("../pages/ClientDashboard/Bookings"));

// Lazy-loaded Worker Pages
const FindJobs = React.lazy(() => import("../pages/WorkerDashboard/FindJobs"));
const WorkerJobSync = React.lazy(() => import("../pages/WorkerDashboard/JobSync"));
const WorkerBookings = React.lazy(() => import("../pages/WorkerDashboard/Bookings"));

const AppRoutes = () => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  return (
    <Router>
      <Suspense fallback={<Loader />}>
        <Routes>

          {/* -------- AUTH ROUTE -------- */}
          <Route path="/auth" element={<AuthPage />} />

          {/* -------- CLIENT ROUTES -------- */}
          {/* <Route element={<ProtectedRoute role="client" />}>
            <Route path="/client" element={<ClientDashboard />}>
              <Route path="find-workers" element={<FindWorkers />} />
              <Route path="post-job" element={<PostJob />} />
              <Route path="job-sync" element={<ClientJobSync />} />
              <Route path="bookings" element={<ClientBookings />} />
              <Route index element={<Navigate to="find-workers" />} />
            </Route>
          </Route> */}
          <Route element={<ProtectedRoute role="client" />}>
          <Route path="/client" element={<ClientDashboard />}>
            <Route path="find-workers" element={<FindWorkers />} />
            <Route path="post-job" element={<PostJob />} />
            <Route path="job-sync" element={<ClientJobSync />} />
            <Route path="bookings" element={<ClientBookings />} />
          </Route>
        </Route>


          {/* -------- WORKER ROUTES -------- */}
          <Route element={<ProtectedRoute role="worker" />}>
            <Route path="/worker" element={<WorkerDashboard />}>
              <Route path="find-jobs" element={<FindJobs />} />
              <Route path="job-sync" element={<WorkerJobSync />} />
              <Route path="bookings" element={<WorkerBookings />} />
              <Route index element={<Navigate to="find-jobs" />} />
            </Route>
          </Route>

          {/* -------- CATCH ALL -------- */}
          <Route
            path="*"
            element={
              token ? (
                role === "client" ? (
                  <Navigate to="/client/find-workers" />
                ) : (
                  <Navigate to="/worker/find-jobs" />
                )
              ) : (
                <Navigate to="/auth" />
              )
            }
          />
        </Routes>
      </Suspense>
    </Router>
  );
};

export default AppRoutes;
