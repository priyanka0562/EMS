// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ Component }) {
  const isAdmin = localStorage.getItem("loggedInAdmin") === "true";
  const isEmployee = localStorage.getItem("loggedInEmployee") === "true";

  if (!isAdmin && !isEmployee) {
    return <Navigate to="/login" replace />;
  }

  return <Component />;
}
