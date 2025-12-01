// src/components/EmployeeDashboard.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function EmployeeDashboard() {
  return (
    <div className="flex">

      {/* Sidebar */}
      <div className="w-64 min-h-screen bg-gray-900 text-white p-5">
        <h2 className="text-xl font-bold mb-6">Employee Panel</h2>

        <ul className="space-y-3">
          <li>
            <Link to="/employee/profile" className="block p-2 rounded hover:bg-gray-700">
              Profile
            </Link>
          </li>

          <li>
            <Link to="/employee/salary" className="block p-2 rounded hover:bg-gray-700">
              Salary
            </Link>
          </li>

          <li>
            <Link to="/employee-login" className="block p-2 rounded hover:bg-red-600">
              Logout
            </Link>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        <h1 className="text-2xl font-bold">Welcome to Employee Dashboard</h1>
      </div>
    </div>
  );
}
