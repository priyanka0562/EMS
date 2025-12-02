// src/components/SelectRole.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function SelectRole() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-teal-100 to-blue-100 p-4">
      <div className="bg-white shadow-xl rounded-xl p-10 max-w-lg w-full text-center">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Welcome to EMS</h1>
        <p className="text-gray-600 mb-8">Please select your registration type</p>

        <div className="flex flex-col gap-4">

          {/* Admin */}
          <Link
            to="/admin-register"
            className="bg-red-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-red-700 transition"
          >
            Register as Admin
          </Link>

          {/* Employee */}
          <Link
            to="/register"
            className="bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
          >
            Register as Employee
          </Link>

        </div>

        <p className="mt-6 text-gray-600 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-teal-700 font-semibold">
            Login Here
          </Link>
        </p>
      </div>
    </div>
  );
}
