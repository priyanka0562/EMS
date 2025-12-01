import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import axios from "axios";

const EMP_API = "http://localhost:3000/employees";

export default function Departments() {
  const [departments, setDepartments] = useState({});

  useEffect(() => {
    // Fetch all employees
    axios.get(EMP_API).then((res) => {
      const allEmployees = res.data;

      // Count employees per department
      const deptCount = allEmployees.reduce((acc, emp) => {
        if (emp.department) {
          acc[emp.department] = (acc[emp.department] || 0) + 1;
        }
        return acc;
      }, {});

      setDepartments(deptCount);
    });
  }, []);

  return (
    <div className="flex min-h-screen min-w-[1700px]">
      <Sidebar />

      <main className=" bg-green-50 flex-1 p-10 bg-gray-100">
        <h1 className=" text-3xl font-bold mb-6">Departments Overview 🔍</h1> <br />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 cursor-pointer ">
          {Object.keys(departments).length === 0 && (
            <p>No departments found.</p>
          )}
          {Object.entries(departments).map(([dept, count]) => (
  <div
    key={dept}
    className="bg-white p-6 rounded-lg shadow text-center 
               transform transition duration-300 hover:scale-105 hover:bg-teal-100 cursor-pointer"
  >
    <h2 className="text-xl font-bold mb-2">{dept}</h2>
    <p className="text-gray-700">Employees: {count}</p>
  </div>
))}

        </div>
      </main>
    </div>
  );
}
