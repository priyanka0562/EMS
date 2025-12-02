// src/components/EmployeeDashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

/*
  Enhanced employee dashboard with quick cards:
  - Profile summary
  - Salary summary
  - Department info
  - Quick links
*/
export default function EmployeeDashboard() {
  const navigate = useNavigate();
  const employeeId = localStorage.getItem("loggedInEmployeeId");
  const [employee, setEmployee] = useState(null);
  const [department, setDepartment] = useState(null);

  useEffect(() => {
    if (!employeeId) return;
    axios.get(`http://localhost:3000/employees/${employeeId}`)
      .then(res => {
        setEmployee(res.data);
        if (res.data.department) {
          axios.get("http://localhost:3000/departments")
            .then(dres => {
              const dept = (dres.data || []).find(d => d.name === res.data.department);
              setDepartment(dept || null);
            }).catch(()=>{});
        }
      })
      .catch(err => {
        console.error(err);
        navigate("/employee-login");
      });
  }, [employeeId, navigate]);

  if (!employee) return <div className="p-8">Loading...</div>;

  const salary = employee.salaryDetails || {};
  const avatar = employee.profilePic || (employee.gender === "Female" ? "https://i.pravatar.cc/150?img=47" : (employee.gender === "Male" ? "https://i.pravatar.cc/150?img=12" : "https://i.pravatar.cc/150?img=30"));
  const deptColors = { Engineering: "border-blue-400", IT: "border-gray-400", Finance: "border-green-400", "Human Resources": "border-purple-400", Sales: "border-orange-400", Marketing: "border-pink-400", Other: "border-gray-300" };
  const ring = deptColors[employee.department] || deptColors.Other;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white p-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* left: profile card */}
        <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center">
          <div className={`rounded-full p-1 ${ring}`}>
            <img src={avatar} alt="avatar" className="w-28 h-28 rounded-full object-cover" />
          </div>
          <h3 className="text-xl font-bold mt-3">{employee.firstname} {employee.lastname}</h3>
          <p className="text-sm text-gray-500">{employee.department}</p>
          <div className="mt-4 w-full">
            <Link to="/employee/profile" className="block text-center bg-blue-600 text-white py-2 rounded">View Profile</Link>
            <Link to="/employee/salary" className="block text-center bg-green-600 text-white py-2 rounded mt-3">View Salary</Link>
            <button onClick={()=>{ localStorage.clear(); window.location.href="/employee-login"; }} className="block w-full mt-3 bg-red-500 text-white py-2 rounded">Logout</button>
          </div>
        </div>

        {/* middle: salary summary */}
        <div className="md:col-span-2 bg-white p-6 rounded-lg shadow transform transition hover:scale-[1.01]">
          <h3 className="text-xl font-semibold mb-4">Salary Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-green-50 rounded">
              <p className="text-sm text-gray-600">Basic Salary</p>
              <p className="text-2xl font-bold">₹{salary.basicSalary || 0}</p>
            </div>
            <div className="p-4 bg-yellow-50 rounded">
              <p className="text-sm text-gray-600">Incentives + Bonus</p>
              <p className="text-2xl font-bold">₹{( (salary.incentives||0) + (salary.bonus||0) )}</p>
            </div>
            <div className="p-4 bg-red-50 rounded">
              <p className="text-sm text-gray-600">Deductions</p>
              <p className="text-2xl font-bold text-red-600">₹{salary.deductions || 0}</p>
            </div>
            <div className="p-4 bg-blue-50 rounded">
              <p className="text-sm text-gray-600">Net Salary</p>
              <p className="text-2xl font-bold text-blue-700">₹{salary.netSalary || 0}</p>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-lg font-semibold">Department Overview</h4>
            <p className="text-sm text-gray-600">{department?.description || "No department description available."}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
