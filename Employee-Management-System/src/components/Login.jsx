// src/components/Login.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link, useLocation } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [userType, setUserType] = useState("admin");
  const navigate = useNavigate();
  const location = useLocation();

  // FIXED: Prevent infinite render loop
  useEffect(() => {
    if (location.pathname === "/employee-login") {
      setUserType("employee");
    } else {
      setUserType("admin");
    }
  }, [location.pathname]);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      let res, user;

      if (userType === "admin") {
        res = await axios.get("http://localhost:3000/users");
        user = res.data.find(
          (u) => u.email === form.email && u.password === form.password
        );

        if (user) {
          localStorage.setItem("loggedInAdmin", "true");
          navigate("/dashboard");
        } else {
          alert("Invalid admin credentials!");
        }
      } else {
        res = await axios.get("http://localhost:3000/employees");
        user = res.data.find(
          (u) => u.email === form.email && u.password === form.password
        );

        if (user) {
          localStorage.setItem("loggedInEmployee", "true");
          localStorage.setItem("loggedInEmployeeId", user.id);
          navigate("/employee/dashboard");
        } else {
          alert("Invalid employee credentials!");
        }
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Error during login");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md"
      >
        <h2
          className={`text-2xl font-bold text-center mb-6 ${
            userType === "admin" ? "text-teal-700" : "text-blue-700"
          }`}
        >
          {userType === "admin" ? "Admin Login" : "Employee Login"}
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="input input-bordered w-full mb-3 border border-black rounded-lg"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="input input-bordered w-full mb-4 border border-black rounded-lg"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        <button
          type="submit"
          className={`w-full text-white py-2 rounded-lg ${
            userType === "admin"
              ? "bg-teal-600 hover:bg-teal-700"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {userType === "admin" ? "Admin Login" : "Employee Login"}
        </button>

        {/* Toggle link */}
        <p className="text-center mt-4">
          {userType === "admin" ? "Employee Login?" : "Admin Login?"}{" "}
          <Link
            to={userType === "admin" ? "/employee-login" : "/login"}
            className={`font-semibold ${
              userType === "admin" ? "text-teal-700" : "text-blue-700"
            }`}
          >
            Switch
          </Link>
        </p>
      </form>
    </div>
  );
}
