// src/components/EmployeeProfile.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

/*
  Employee can update own profile (including photo).
  Gender-based default avatar, department border colors applied.
*/
export default function EmployeeProfile() {
  const loggedEmployeeId = localStorage.getItem("loggedInEmployeeId");
  const [employee, setEmployee] = useState(null);
  const [loadingUpload, setLoadingUpload] = useState(false);

  useEffect(() => {
    if (!loggedEmployeeId) return;
    axios.get(`http://localhost:3000/employees/${loggedEmployeeId}`)
      .then(res => setEmployee(res.data))
      .catch(err => console.error(err));
  }, [loggedEmployeeId]);

  const apiKey = "YOUR_IMGBB_API_KEY"; // replace

  const uploadToImgBB = async (file) => {
    if (!apiKey) { alert("imgBB API key not set"); return null; }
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
      return null;
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadToImgBB(file);
    if (!url) return alert("Upload failed");
    // update db
    const updated = { ...employee, profilePic: url, adminUpdatedPhoto: false }; // employee upload
    try {
      await axios.put(`http://localhost:3000/employees/${employee.id}`, updated);
      setEmployee(updated);
      alert("Profile photo updated.");
    } catch (err) {
      console.error("Failed save", err);
      alert("Failed to save profile photo");
    }
  };

  const handleFieldSave = async (field, value) => {
    const updated = { ...employee, [field]: value };
    try {
      await axios.put(`http://localhost:3000/employees/${employee.id}`, updated);
      setEmployee(updated);
    } catch (err) {
      console.error("Failed save", err);
      alert("Failed to save");
    }
  };

  if (!employee) return <div className="p-8">Loading...</div>;

  // gender-based default avatars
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
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
        <div className="flex flex-col items-center">
          <div className={`rounded-full p-1 ${ringClass}`}>
            <img src={avatarSrc} alt="avatar" className="w-28 h-28 rounded-full object-cover" />
          </div>

          <h2 className="text-2xl font-bold mt-4">{employee.firstname} {employee.lastname}</h2>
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
            <input defaultValue={employee.phone} className="border p-2 w-full" onBlur={(e)=>handleFieldSave("phone", e.target.value)} />
            <p className="text-sm text-gray-400">Edit phone and click outside to save</p>
          </div>

          <div>
            <p className="font-semibold">Address</p>
            <textarea defaultValue={employee.address} className="border p-2 w-full" onBlur={(e)=>handleFieldSave("address", e.target.value)} />
            <p className="text-sm text-gray-400">Edit address and click outside to save</p>
          </div>

          <div>
            <p className="font-semibold">Nationality</p>
            <input defaultValue={employee.nationality} className="border p-2 w-full" onBlur={(e)=>handleFieldSave("nationality", e.target.value)} />
          </div>

          <div>
            <p className="font-semibold">Gender</p>
            <select defaultValue={employee.gender} className="border p-2 w-full" onBlur={(e)=>handleFieldSave("gender", e.target.value)}>
              <option>Male</option><option>Female</option><option>Other</option>
            </select>
          </div>

          <div>
            <p className="font-semibold">Age</p>
            <input defaultValue={employee.age} className="border p-2 w-full" onBlur={(e)=>handleFieldSave("age", e.target.value)} />
          </div>
        </div>
      </div>
    </div>
  );
}
