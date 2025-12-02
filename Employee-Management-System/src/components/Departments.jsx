// src/components/Departments.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [newDept, setNewDept] = useState("");
  const [editDept, setEditDept] = useState(null);
  const isAdmin = localStorage.getItem("loggedInAdmin") === "true";

  const fetchDepartments = async () => {
    try {
      const res = await axios.get("http://localhost:3000/departments");
      setDepartments(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const addDepartment = async () => {
    if (!newDept.trim()) return alert("Enter department name");
    try {
      await axios.post("http://localhost:3000/departments", { id: Date.now().toString(), name: newDept, head: "" });
      setNewDept("");
      fetchDepartments();
    } catch (err) { console.error(err); }
  };

  const updateDepartment = async (id) => {
    if (!editDept.name.trim()) return alert("Name required");
    try {
      await axios.put(`http://localhost:3000/departments/${id}`, editDept);
      setEditDept(null);
      fetchDepartments();
    } catch (err) { console.error(err); }
  };

  const deleteDepartment = async (id) => {
    if (!window.confirm("Delete?")) return;
    try {
      await axios.delete(`http://localhost:3000/departments/${id}`);
      fetchDepartments();
    } catch (err) { console.error(err); }
  };

  return (
    <div className="p-8 bg-[#f8fafc] min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Departments</h1>

      {isAdmin && (
        <div className="mb-6 flex gap-3">
          <input value={editDept ? editDept.name : newDept} onChange={(e)=> editDept ? setEditDept({...editDept, name: e.target.value}) : setNewDept(e.target.value)} className="border p-2 rounded w-80" placeholder="Department name" />
          {editDept ? (
            <>
              <button onClick={()=> updateDepartment(editDept.id)} className="bg-blue-600 text-white px-4 py-2 rounded">Update</button>
              <button onClick={()=> setEditDept(null)} className="bg-gray-600 text-white px-4 py-2 rounded">Cancel</button>
            </>
          ) : (
            <button onClick={addDepartment} className="bg-green-600 text-white px-4 py-2 rounded">Add</button>
          )}
        </div>
      )}

      <ul className="space-y-4">
        {departments.map(d => (
          <li key={d.id} className="bg-white p-4 rounded shadow flex justify-between items-center border hover:bg-teal-50">
            <div onClick={() => window.location.href = `/departments/${d.id}`} className="cursor-pointer">
              <h3 className="text-lg font-medium">{d.name}</h3>
              <small className="text-gray-500">Head: {d.head || "Not assigned"}</small>
            </div>

            {isAdmin && (
              <div className="flex gap-2">
                <button onClick={(e)=>{ e.stopPropagation(); setEditDept(d); }} className="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
                <button onClick={(e)=>{ e.stopPropagation(); deleteDepartment(d.id); }} className="bg-red-600 text-white px-3 py-1 rounded">Delete</button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
