// src/components/DepartmentDetails.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function DepartmentDetails() {
  const { id } = useParams();
  const [department, setDepartment] = useState(null);
  const [allEmployees, setAllEmployees] = useState([]);
  const [deptEmployees, setDeptEmployees] = useState([]);
  const [newHead, setNewHead] = useState("");
  const isAdmin = localStorage.getItem("loggedInAdmin") === "true";

  const load = async () => {
    try {
      const [dRes, eRes] = await Promise.all([
        axios.get(`http://localhost:3000/departments/${id}`),
        axios.get("http://localhost:3000/employees")
      ]);
      setDepartment(dRes.data);
      setAllEmployees(eRes.data || []);
      const list = (eRes.data || []).filter(emp => emp.department === dRes.data.name);
      setDeptEmployees(list);
      setNewHead(dRes.data.head || "");
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { load(); }, [id]);

  const saveHead = async () => {
    try {
      await axios.put(`http://localhost:3000/departments/${id}`, { ...department, head: newHead });
      alert("Head saved");
      load();
    } catch (err) { console.error(err); }
  };

  if (!department) return <p>Loading...</p>;

  return (
    <div className="p-8 bg-[#f8fafc] min-h-screen">
      <h1 className="text-3xl font-bold mb-4">{department.name} Department</h1>

      <div className="bg-white p-4 rounded shadow mb-6 border">
        <h2 className="text-xl font-semibold">Head of Department</h2>

        {isAdmin ? (
          <div className="flex gap-3 mt-3">
            <select value={newHead} onChange={(e)=>setNewHead(e.target.value)} className="border p-2 rounded w-64">
              <option value="">Select Head</option>
              {allEmployees.map(emp => (
                <option key={emp.id} value={`${emp.firstname} ${emp.lastname}`}>{emp.firstname} {emp.lastname}</option>
              ))}
            </select>
            <button onClick={saveHead} className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
          </div>
        ) : (
          <p className="mt-3">{department.head || "Not Assigned"}</p>
        )}
      </div>

      <h2 className="text-2xl font-semibold mb-3">Employees</h2>
      {deptEmployees.length === 0 ? <p>No employees.</p> : (
        <ul className="space-y-3">
          {deptEmployees.map(emp => (
            <li key={emp.id} className="bg-white p-3 rounded shadow border flex justify-between">
              <span>{emp.firstname} {emp.lastname}</span>
              <span className="text-sm text-gray-500">{emp.email}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
