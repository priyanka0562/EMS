// src/components/EmployeeProfile.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

export default function EmployeeProfile() {
  const loggedEmployeeId = localStorage.getItem("loggedInEmployeeId");
  const [employee, setEmployee] = useState(null);
  const [editData, setEditData] = useState({});
  const [loadingUpload, setLoadingUpload] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loggedEmployeeId) return;
    axios.get(`http://localhost:8081/employees/${loggedEmployeeId}`)
      .then(res => {
        setEmployee(res.data);
        setEditData({
          phone: res.data.phone,
          address: res.data.address,
          nationality: res.data.nationality,
          gender: res.data.gender,
          age: res.data.age
        });
      })
      .catch(err => console.error(err));
  }, [loggedEmployeeId]);

  const apiKey = "YOUR_IMGBB_API_KEY";

  const uploadToImgBB = async (file) => {
    if (!apiKey) { toast.error("imgBB API key not set"); return null; }
    const fd = new FormData();
    fd.append("image", file);
    try {
      setLoadingUpload(true);
      const res = await axios.post(`https://api.imgbb.com/1/upload?key=${apiKey}`, fd);
      setLoadingUpload(false);
      return res.data.data.url;
    } catch (err) {
      setLoadingUpload(false);
      console.error("Upload failed", err);
      toast.error("Image upload failed");
      return null;
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadToImgBB(file);
    if (!url) return;
    const updated = { ...employee, profilePic: url, adminUpdatedPhoto: false };
    try {
      await axios.put(`http://localhost:8081/employees/${employee.id}`, updated);
      setEmployee(updated);
      toast.success("Profile photo updated successfully");
    } catch (err) {
      console.error("Failed save", err);
      toast.error("Failed to save profile photo");
    }
  };

  const handleSaveAll = async () => {
    const updated = { ...employee, ...editData };
    try {
      await axios.put(`http://localhost:8081/employees/${employee.id}`, updated);
      setEmployee(updated);
      toast.success("Profile updated successfully");
    } catch (err) {
      console.error(err);
      toast.error("Failed to save profile");
    }
  };

  if (!employee) return <div className="p-8">Loading...</div>;

  const genderAvatars = {
    Male: "https://i.pravatar.cc/150?img=12",
    Female: "https://i.pravatar.cc/150?img=47",
    Other: "https://i.pravatar.cc/150?img=30"
  };

  const deptColors = {
    Engineering: "ring-blue-500",
    IT: "ring-gray-500",
    Finance: "ring-green-500",
    "Human Resources": "ring-purple-500",
    Sales: "ring-orange-500",
    Marketing: "ring-pink-500",
    Other: "ring-gray-300"
  };

  const avatarSrc = employee.profilePic || genderAvatars[employee.gender] || genderAvatars.Other;
  const ringClass = deptColors[employee.department] || deptColors.Other;

  return (
    <div
      className="min-h-screen min-w-[1700px] p-6"
      style={{
        backgroundImage:
          "url('https://img.freepik.com/free-photo/particle-lines-futuristic-gradient-background_53876-104053.jpg?semt=ais_hybrid&w=740&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />

      <div className="max-w-3xl mx-auto bg-blue-100 p-3 rounded shadow">
        <div className="flex flex-col items-center">
          <div className={`rounded-full p-1 ${ringClass}`}>
            <img src={avatarSrc} alt="avatar" className="w-28 h-28 rounded-full object-cover" />
          </div>

          <h2 className="text-2xl font-bold mt-4">
            {employee.firstname} {employee.lastname}
          </h2>
          <p className="text-gray-500">{employee.department}</p>

          <div className="mt-4">
            <label className="block mb-1 font-medium">Change Profile Photo</label>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="border p-2" />
            {loadingUpload && <p className="text-sm text-gray-500">Uploading...</p>}
          </div>
        </div>

        <hr className="my-6" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="font-semibold">Email</p>
            <p>{employee.email}</p>
          </div>

          <div>
            <p className="font-semibold">Phone</p>
            <input
              value={editData.phone}
              className="border p-2 w-full"
              onChange={(e)=>setEditData({...editData, phone: e.target.value})}
            />
          </div>

          <div>
            <p className="font-semibold">Address</p>
            <textarea
              value={editData.address}
              className="border p-2 w-full"
              onChange={(e)=>setEditData({...editData, address: e.target.value})}
            />
          </div>

          <div>
            <p className="font-semibold">Nationality</p>
            <input
              value={editData.nationality}
              className="border p-2 w-full"
              onChange={(e)=>setEditData({...editData, nationality: e.target.value})}
            />
          </div>

          <div>
            <p className="font-semibold">Gender</p>
            <select
              value={editData.gender}
              className="border p-2 w-full"
              onChange={(e)=>setEditData({...editData, gender: e.target.value})}
            >
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <p className="font-semibold">Age</p>
            <input
              value={editData.age}
              className="border p-2 w-full"
              onChange={(e)=>setEditData({...editData, age: e.target.value})}
            />
          </div>
        </div>

        <div className="mt-6 flex gap-4">
          <button
            onClick={() => navigate("/employee/dashboard")}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
          >
            &lt; Back
          </button>

          <button
            onClick={handleSaveAll}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
          >
            Save
          </button>
        </div>

      </div>
    </div>
  );
}
