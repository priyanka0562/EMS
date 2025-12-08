// src/components/Departments.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [newDept, setNewDept] = useState("");
  const [editDept, setEditDept] = useState(null);
  const isAdmin = localStorage.getItem("loggedInAdmin") === "true";
  const navigate = useNavigate();

  const fetchDepartments = async () => {
    try {
      const res = await axios.get("http://localhost:8081/departments");
      setDepartments(res.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load departments");
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const addDepartment = async () => {
    if (!newDept.trim()) return toast.warning("Enter department name");

    try {
      await axios.post("http://localhost:8081/departments", {
        name: newDept.trim(),
        head: "",
      });
      setNewDept("");
      toast.success("Department added successfully");
      fetchDepartments();
    } catch (err) {
      console.error(err);
      toast.error("Failed to add department");
    }
  };

  const updateDepartment = async (id) => {
    if (!editDept.name.trim()) return toast.warning("Name required");
    try {
      await axios.put(`http://localhost:8081/departments/${id}`, {
        id: editDept.id,
        name: editDept.name.trim(),
        head: editDept.head || "",
      });
      setEditDept(null);
      toast.success("Department updated successfully");
      fetchDepartments();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update department");
    }
  };

  const deleteDepartment = async (id) => {
    if (!window.confirm("Delete?")) return;
    try {
      await axios.delete(`http://localhost:8081/departments/${id}`);
      toast.success("Department deleted successfully");
      fetchDepartments();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete department");
    }
  };

  return (
    <div
      className="p-8 min-h-screen min-w-[1700px] relative"
      style={{
        backgroundImage:
          "url('https://img.freepik.com/free-vector/office-interior-open-space-flat-design-vector-illustration-businessmen-talking-modern-meeting-room-conference-hall_126523-3102.jpg?semt=ais_hybrid&w=740&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <h1 className="text-3xl font-bold mb-6">Departments</h1>

      {isAdmin && (
        <div className="mb-6 flex gap-3">
          <input
            value={editDept ? editDept.name : newDept}
            onChange={(e) =>
              editDept
                ? setEditDept({ ...editDept, name: e.target.value })
                : setNewDept(e.target.value)
            }
            className="border p-2 rounded w-80"
            placeholder="Department name"
          />

          {editDept ? (
            <>
              <button
                onClick={() => updateDepartment(editDept.id)}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Update
              </button>

              <button
                onClick={() => setEditDept(null)}
                className="bg-gray-600 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={addDepartment}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Add
            </button>
          )}
        </div>
      )}

      {/* LIST OF DEPARTMENTS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {departments.map((d) => (
          <div
            key={d.id}
            className="bg-white p-4 rounded shadow flex justify-between items-center border hover:bg-teal-50 cursor-pointer transition-transform transform hover:scale-105"
            onClick={() => navigate(`/departments/${d.id}`)}
          >
            <div>
              <h3 className="text-lg font-medium">{d.name}</h3>
              <small className="text-gray-500">
                Head: {d.head || "Not assigned"}
              </small>
            </div>

            {isAdmin && (
              <div className="flex gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditDept(d);
                  }}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteDepartment(d.id);
                  }}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* BACK BUTTON */}
      <button
        onClick={() => navigate("/dashboard")}
        className="fixed bottom-5 left-5 bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-700"
      >
        Back
      </button>
    </div>
  );
}
