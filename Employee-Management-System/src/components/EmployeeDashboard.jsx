// src/components/EmployeeDashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function EmployeeDashboard() {
  const navigate = useNavigate();
  const employeeId = localStorage.getItem("loggedInEmployeeId");
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    if (!employeeId) return;
    axios
      .get(`http://localhost:8081/employees/${employeeId}`)
      .then((res) => setEmployee(res.data))
      .catch((err) => {
        console.error(err);
        navigate("/employee-login");
      });
  }, [employeeId, navigate]);

  if (!employee) return <div className="p-8">Loading...</div>;

  const salary = employee.salaryDetails || {};

  const avatar =
    employee.profilePic ||
    (employee.gender === "Female"
      ? "https://i.pravatar.cc/150?img=47"
      : employee.gender === "Male"
      ? "https://i.pravatar.cc/150?img=12"
      : "https://i.pravatar.cc/150?img=30");

  const deptColors = {
    Engineering: "border-blue-400",
    IT: "border-gray-400",
    Finance: "border-green-400",
    "Human Resources": "border-purple-400",
    Sales: "border-orange-400",
    Marketing: "border-pink-400",
    Other: "border-gray-300",
  };

  const ring = deptColors[employee.department] || deptColors.Other;

  return (
    <div
      className="min-h-screen flex min-w-[1700px]"
      style={{
        backgroundImage:
          "url('https://img.freepik.com/free-photo/particle-lines-futuristic-gradient-background_53876-104053.jpg?semt=ais_hybrid&w=740&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >

      {/* LEFT SIDEBAR (NO BACKGROUND OVERLAY APPLIED HERE) */}
      <div className="w-72 bg-teal-700 text-white shadow-xl p-6 flex flex-col items-center">
        <div className={`rounded-full p-1 ${ring}`}>
          <img
            src={avatar}
            alt="avatar"
            className="w-28 h-28 rounded-full object-cover"
          />
        </div>

        <h3 className="text-xl font-bold mt-3 text-black">
          {employee.firstname} {employee.lastname}
        </h3>

        <p className="text-sm text-black">{employee.department}</p>

        <div className="flex flex-col gap-3 text-lg">
          <Link
            to="/employee/profile"
            className="hover:bg-teal-600 rounded-md p-2 text-white"
          >
            View Profile 👤
          </Link>

          <Link
            to="/employee/salary"
            className="hover:bg-teal-600 rounded-md p-2 text-white"
          >
            View Salary 💸
          </Link>
        </div>

        {/* Logout */}
        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = "/employee-login";
          }}
          className="mt-auto w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-xl shadow"
        >
          Logout
        </button>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex-1 p-30 pr-16">
        <div className="bg-white p-10 rounded-2xl shadow-lg border w-full">
          <h2 className="text-2xl font-bold text-gray-700 mb-6">
            Salary Summary
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-10">
            <div className="p-8 bg-green-50 rounded-2xl shadow">
              <p className="text-gray-600 text-sm">Basic Salary</p>
              <p className="text-3xl font-bold text-gray-800">₹{salary.basic || 0}</p>
            </div>

            <div className="p-8 bg-yellow-50 rounded-2xl shadow">
              <p className="text-gray-600 text-sm">Incentives + Bonus</p>
              <p className="text-3xl font-bold">
                ₹{Number(salary.incentives || 0) + Number(salary.bonus || 0)}
              </p>
            </div>

            <div className="p-8 bg-red-50 rounded-2xl shadow">
              <p className="text-gray-600 text-sm">Deductions</p>
              <p className="text-3xl font-bold text-red-600">
                ₹{salary.deductions || 0}
              </p>
            </div>

            <div className="p-8 bg-blue-50 rounded-2xl shadow">
              <p className="text-gray-600 text-sm">Net Salary</p>
              <p className="text-3xl font-bold text-blue-700">
                ₹{salary.netSalary || 0}
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
