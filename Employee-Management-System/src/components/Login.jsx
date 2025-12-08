// src/components/Login.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { toast } from "react-toastify";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [userType, setUserType] = useState("admin");
  const navigate = useNavigate();
  const location = useLocation();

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
      let url =
        userType === "admin"
          ? "http://localhost:8081/auth/admin/login"
          : "http://localhost:8081/auth/employee/login";

      const res = await axios.post(url, {
        email: form.email,
        password: form.password,
      });

      if (res.data) {
        if (userType === "admin") {
          localStorage.setItem("loggedInAdmin", "true");
          toast.success("Admin login successful!", { autoClose: 1500 });
          setTimeout(() => navigate("/dashboard"), 1600);
        } else {
          localStorage.setItem("loggedInEmployee", "true");
          localStorage.setItem("loggedInEmployeeId", res.data.id);
          toast.success("Employee login successful!", { autoClose: 1500 });
          setTimeout(() => navigate("/employee/dashboard"), 1600);
        }
      } else {
        toast.error("Invalid credentials!");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Error during login!");
    }
  };

  return (
    <div
      className="flex justify-center items-center min-h-screen min-w-[1700px] p-4 backdrop-blur-md"
      style={{
        backgroundImage:
          "url('https://media.istockphoto.com/id/1495994665/photo/abstract-gray-empty-background.jpg?s=612x612&w=0&k=20&c=7bQIEzlvObArqCCKpl1ymjRvyDE-VX6tuOs-e0jPoDM=')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <form
        onSubmit={handleLogin}
        className="bg-opacity-90 backdrop-blur-sm p-8 rounded-lg shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center text-black mb-6">
          {userType === "admin" ? "Admin Login" : "Employee Login"}
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="input input-bordered w-full mb-3 border border-black rounded-lg text-black"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="input input-bordered w-full mb-4 border border-black rounded-lg text-black"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
        >
          {userType === "admin" ? "Admin Login" : "Employee Login"}
        </button>

        <p className="text-center mt-4 text-gray-800">
          {userType === "admin" ? "Employee Login?" : "Admin Login?"}{" "}
          <Link
            to={userType === "admin" ? "/employee-login" : "/login"}
            className="font-semibold text-gray-300"
          >
            Switch
          </Link>
        </p>
      </form>
    </div>
  );
}
