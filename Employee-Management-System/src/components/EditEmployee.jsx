import axios from "axios"; 
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "./Sidebar";
import { toast } from "react-toastify";

const API_URL = "http://localhost:3000/employees";

export default function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    employeeId: "",
    dob: "",
    department: "",
    gender: "",
    maritalStatus: "",
    salary: "",       // ⭐ ADDED SALARY
    image: "",
  });

  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    if (!id) return;
    axios
      .get(`${API_URL}/${id}`)
      .then((res) => {
        setForm(res.data);
        setPreviewImage(res.data.image);
      })
      .catch((err) => {
        console.error("Fetch employee for edit:", err);
        toast.error("Failed to load employee!");
        navigate("/employees");
      });
  }, [id, navigate]);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((f) => ({ ...f, image: reader.result }));
      setPreviewImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API_URL}/${id}`, form);
      toast.success("Employee updated successfully!");
      setTimeout(() => navigate("/employees"), 1500);
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Failed to update employee.");
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 p-10 bg-gray-100">
        <h1 className="text-3xl font-bold mb-6">Edit Employee</h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow w-full max-w-3xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="Full Name"
              className="border p-3 rounded"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />

            <input
              type="text"
              placeholder="Employee ID"
              className="border p-3 rounded"
              value={form.employeeId}
              onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
            />

            <input
              type="date"
              className="border p-3 rounded"
              value={form.dob}
              onChange={(e) => setForm({ ...form, dob: e.target.value })}
              required
            />

            <input
              type="text"
              placeholder="Department"
              className="border p-3 rounded"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              required
            />

            <select
              className="border p-3 rounded"
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>

            <select
              className="border p-3 rounded"
              value={form.maritalStatus}
              onChange={(e) =>
                setForm({ ...form, maritalStatus: e.target.value })
              }
              required
            >
              <option value="">Marital Status</option>
              <option value="Single">Single</option>
              <option value="Married">Married</option>
              <option value="Divorced">Divorced</option>
            </select>

            {/* ⭐ SALARY INPUT ADDED ⭐ */}
            <input
              type="number"
              placeholder="Salary"
              className="border p-3 rounded"
              value={form.salary}
              onChange={(e) => setForm({ ...form, salary: e.target.value })}
              required
            />

            <div className="col-span-2">
              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
                className="border p-2 rounded w-full"
              />
            </div>

            {previewImage && (
              <div className="col-span-2">
                <img
                  src={previewImage}
                  alt="preview"
                  className="w-32 h-32 rounded-full border shadow"
                />
              </div>
            )}
          </div>

          <div className="mt-6">
            <button className="bg-blue-600 text-white px-6 py-2 rounded">
              Update Employee
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
