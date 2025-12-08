// src/components/SelectRole.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function SelectRole() {
  return (
    <div
      className="flex justify-center items-center min-h-screen p-4 min-w-[1700px]"
      style={{
        backgroundImage:
          "url('https://media.istockphoto.com/id/1495994665/photo/abstract-gray-empty-background.jpg?s=612x612&w=0&k=20&c=7bQIEzlvObArqCCKpl1ymjRvyDE-VX6tuOs-e0jPoDM=')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="bg-zinc shadow rounded-xl p-10 max-w-lg w-full text-center bg-opacity-90 backdrop-blur-sm">
        <h1 className="text-3xl font-bold mb-6 text-black">Welcome to EMS</h1>
        <p className="text-gray-800 mb-8">Please select your registration type</p>

        <div className="flex flex-col gap-4">
          {/* Admin */}
          <Link
            to="/admin-register"
            className="bg-black text-white py-3 rounded-lg text-lg font-semibold hover:bg-red-700 transition"
          >
            Register as Admin
          </Link>

          {/* Employee */}
          <Link
            to="/register"
            className="bg-black text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
          >
            Register as Employee
          </Link>
        </div>
<br />
        <p className="mt-6 text-gray-800 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-teal-700 font-semibold">
            Login Here
          </Link>
        </p>
      </div>
    </div>
  );
}
