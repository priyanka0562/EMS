import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ManageEmployees() {
  const [employees, setEmployees] = useState([]);

  const API_URL = "http://localhost:3000/employees";
  const navigate = useNavigate();

  // FETCH EMPLOYEES
  const fetchEmployees = async () => {
    const res = await axios.get(API_URL);
    setEmployees(res.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // DELETE EMPLOYEE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this employee?")) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchEmployees();

      toast.success("Employee Data deleted successfully!");
    } catch (err) {
      console.error("Delete error:", err);
      toast.error("Failed to delete employee.");
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 p-6 bg-green-50 min-w-[1450px]">
        <div className="flex gap-80 mb-6">
          <h1 className="text-3xl font-bold ">Manage Employees 👥</h1>

          <button
            onClick={() => navigate("/add-employee")}
            className="bg-teal-600 text-white px-4 py-2 rounded shadow-md hover:bg-teal-700"
          >
            Add New Employee
          </button>
        </div>

        {/* TABLE */}
        <table className="w-3/4 bg-white shadow-md rounded-lg">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-3">#</th>
              <th className="p-3">Name</th>
              <th className="p-3">Employee ID</th>
              <th className="p-3">Department</th>
              <th className="p-3">Gender</th>
              <th className="p-3">Marital Status</th>
              <th className="p-3">Salary</th> {/* <-- SALARY ADDED */}
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp, idx) => (
              <tr key={emp.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{idx + 1}</td>
                <td className="p-3">{emp.name}</td>
                <td className="p-3">{emp.employeeId}</td>
                <td className="p-3">{emp.department}</td>
                <td className="p-3">{emp.gender}</td>
                <td className="p-3">{emp.maritalStatus}</td>
                <td className="p-3">{emp.salary}</td> {/* <-- SALARY ADDED */}

                <td className="p-3 flex gap-3">
                  <button
                    onClick={() => navigate(`/employee/${emp.id}`)}
                    className="btn-view"
                  >
                    View
                  </button>

                  <button
                    onClick={() => navigate(`/edit-employee/${emp.id}`)}
                    className="btn-edit"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(emp.id)}
                    className="btn-delete"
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
