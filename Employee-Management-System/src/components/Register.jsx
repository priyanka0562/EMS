// src/components/RegisterForms.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function RegisterForms() {
  const navigate = useNavigate();

  // Admin form state
  const [adminForm, setAdminForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Employee form state
  const [employeeForm, setEmployeeForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Admin submit
  const handleAdminSubmit = async (e) => {
    e.preventDefault();

    if (adminForm.password !== adminForm.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const res = await axios.get("http://localhost:3000/users");
      const exists = res.data.find((u) => u.email === adminForm.email);

      if (exists) {
        alert("Admin already exists!");
        return;
      }

      await axios.post("http://localhost:3000/users", adminForm);
      alert("Admin registration successful!");
      navigate("/login"); // Admin login page
    } catch (error) {
      console.error(error);
      alert("Error registering admin");
    }
  };

  // Employee submit
  const handleEmployeeSubmit = async (e) => {
    e.preventDefault();

    if (employeeForm.password !== employeeForm.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const res = await axios.get("http://localhost:3000/employees");
      const exists = res.data.find((u) => u.email === employeeForm.email);

      if (exists) {
        alert("Employee already exists!");
        return;
      }

      await axios.post("http://localhost:3000/employees", employeeForm);
      alert("Employee registration successful!");
      navigate("/employee-login"); // Employee login page
    } catch (error) {
      console.error(error);
      alert("Error registering employee");
    }
  };

  return (
    <div className="flex justify-center items-start min-h-screen min-w-[1700px] bg-gray-100 p-10 gap-10">
      {/* Admin Register Form */}
      <form
        onSubmit={handleAdminSubmit}
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md border border-gray-300"
      >
        <h2 className="text-2xl font-bold text-center mb-6 text-teal-700">
          Admin Register
        </h2>

        <input
          type="text"
          placeholder="Firstname"
          className="input input-bordered w-full mb-3 rounded-lg border border-gray-400"
          value={adminForm.firstname}
          onChange={(e) =>
            setAdminForm({ ...adminForm, firstname: e.target.value })
          }
          required
        />
        <input
          type="text"
          placeholder="Lastname"
          className="input input-bordered w-full mb-3 rounded-lg border border-gray-400"
          value={adminForm.lastname}
          onChange={(e) =>
            setAdminForm({ ...adminForm, lastname: e.target.value })
          }
          required
        />
        <input
          type="email"
          placeholder="Email"
          className="input input-bordered w-full mb-3 rounded-lg border border-gray-400"
          value={adminForm.email}
          onChange={(e) =>
            setAdminForm({ ...adminForm, email: e.target.value })
          }
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="input input-bordered w-full mb-3 rounded-lg border border-gray-400"
          value={adminForm.password}
          onChange={(e) =>
            setAdminForm({ ...adminForm, password: e.target.value })
          }
          required
        />
        <input
          type="password"
          placeholder="Confirm Password"
          className="input input-bordered w-full mb-4 rounded-lg border border-gray-400"
          value={adminForm.confirmPassword}
          onChange={(e) =>
            setAdminForm({ ...adminForm, confirmPassword: e.target.value })
          }
          required
        />

        <button className="w-full bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-700">
          Submit
        </button>

        <p className="text-center mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-teal-700 font-semibold">
            Admin Login
          </Link>
        </p>
      </form>

      {/* Employee Register Form */}
      <form
        onSubmit={handleEmployeeSubmit}
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md border border-gray-300"
      >
        <h2 className="text-2xl font-bold text-center mb-6 text-blue-700">
          Employee Register
        </h2>

        <input
          type="text"
          placeholder="Firstname"
          className="input input-bordered w-full mb-3 rounded-lg border border-gray-400"
          value={employeeForm.firstname}
          onChange={(e) =>
            setEmployeeForm({ ...employeeForm, firstname: e.target.value })
          }
          required
        />
        <input
          type="text"
          placeholder="Lastname"
          className="input input-bordered w-full mb-3 rounded-lg border border-gray-400"
          value={employeeForm.lastname}
          onChange={(e) =>
            setEmployeeForm({ ...employeeForm, lastname: e.target.value })
          }
          required
        />
        <input
          type="email"
          placeholder="Email"
          className="input input-bordered w-full mb-3 rounded-lg border border-gray-400"
          value={employeeForm.email}
          onChange={(e) =>
            setEmployeeForm({ ...employeeForm, email: e.target.value })
          }
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="input input-bordered w-full mb-3 rounded-lg border border-gray-400"
          value={employeeForm.password}
          onChange={(e) =>
            setEmployeeForm({ ...employeeForm, password: e.target.value })
          }
          required
        />
        <input
          type="password"
          placeholder="Confirm Password"
          className="input input-bordered w-full mb-4 rounded-lg border border-gray-400"
          value={employeeForm.confirmPassword}
          onChange={(e) =>
            setEmployeeForm({ ...employeeForm, confirmPassword: e.target.value })
          }
          required
        />

        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
          Submit
        </button>

        <p className="text-center mt-4">
          Already have an account?{" "}
          <Link to="/employee-login" className="text-blue-700 font-semibold">
            Employee Login
          </Link>
        </p>
      </form>
    </div>
  );
}
