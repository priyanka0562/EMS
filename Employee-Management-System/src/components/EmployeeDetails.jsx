import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "./Sidebar";

export default function EmployeeDetails() {
  const userId = localStorage.getItem("userId");
  const [emp, setEmp] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:3000/employees/${userId}`).then((res) => {
      setEmp(res.data);
    });
  }, [userId]);

  if (!emp) return <div>Loading...</div>;

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 p-10 bg-gray-100">
        <div className="bg-white p-10 rounded-lg shadow-xl max-w-xl mx-auto">
          <h1 className="text-2xl font-bold mb-5">{emp.role === "admin" ? "Employee Details" : "Your Profile"}</h1>
          {emp.image && <img src={emp.image} className="w-32 h-32 rounded-full mb-4" />}
          <p><strong>Name:</strong> {emp.name}</p>
          <p><strong>Employee ID:</strong> {emp.employeeId}</p>
          <p><strong>Department:</strong> {emp.department}</p>
          <p><strong>Salary:</strong> ₹{emp.salary}</p>
          <p><strong>DOB:</strong> {emp.dob}</p>
          <p><strong>Gender:</strong> {emp.gender}</p>
          <p><strong>Marital Status:</strong> {emp.maritalStatus}</p>
        </div>
      </div>
    </div>
  );
}

