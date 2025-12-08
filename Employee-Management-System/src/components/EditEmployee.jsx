// src/components/EditEmployee.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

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
    basic: basic,
    hra: 2000,
    incentives: 2000,
    bonus: 1000,
    deductions: 500,
    netSalary: basic + 2000 + 2000 + 1000 - 500,
    updatedAt: new Date().toISOString()
  };
};

export default function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:8081/employees/${id}`).then((res) => {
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

    if (
      !updatedSalary ||
      updatedSalary.basicSalary !== salaryByDept[form.department]
    ) {
      updatedSalary = generateSalary(form.department);
    }

    const updatedEmp = {
  ...form,
  salaryDetails: {
    id: form.salaryDetails?.id || null,
    basic: updatedSalary.basic,
    hra: updatedSalary.hra,
    incentives: updatedSalary.incentives,
    bonus: updatedSalary.bonus,
    deductions: updatedSalary.deductions,
    netSalary: updatedSalary.netSalary,
    updatedAt: new Date().toISOString()
  }
};


    try {
      await axios.put(`http://localhost:8081/employees/${id}`, updatedEmp);
      toast.success("Employee updated successfully!", { autoClose: 1500 });
      setTimeout(() => navigate("/employees"), 1800);
    } catch (err) {
      console.error(err);
      toast.error("Update failed!");
    }
  };

  return (
    <div
      className="p-10 min-h-screen min-w-[1700px] flex justify-center"
      style={{
        backgroundImage:
          "url('https://img.freepik.com/free-vector/office-interior-open-space-flat-design-vector-illustration-businessmen-talking-modern-meeting-room-conference-hall_126523-3102.jpg?semt=ais_hybrid&w=740&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <ToastContainer />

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

          {/* BUTTONS */}
          <div className="col-span-2 flex justify-between mt-6">

            <button
              type="button"
              onClick={() => navigate("/employees")}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
            >
              ← Back
            </button>

            <button
              type="submit"
              className="bg-blue-700 text-white px-3 py-2 rounded-lg hover:bg-blue-800"
            >
              Update Employee
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}
