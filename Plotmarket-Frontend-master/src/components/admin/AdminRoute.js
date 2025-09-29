import React from "react";
import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {
  const role = localStorage.getItem("role");

  if (role !== "ADMIN") {
    // User is not admin → redirect
    return <Navigate to="/not-authorized" />;
  }

  // User is admin → show page
  return children;
};

export default AdminRoute;
