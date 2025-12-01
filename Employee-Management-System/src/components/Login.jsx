// src/components/Login.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link, useLocation } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [userType, setUserType] = useState("admin"); // default admin
  const navigate = useNavigate();
  const location = useLocation();

  // Detect login type based on URL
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
          localStorage.setItem("loggedInAdminData", JSON.stringify(user));
          localStorage.setItem("firstname", user.firstname);
          navigate("/dashboard");
        } else {
          alert("Invalid admin credentials!");
        }
      } else {
        // ✅ Employee login
        res = await axios.get("http://localhost:3000/employees");
        user = res.data.find(
          (u) => u.email === form.email && u.password === form.password
        );

        if (user) {
          localStorage.setItem("loggedInEmployee", "true");
          localStorage.setItem("loggedInEmployeeData", JSON.stringify(user));
          localStorage.setItem("firstname", user.firstname);

          // ✅ Save employee ID for profile creation/fetch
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
    <div className="flex justify-center items-center min-h-screen bg-gray-100 min-w-[1700px]">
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

        <p className="text-center mt-4">
          Already have an account?{" "}
          <Link
            to={userType === "admin" ? "/login" : "/employee-login"}
            className={`font-semibold ${
              userType === "admin" ? "text-teal-700" : "text-blue-700"
            }`}
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
