// src/components/EmployeeDetails.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function EmployeeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const isAdmin = localStorage.getItem("loggedInAdmin") === "true";
  const loggedEmployeeId = localStorage.getItem("loggedInEmployeeId");

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEmployee = async () => {
      try {
        const res = await axios.get("http://localhost:3000/employees");

        let emp;

        if (isAdmin) {
          emp = res.data.find((e) => e.id === id);
        } else {
          emp = res.data.find((e) => e.id === loggedEmployeeId);
        }

        setEmployee(emp);
        setLoading(false);
      } catch (err) {
        console.error("Error loading profile:", err);
        setLoading(false);
      }
    };

    loadEmployee();
  }, [id, isAdmin]);

  if (loading) return <p className="p-10">Loading...</p>;

  if (!employee)
    return (
      <div className="p-10">
        <h1 className="text-3xl font-bold">Employee Not Found</h1>
        <p className="mt-3">This employee no longer exists.</p>
        <button
          onClick={() => navigate("/employees")}
          className="mt-4 bg-blue-600 text-white px-6 py-2 rounded"
        >
          Go Back
        </button>
      </div>
    );

  const salary = employee.salaryDetails || {};

  return (
    <div className="p-10 min-h-screen bg-[#f0fdf4]">
      <h1 className="text-4xl font-bold mb-6">Employee Details</h1>

      <div className="bg-white p-6 rounded shadow max-w-3xl">

        <div className="flex justify-center mb-6">
          <img
            src={
              employee.profilePic
                ? employee.profilePic
                : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
            }
            className="w-32 h-32 rounded-full border shadow"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-2"><strong>Employee ID:</strong> {employee.id}</div>
          <div className="p-2"><strong>Name:</strong> {employee.firstname} {employee.lastname}</div>
          <div className="p-2"><strong>Email:</strong> {employee.email}</div>
          <div className="p-2"><strong>Phone:</strong> {employee.phone}</div>
          <div className="p-2"><strong>Gender:</strong> {employee.gender}</div>
          <div className="p-2"><strong>Age:</strong> {employee.age}</div>
          <div className="p-2"><strong>Department:</strong> {employee.department}</div>
          <div className="p-2 col-span-2"><strong>Address:</strong> {employee.address}</div>
        </div>
      </div>

      {isAdmin && (
        <button
          onClick={() => navigate(`/edit-employee/${employee.id}`)}
          className="mt-6 bg-blue-600 text-white px-6 py-2 rounded"
        >
          Edit Employee
        </button>
      )}
    </div>
  );
}
