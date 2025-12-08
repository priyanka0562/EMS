// src/components/DepartmentDetails.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function DepartmentDetails() {
  const { id } = useParams();
  const [department, setDepartment] = useState(null);
  const [allEmployees, setAllEmployees] = useState([]);
  const [deptEmployees, setDeptEmployees] = useState([]);
  const [newHead, setNewHead] = useState("");
  const isAdmin = localStorage.getItem("loggedInAdmin") === "true";
  const navigate = useNavigate();

  const load = async () => {
    try {
      const [dRes, eRes] = await Promise.all([
        axios.get(`http://localhost:8081/departments/${id}`),
        axios.get("http://localhost:8081/employees"),
      ]);

      const dept = dRes.data;
      const employees = eRes.data || [];

      setDepartment(dept);
      setAllEmployees(employees);

      const list = employees.filter(
        (emp) => emp.department === dept.name
      );
      setDeptEmployees(list);

      setNewHead(dept.head || "");
    } catch (err) {
      console.error(err);
      toast.error("Failed to load department details");
      setTimeout(() => navigate("/departments"), 1000);
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  const saveHead = async () => {
    if (!newHead) {
      toast.warning("Select a head");
      return;
    }
    try {
      await axios.put(`http://localhost:8081/departments/${id}`, {
        id: department.id,
        name: department.name,
        head: newHead,
      });
      toast.success("Head saved successfully!");
      setTimeout(() => navigate("/departments"), 1000);
    } catch (err) {
      console.error(err);
      toast.error("Failed to save head");
      setTimeout(() => navigate("/departments"), 1000);
    }
  };

  if (!department) return <p className="p-5 text-xl">Loading...</p>;

  return (
    <div
      className="p-8 min-h-screen min-w-[1700px] relative"
      style={{
        backgroundImage:
          "url('https://img.freepik.com/free-vector/office-interior-open-space-flat-design-vector-illustration-businessmen-talking-modern-meeting-room-conference-hall_126523-3102.jpg?semt=ais_hybrid&w=740&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <h1 className="text-3xl font-bold mb-4">
        {department.name} Department
      </h1>

      <div className="bg-white p-4 rounded shadow mb-6 border">
        <h2 className="text-xl font-semibold">Head of Department</h2>

        {isAdmin ? (
          <div className="flex gap-3 mt-3">
            <select
              value={newHead}
              onChange={(e) => setNewHead(e.target.value)}
              className="border p-2 rounded w-64"
            >
              <option value="">Select Head</option>
              {deptEmployees.map((emp) => (
                <option
                  key={emp.id}
                  value={`${emp.firstname} ${emp.lastname}`}
                >
                  {emp.firstname} {emp.lastname}
                </option>
              ))}
            </select>

            <button
              onClick={saveHead}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Save
            </button>
          </div>
        ) : (
          <p className="mt-3">{department.head || "Not Assigned"}</p>
        )}
      </div>

      <h2 className="text-2xl font-semibold mb-3">Employees</h2>

      {deptEmployees.length === 0 ? (
        <p>No employees.</p>
      ) : (
        <ul className="space-y-3">
          {deptEmployees.map((emp) => (
            <li
              key={emp.id}
              className="bg-white p-3 rounded shadow border flex justify-between"
            >
              <span>
                {emp.firstname} {emp.lastname}
              </span>
              <span className="text-sm text-gray-500">{emp.email}</span>
            </li>
          ))}
        </ul>
      )}

      {/* BACK BUTTON */}
      <button
        onClick={() => navigate("/departments")}
        className="fixed bottom-5 left-5 bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-700"
      >
        Back
      </button>
    </div>
  );
}
