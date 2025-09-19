// // ProtectedRoute.jsx
// import { Navigate, Outlet } from "react-router-dom";
// import { getRole, getToken } from "../../utils/auth";

// const ProtectedRoute = ({ role }) => {
//   const token = getToken();
//   const userRole = getRole();

//   if (!token || userRole !== role) return <Navigate to="/login" />;
//   return <Outlet />;
// };
// src/components/common/ProtectedRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { getRole, getToken } from "../../utils/auth";

const ProtectedRoute = ({ role }) => {
  const token = getToken();
  const userRole = getRole();

  if (!token || userRole !== role) return <Navigate to="/auth" />;
  return <Outlet />;
};

export default ProtectedRoute; // <- default export
