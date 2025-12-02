import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function AdminRegister() {
  const navigate = useNavigate();
  const SECRET_KEY = "I_AM_ADMIN"; // << CHANGE THIS TO ANY STRONG SECRET KEY

  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
    secretKey: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (form.secretKey !== SECRET_KEY) {
      alert("Invalid Admin Secret Key! Access Denied.");
      return;
    }

    const newAdmin = {
      id: crypto.randomUUID(),
      firstname: form.firstname,
      lastname: form.lastname,
      email: form.email,
      password: form.password,
      role: "admin"
    };

    try {
      await axios.post("http://localhost:3000/users", newAdmin);
      alert("Admin registered successfully!");
      navigate("/login"); // Admin will login through normal login page
    } catch (err) {
      console.error(err);
      alert("Failed to register admin");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 shadow-lg rounded-lg w-full max-w-md"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-red-700">
          Admin Registration
        </h2>

        <input
          type="text"
          placeholder="First name"
          className="input input-bordered w-full mb-3 border border-black rounded-lg p-2"
          value={form.firstname}
          onChange={(e) => setForm({ ...form, firstname: e.target.value })}
          required
        />

        <input
          type="text"
          placeholder="Last name"
          className="input input-bordered w-full mb-3 border border-black rounded-lg p-2"
          value={form.lastname}
          onChange={(e) => setForm({ ...form, lastname: e.target.value })}
          required
        />

        <input
          type="email"
          placeholder="Email"
          className="input input-bordered w-full mb-3 border border-black rounded-lg p-2"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="input input-bordered w-full mb-3 border border-black rounded-lg p-2"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        <input
          type="password"
          placeholder="Confirm Password"
          className="input input-bordered w-full mb-3 border border-black rounded-lg p-2"
          value={form.confirmPassword}
          onChange={(e) =>
            setForm({ ...form, confirmPassword: e.target.value })
          }
          required
        />

        <input
          type="password"
          placeholder="Enter Admin Secret Key"
          className="input input-bordered w-full mb-3 border border-black rounded-lg p-2"
          value={form.secretKey}
          onChange={(e) => setForm({ ...form, secretKey: e.target.value })}
          required
        />

        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg mt-4"
        >
          Register Admin
        </button>

        <p className="text-center mt-3">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-semibold">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
