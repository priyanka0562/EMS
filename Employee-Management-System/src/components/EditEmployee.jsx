// src/components/EditEmployee.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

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

// Salary Structure
const generateSalary = (dept) => {
  const basic = salaryByDept[dept] || salaryByDept.Other;

  return {
    basicSalary: basic,
    incentives: 2000,
    bonus: 1000,
    deductions: 500,
    netSalary: basic + 2000 + 1000 - 500
  };
};

export default function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:3000/employees/${id}`).then((res) => {
      setForm(res.data);
    });
  }, [id]);

  if (!form) return <p className="p-10 text-xl">Loading...</p>;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let updatedSalary = form.salaryDetails;

    if (!updatedSalary || updatedSalary.basicSalary !== salaryByDept[form.department]) {
      updatedSalary = generateSalary(form.department);
    }

    const updatedEmp = {
      ...form,
      salaryDetails: updatedSalary
    };

    try {
      await axios.put(`http://localhost:3000/employees/${id}`, updatedEmp);
      alert("Employee updated successfully!");
      navigate("/employees");
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  return (
    <div className="p-10 bg-gray-100 min-h-screen flex justify-center">
      <div className="bg-white p-10 rounded-xl shadow-xl w-[60%]">

        <h2 className="text-3xl font-bold mb-8 text-gray-800">Edit Employee</h2>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">

          {/* FIRST NAME */}
          <div>
            <label className="font-semibold text-gray-700">First Name</label>
            <input
              type="text"
              name="firstname"
              value={form.firstname}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              required
            />
          </div>

          {/* LAST NAME */}
          <div>
            <label className="font-semibold text-gray-700">Last Name</label>
            <input
              type="text"
              name="lastname"
              value={form.lastname}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              required
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="font-semibold text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              required
            />
          </div>

          {/* PHONE */}
          <div>
            <label className="font-semibold text-gray-700">Phone</label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              required
            />
          </div>

          {/* GENDER */}
          <div>
            <label className="font-semibold text-gray-700">Gender</label>
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              required
            >
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>

          {/* AGE */}
          <div>
            <label className="font-semibold text-gray-700">Age</label>
            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              required
            />
          </div>

          {/* ADDRESS */}
          <div className="col-span-2">
            <label className="font-semibold text-gray-700">Address</label>
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              required
            />
          </div>

          {/* NATIONALITY */}
          <div>
            <label className="font-semibold text-gray-700">Nationality</label>
            <input
              type="text"
              name="nationality"
              value={form.nationality}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              required
            />
          </div>

          {/* DEPARTMENT */}
          <div>
            <label className="font-semibold text-gray-700">Department</label>
            <select
              name="department"
              value={form.department}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              required
            >
              <option>Engineering</option>
              <option>IT</option>
              <option>Finance</option>
              <option>Human Resources</option>
              <option>Sales</option>
              <option>Marketing</option>
              <option>Other</option>
            </select>
          </div>

          {/* SUBMIT */}
          <div className="col-span-2 flex justify-center mt-6">
            <button className="bg-blue-700 text-white px-6 py-2 rounded-lg hover:bg-blue-800">
              Update Employee
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
