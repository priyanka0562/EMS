// src/components/ManageEmployees.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ManageEmployees() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState("All");
  const [loading, setLoading] = useState(false);

  const isAdmin = localStorage.getItem("loggedInAdmin") === "true";
  const navigate = useNavigate();

  const loadData = async () => {
    setLoading(true);

    try {
      const empRes = await axios.get("http://localhost:8081/employees");
      setEmployees(empRes.data || []);

      if (localStorage.getItem("employeeAdded") === "true") {
        toast.success("New Employee Added Successfully!");
        localStorage.removeItem("employeeAdded");
      }

    } catch (err) {
      console.error("Load error:", err);
      toast.error("Failed to load employees");
    }

    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const departments = [
    "All",
    "Engineering",
    "IT",
    "Finance",
    "Human Resources",
    "Sales",
    "Marketing",
    "Other"
  ];

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      (emp.firstname || "").toLowerCase().includes(search.toLowerCase()) ||
      (emp.lastname || "").toLowerCase().includes(search.toLowerCase()) ||
      (emp.email || "").toLowerCase().includes(search.toLowerCase());

    const matchesDept =
      filterDept === "All" || emp.department === filterDept;

    return matchesSearch && matchesDept;
  });

  const badgeClass = (deptName) => {
    if (!deptName) return "bg-gray-600";
    const d = deptName.toLowerCase();

    if (d.includes("engineer")) return "bg-blue-600";
    if (d.includes("finance")) return "bg-green-600";
    if (d.includes("human") || d.includes("hr")) return "bg-purple-600";
    if (d.includes("sales")) return "bg-indigo-600";

    return "bg-gray-600";
  };

  const deleteEmployee = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;

    try {
      await axios.delete(`http://localhost:8081/employees/${id}`);
      toast.success("Employee deleted!");
      loadData();
    } catch (err) {
      console.error(err);
      toast.error("Delete failed!");
    }
  };

  return (
    <div
      className="p-8 min-h-screen min-w-[1700px]"
      style={{
        backgroundImage:
          "url('https://img.freepik.com/free-vector/office-interior-open-space-flat-design-vector-illustration-businessmen-talking-modern-meeting-room-conference-hall_126523-3102.jpg')",
        backgroundSize: "cover",
      }}
    >
      <ToastContainer />

      <h1 className="text-3xl font-bold mb-6">Employee Management 👤</h1>

      <div className="flex gap-4 mb-6 items-center">
        <input
          type="text"
          placeholder="Search employees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded p-2 w-80"
        />

        <select
          value={filterDept}
          onChange={(e) => setFilterDept(e.target.value)}
          className="border rounded p-2"
        >
          {departments.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>

        {isAdmin && (
          <Link
            to="/add-employee"
            className="ml-auto bg-green-600 text-white px-4 py-2 rounded"
          >
            Add Employee
          </Link>
        )}
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : filteredEmployees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <table className="w-full bg-white border shadow rounded">
          <thead className="bg-gray-100">
            <tr className="text-left">
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Department</th>
              <th className="p-2 border">Net Salary</th>
              {isAdmin && <th className="p-2 border">Actions</th>}
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.map((emp) => (
              <tr key={emp.id} className="border-t">
                <td className="p-2">{emp.firstname} {emp.lastname}</td>
                <td className="p-2">{emp.email}</td>

                <td className="p-2">
                  <span
                    className={`text-white px-3 py-1 rounded-full ${badgeClass(
                      emp.department
                    )}`}
                  >
                    {emp.department || "Not Assigned"}
                  </span>
                </td>

                <td className="font-semibold text-green-600">
                  ₹{emp.salaryDetails?.netSalary || 0}
                </td>

                {isAdmin && (
                  <td className="p-2 flex gap-2">
                    <Link
                      to={`/employee/${emp.id}`}
                      className="bg-blue-600 text-white px-3 py-1 rounded"
                    >
                      View
                    </Link>

                    <Link
                      to={`/edit-employee/${emp.id}`}
                      className="bg-yellow-600 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => deleteEmployee(emp.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <br />

      <button
        onClick={() => navigate("/dashboard")}
        className="bg-gray-600 text-white px-6 py-3 rounded"
      >
        ← Back
      </button>
    </div>
  );
}
