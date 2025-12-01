import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ Component }) {
  const isAuthenticated = localStorage.getItem("loggedIn") === "true";

  // If user not logged in → redirect to login page
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Otherwise show the protected page
  return <Component />;
}
