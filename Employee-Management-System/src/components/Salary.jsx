// src/components/Salary.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Salary() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:8081/employees").then((res) => {
      setEmployees(res.data);
    });
  }, []);

  // 🔍 Filter employees for search
  const filteredEmployees = employees.filter((emp) => {
    const fullName = `${emp.firstname} ${emp.lastname}`.toLowerCase();
    const dept = emp.department?.toLowerCase() || "";

    return (
      fullName.includes(search.toLowerCase()) ||
      dept.includes(search.toLowerCase())
    );
  });

  return (
    <div
      className="p-6 w-full min-w-[1700px] min-h-screen"
      style={{
        backgroundImage:
          "url('https://img.freepik.com/free-vector/office-interior-open-space-flat-design-vector-illustration-businessmen-talking-modern-meeting-room-conference-hall_126523-3102.jpg?semt=ais_hybrid&w=740&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-bold">Salary Management 💰</h1>
      </div>

      {/* 🔎 Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="🔎 Search employee or department..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-80"
        />
      </div>

      <div className="overflow-x-auto border border-gray-300 bg-white rounded">
        <table className="min-w-full border-collapse border border-gray-300">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2 text-center">S.No</th>
              <th className="border p-2 text-center">Employee</th>
              <th className="border p-2 text-center">Department</th>
              <th className="border p-2 text-center">Net Salary</th>
              <th className="border p-2 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((emp, i) => (
                <tr key={emp.id} className="text-center bg-white">
                  <td className="border p-2">{i + 1}</td>
                  <td className="border p-2">{emp.firstname} {emp.lastname}</td>
                  <td className="border p-2">{emp.department}</td>
                  <td className="border p-2 text-green-600 font-bold">
                    ₹{emp.salaryDetails?.netSalary || 0}
                  </td>
                  <td className="border p-2">
                    <Link to={`/salary/edit/${emp.id}`}>
                      <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded">
                        Assign Salary
                      </button>
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="border p-4 text-center">
                  No Employees Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <br />

      <button
        onClick={() => navigate("/dashboard")}
        className="bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded-lg"
      >
        ⬅ Back
      </button>
    </div>
  );
}
