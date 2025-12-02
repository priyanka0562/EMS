// src/components/Register.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

/**
 * Basic register: can create an employee (role default employee).
 * Auto-assign department via dropdown.
 */

export default function Register() {
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
    department: ""
  });
  const [departments, setDepartments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:3000/departments").then(res => setDepartments(res.data || []));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.firstname || !form.email || !form.password) return alert("Name, email and password required");
    if (form.password !== form.confirmPassword) return alert("Passwords mismatch");

    const payload = {
      id: Date.now().toString(),
      firstname: form.firstname,
      lastname: form.lastname,
      email: form.email,
      password: form.password,
      department: form.department || "",
      salary: 0,
      attendanceRecords: []
    };

    try {
      await axios.post("http://localhost:3000/employees", payload);
      alert("Registered — please login");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert("Failed to register");
    }
  };

  return (
    <div className="p-8 bg-[#f8fafc] min-h-screen flex items-center justify-center">
      <form onSubmit={submit} className="bg-white p-6 rounded shadow max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4">Register</h1>

        <input className="border p-2 rounded w-full mb-2" placeholder="First name" value={form.firstname} onChange={(e)=>setForm({...form, firstname: e.target.value})} />
        <input className="border p-2 rounded w-full mb-2" placeholder="Last name" value={form.lastname} onChange={(e)=>setForm({...form, lastname: e.target.value})} />
        <input type="email" className="border p-2 rounded w-full mb-2" placeholder="Email" value={form.email} onChange={(e)=>setForm({...form, email: e.target.value})} />
        <input type="password" className="border p-2 rounded w-full mb-2" placeholder="Password" value={form.password} onChange={(e)=>setForm({...form, password: e.target.value})} />
        <input type="password" className="border p-2 rounded w-full mb-2" placeholder="Confirm Password" value={form.confirmPassword} onChange={(e)=>setForm({...form, confirmPassword: e.target.value})} />

        <select value={form.department} onChange={(e)=>setForm({...form, department: e.target.value})} className="border p-2 rounded w-full mb-4">
          <option value="">Select Department (optional)</option>
          {departments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
        </select>

        <div className="flex gap-3 justify-end">
          <button type="button" onClick={()=>navigate("/login")} className="px-4 py-2 border rounded">Cancel</button>
          <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">Register</button>
        </div>
      </form>
    </div>
  );
}
  