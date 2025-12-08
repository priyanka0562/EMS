import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  const handleBack = () => {
    navigate("/"); // SelectRole page
  };

  return (
    <div className="bg-teal-700 text-white w-64 min-h-screen p-5 flex flex-col">
      <h2 className="text-2xl font-bold mb-10 text-center">Admin MS</h2>

      <nav className="flex flex-col gap-3 text-lg">
        <Link to="/dashboard" className="hover:bg-teal-600 rounded-md p-2 text-white">
          🏠 Dashboard
        </Link>
        <Link to="/employees" className="hover:bg-teal-600 rounded-md p-2 text-white">
          👥 Employees
        </Link>
        <Link to="/departments" className="hover:bg-teal-600 rounded-md p-2 text-white">
          🏢 Departments
        </Link>
        <Link to="/salary" className="hover:bg-teal-600 rounded-md p-2 text-white">
          💰 Salary
        </Link>
      </nav>
    
      <button
        onClick={handleLogout}
        className="mt-auto bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-md"
      >
        Logout
      </button>
    </div>
  );
}
