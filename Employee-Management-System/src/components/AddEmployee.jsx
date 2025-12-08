import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

// Salary Mapping
const salaryByDept = {
  Engineering: 45000,
  IT: 42000,
  Finance: 40000,
  "Human Resources": 38000,
  Sales: 36000,
  Marketing: 37000,
  Other: 30000
};

// Auto Salary Structure
const generateSalary = (dept) => {
  const basic = salaryByDept[dept] || salaryByDept.Other;

  return {
    basic: basic,
    hra: 2000,
    incentives: 2000,
    bonus: 1000,
    deductions: 500,
    netSalary: basic + 2000 + 1000 - 500,
    updatedAt: new Date().toISOString()
  };
};

export default function AddEmployee() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    gender: "",
    age: "",
    address: "",
    nationality: "",
    department: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.department) {
      toast.error("Please select a department!");
      return;
    }

    const salaryDetails = generateSalary(form.department);

    const newEmployee = {
      ...form,
      password: form.firstname + "@123", // auto password
      profilePic: "",
      salaryDetails,
      salaryHistory: []
    };

    try {
      await axios.post("http://localhost:8081/employees", newEmployee);

      toast.success("Employee Added Successfully!");

      setTimeout(() => {
        navigate("/employees");
      }, 1500);
    } catch (err) {
      console.error("AddEmployee Error:", err.response?.data || err);
      toast.error("Failed to add employee!");
    }
  };

  return (
    <div className="p-10 bg-gray-100 min-h-screen min-w-[1700px] flex justify-center">
      <div className="bg-white p-10 rounded-xl shadow-xl w-[60%]">

        <button
          onClick={() => navigate("/employees")}
          className="mb-5 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-900"
        >
          ← Back
        </button>

        <h2 className="text-3xl font-bold mb-8 text-gray-800">
          Add New Employee 👤
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">

          <div>
            <label className="font-semibold text-gray-700">First Name</label>
            <input
              type="text"
              name="firstname"
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              required
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">Last Name</label>
            <input
              type="text"
              name="lastname"
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              required
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              required
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">Phone</label>
            <input
              type="text"
              name="phone"
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              required
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">Gender</label>
            <select
              name="gender"
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              required
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>

          <div>
            <label className="font-semibold text-gray-700">Age</label>
            <input
              type="number"
              name="age"
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              required
            />
          </div>

          <div className="col-span-2">
            <label className="font-semibold text-gray-700">Address</label>
            <input
              type="text"
              name="address"
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              required
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">Nationality</label>
            <input
              type="text"
              name="nationality"
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              required
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">Department</label>
            <select
              name="department"
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              required
            >
              <option value="">Select Department</option>
              <option>Engineering</option>
              <option>IT</option>
              <option>Finance</option>
              <option>Human Resources</option>
              <option>Sales</option>
              <option>Marketing</option>
              <option>Other</option>
            </select>
          </div>

          <div className="col-span-2 flex justify-center mt-6">
            <button className="bg-blue-700 text-white px-6 py-2 rounded-lg hover:bg-blue-800">
              Add Employee
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
