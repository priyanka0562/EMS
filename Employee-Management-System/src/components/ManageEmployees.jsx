// src/components/ManageEmployees.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function ManageEmployees() {
  const [list, setList] = useState([]);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:3000/employees");
      setList(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        await axios.delete(`http://localhost:3000/employees/${id}`);
        fetchEmployees(); // Refresh table
      } catch (err) {
        console.log(err);
      }
    }
  };

  return (
    <div className="flex min-h-screen min-w-[1700px]">
     <Sidebar/>
      

      <div className="flex-1 p-8 bg-green-50">
        <h1 className="text-2xl font-bold mb-6">Employee Details</h1>
        <table className="border border-black w-3/4 text-center">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">ID</th>
              <th className="border p-2">First Name</th>
              <th className="border p-2">Last Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Phone</th>
              <th className="border p-2">Gender</th>
              <th className="border p-2">Age</th>
              <th className="border p-2">Address</th>
              <th className="border p-2">Nationality</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {list.map((emp) => (
              <tr key={emp.id}>
                <td className="border p-2">{emp.id}</td>
                <td className="border p-2">{emp.firstname}</td>
                <td className="border p-2">{emp.lastname}</td>
                <td className="border p-2">{emp.email}</td>
                <td className="border p-2">{emp.phone}</td>
                <td className="border p-2">{emp.gender}</td>
                <td className="border p-2">{emp.age}</td>
                <td className="border p-2">{emp.address}</td>
                <td className="border p-2">{emp.nationality}</td>
                <td className="border p-2 flex justify-center gap-2">
                  <Link
                    to={`/edit-employee/${emp.id}`}
                    className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(emp.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
