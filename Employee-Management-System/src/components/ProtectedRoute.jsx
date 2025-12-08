// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ Component, role }) {
  const isAdmin = localStorage.getItem("loggedInAdmin") === "true";
  const isEmployee = localStorage.getItem("loggedInEmployee") === "true";

  // ADMIN ROUTES
  if (role === "admin") {
    if (!isAdmin) return <Navigate to="/login" replace />;
    return <Component />;
  }

  // EMPLOYEE ROUTES
  if (role === "employee") {
    if (!isEmployee) return <Navigate to="/employee-login" replace />;
    return <Component />;
  }

  // DEFAULT (Should not occur)
  return <Navigate to="/login" replace />;
}
