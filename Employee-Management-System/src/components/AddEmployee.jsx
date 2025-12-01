import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API_URL = "http://localhost:3000/employees";

export default function AddEmployee() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    employeeId: "",
    dob: "",
    department: "",
    gender: "",
    maritalStatus: "",
    salary: "",          // <-- ADDED
    image: "",
  });

  const [previewImage, setPreviewImage] = useState(null);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((f) => ({ ...f, image: reader.result }));
      setPreviewImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const finalData = {
      ...form,
      id: crypto.randomUUID(),
      employeeId:
        form.employeeId || `EMP${Math.floor(1000 + Math.random() * 9000)}`,
      salary: Number(form.salary),     // <-- ADDED
    };

    try {
      await axios.post(API_URL, finalData);

      toast.success("New Employee Added Successfully!");

      setTimeout(() => navigate("/employees"), 1500);
    } catch (err) {
      console.error("Add employee error:", err);
      toast.error("Failed to add employee.");
    }
  };

  return (
    <div className="flex min-h-screen min-w-[1700px]">
      <Sidebar />

      <main className="flex-1 p-10 bg-gray-100">
        <h1 className="text-3xl font-bold mb-6">Add New Employee👤</h1><br />

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow w-full max-w-3xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="Full Name"
              className="border p-3 rounded"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />

            <input
              type="text"
              placeholder="Employee ID (optional)"
              className="border p-3 rounded"
              value={form.employeeId}
              onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
            />

            <input
              type="date"
              className="border p-3 rounded"
              value={form.dob}
              onChange={(e) => setForm({ ...form, dob: e.target.value })}
              required
            />

            <input
              type="text"
              placeholder="Department"
              className="border p-3 rounded"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              required
            />

            <select
              className="border p-3 rounded"
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>

            <select
              className="border p-3 rounded"
              value={form.maritalStatus}
              onChange={(e) =>
                setForm({ ...form, maritalStatus: e.target.value })
              }
              required
            >
              <option value="">Marital Status</option>
              <option value="Single">Single</option>
              <option value="Married">Married</option>
              <option value="Divorced">Divorced</option>
            </select>

            {/* --- SALARY FIELD ADDED --- */}
            <input
              type="number"
              placeholder="Salary"
              className="border p-3 rounded"
              value={form.salary}
              onChange={(e) => setForm({ ...form, salary: e.target.value })}
              required
            />

            <div className="col-span-2">
              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
                className="border p-2 rounded w-full"
              />
            </div>

            {previewImage && (
              <div className="col-span-2">
                <img
                  src={previewImage}
                  alt="preview"
                  className="w-32 h-32 rounded-full border shadow"
                />
              </div>
            )}
          </div>

          <div className="mt-6">
            <button className="bg-teal-600 text-white px-6 py-2 rounded">
              Add Employee
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
