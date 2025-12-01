// src/pages/employee/EmployeeDashboard.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function EmployeeDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedInEmployee");
    localStorage.removeItem("loggedInEmployeeData");
    localStorage.removeItem("firstname");
    navigate("/employee-login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-6 text-blue-700">Employee</h2>
        <nav className="flex flex-col gap-4">
          <Link
            to="/employee/dashboard/profile"
            className="py-2 px-4 rounded hover:bg-blue-100"
          >
            Profile
          </Link>
          <Link
            to="/employee/dashboard/salary"
            className="py-2 px-4 rounded hover:bg-blue-100"
          >
            Salary
          </Link>
          <button
            onClick={handleLogout}
            className="py-2 px-4 rounded bg-red-500 text-white hover:bg-red-600"
          >
            Logout
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-4">Welcome, Employee!</h1>
        <p>Select an option from the sidebar to view details.</p>
      </div>
    </div>
  );
}
