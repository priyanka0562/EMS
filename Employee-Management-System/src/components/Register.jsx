// src/components/Register.jsx
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Register() {
  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
    department: "",
  });

  useEffect(() => {
    axios
      .get("http://localhost:8081/departments")
      .then((res) => setDepartments(res.data || []));
  }, []);

  // -----------------------------
  // CHANGES DONE INSIDE handleSubmit
  // -----------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.firstname || !form.email || !form.password) {
      toast.warning("Please fill all required fields");
      return;
    }

    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    // 💥 FIXED: Payload corrected to match backend Employee entity
    const payload = {
      firstname: form.firstname,
      lastname: form.lastname,
      email: form.email,
      password: form.password,
      department: form.department,

      // Required fields to prevent backend null mapping errors
      phone: "",
      gender: "",
      age: 0,
      address: "",
      nationality: "",
      profilePic: "",

      // Relations — backend expects them
      salaryDetails: null,
      salaryHistory: [],
    };

    try {
      await axios.post("http://localhost:8081/auth/employee/register", payload);

      toast.success("Registration successful!", { autoClose: 1500 });
      setTimeout(() => navigate("/login"), 1600);
    } catch (err) {
      console.log(err);
      toast.error("Registration failed!");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-[#eef1f6] min-w-[1700px] px-4"
      style={{
        backgroundImage:
          "url('https://media.istockphoto.com/id/1495994665/photo/abstract-gray-empty-background.jpg?s=612x612&w=0&k=20&c=7bQIEzlvObArqCCKpl1ymjRvyDE-VX6tuOs-e0jPoDM=')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="bg-white w-full max-w-md p-8 rounded-xl shadow">
        <h2 className="text-3xl font-semibold mb-6 text-center text-gray-800">
          Create Your Account
        </h2>

        <form onSubmit={handleSubmit}>
          {/* First name */}
          <div className="mb-3">
            <label className="text-sm font-semibold">First Name *</label>
            <input
              className="border w-full p-2 mt-1 rounded"
              placeholder="Enter first name"
              value={form.firstname}
              onChange={(e) =>
                setForm({ ...form, firstname: e.target.value })
              }
            />
          </div>

          {/* Last name */}
          <div className="mb-3">
            <label className="text-sm font-semibold">Last Name</label>
            <input
              className="border w-full p-2 mt-1 rounded"
              placeholder="Enter last name"
              value={form.lastname}
              onChange={(e) =>
                setForm({ ...form, lastname: e.target.value })
              }
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="text-sm font-semibold">Email *</label>
            <input
              type="email"
              className="border w-full p-2 mt-1 rounded"
              placeholder="Enter email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="text-sm font-semibold">Password *</label>
            <input
              type="password"
              className="border w-full p-2 mt-1 rounded"
              placeholder="Enter password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-3">
            <label className="text-sm font-semibold">
              Confirm Password *
            </label>
            <input
              type="password"
              className="border w-full p-2 mt-1 rounded"
              placeholder="Re-enter password"
              value={form.confirmPassword}
              onChange={(e) =>
                setForm({ ...form, confirmPassword: e.target.value })
              }
            />
          </div>

          {/* Department */}
          {/* <div className="mb-4">
            <label className="text-sm font-semibold">Department</label>
            <select
              className="border w-full p-2 mt-1 rounded"
              value={form.department}
              onChange={(e) =>
                setForm({ ...form, department: e.target.value })
              }
            >
              <option value="">Select Department</option>
              {departments.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div> */}

          {/* Buttons */}
          <div className="flex justify-between mt-6">
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="px-5 py-2 bg-blue-600 text-white rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 text-white rounded-lg"
            >
              Register
            </button>
          </div>
        </form>

        {/* Already have account */}
        <p className="text-center mt-4 text-sm text-gray-600">
          Already have an account?{" "}
          <span
            className="text-blue-600 cursor-pointer"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
