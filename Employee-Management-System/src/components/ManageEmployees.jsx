// src/components/ManageEmployees.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

/**
 * ManageEmployees - shows employees with search + department filter + badges.
 * Admin can view/edit/delete and transfer via Edit page.
 * Employee sees read-only list (optional: can be limited to their department elsewhere).
 */

export default function ManageEmployees() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState("All");
  const [loading, setLoading] = useState(false);

  const isAdmin = localStorage.getItem("loggedInAdmin") === "true";

  const loadData = async () => {
    setLoading(true);
    try {
      const [empRes, deptRes] = await Promise.all([
        axios.get("http://localhost:3000/employees"),
        axios.get("http://localhost:3000/departments")
      ]);
      setEmployees(empRes.data || []);
      setDepartments(deptRes.data || []);
    } catch (err) {
      console.error("Load error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Combined filter
  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      (emp.firstname || "").toLowerCase().includes(search.toLowerCase()) ||
      (emp.lastname || "").toLowerCase().includes(search.toLowerCase()) ||
      (emp.email || "").toLowerCase().includes(search.toLowerCase());

    const matchesDept = filterDept === "All" || (emp.department || "") === filterDept;
    return matchesSearch && matchesDept;
  });

  // color class for department badge
  const badgeClass = (deptName) => {
    if (!deptName) return "bg-gray-600";
    const d = deptName.toLowerCase();
    if (d.includes("engineer")) return "bg-blue-600";
    if (d.includes("finance")) return "bg-green-600";
    if (d.includes("human") || d.includes("hr")) return "bg-purple-600";
    if (d.includes("sales")) return "bg-indigo-600";
    return "bg-gray-600";
  };

  return (
    <div className="p-8 bg-[#f8fafc] min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Employee Management</h1>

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
          <option value="All">All Departments</option>
          {departments.map((d) => (
            <option key={d.id} value={d.name}>
              {d.name}
            </option>
          ))}
        </select>

        {isAdmin && (
          <Link to="/add-employee" className="ml-auto bg-green-600 text-white px-4 py-2 rounded">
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
              <th className="p-2 border">Salary</th>
              {isAdmin && <th className="p-2 border">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map((emp) => (
              <tr key={emp.id} className="border-t">
                <td className="p-2">
                  {emp.firstname} {emp.lastname}
                </td>

                <td className="p-2">{emp.email}</td>
                <td className="p-2">
                  <span className={`text-white px-3 py-1 rounded-full ${badgeClass(emp.department)}`}>
                    {emp.department || "Not Assigned"}
                  </span>
                </td>

                <td className="font-semibold text-green-600">
                  ₹{emp.netSalary || 0}
                </td>
                
                {isAdmin && (
                  <td className="p-2 flex gap-2">
                    <Link to={`/employee/${emp.id}`} className="bg-blue-600 text-white px-3 py-1 rounded">View</Link>
                    <Link to={`/edit-employee/${emp.id}`} className="bg-yellow-600 text-white px-3 py-1 rounded">Edit</Link>
                    <button
                      onClick={async () => {
                        if (!window.confirm("Delete employee?")) return;
                        try {
                          await axios.delete(`http://localhost:3000/employees/${emp.id}`);
                          loadData();
                        } catch (err) {
                          console.error(err);
                        }
                      }}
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
    </div>
  );
}
