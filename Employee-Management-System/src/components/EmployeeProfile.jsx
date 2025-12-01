import React, { useState, useEffect } from "react";
import axios from "axios";

export default function EmployeeProfile() {
  const [profile, setProfile] = useState(null); // null = not loaded yet
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    gender: "",
    age: "",
    address: "",
    nationality: "",
    profilePic: null,
  });

  const userId = localStorage.getItem("loggedInEmployeeId"); // ID saved on login

  useEffect(() => {
    if (!userId) return;

    const fetchProfile = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/employees/${userId}`);
        const emp = res.data;

        // ✅ Show profile if main fields are already filled
        const profileExists =
          emp.firstname && emp.lastname && emp.email && emp.phone;

        if (profileExists) {
          setProfile(emp); // show profile details
        } else {
          // Show form only if profile is incomplete
          setForm({
            firstname: emp.firstname || "",
            lastname: emp.lastname || "",
            email: emp.email || "",
            phone: emp.phone || "",
            gender: emp.gender || "",
            age: emp.age || "",
            address: emp.address || "",
            nationality: emp.nationality || "",
            profilePic: emp.profilePic || null,
          });
        }
      } catch (err) {
        console.error(err);
        alert("Failed to load profile");
      }
    };

    fetchProfile();
  }, [userId]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({ ...form, [name]: files ? files[0] : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:3000/employees/${userId}`, form);
      alert("Profile saved successfully!");
      setProfile(form); // switch to display mode after save
    } catch (err) {
      console.error(err);
      alert("Failed to save profile");
    }
  };

  if (profile) {
    return (
      <div className="p-6 max-w-2xl mx-auto bg-white shadow-lg rounded-lg mt-6">
        <h2 className="text-2xl font-bold mb-4 text-center">My Profile</h2>
        <p><strong>First Name:</strong> {profile.firstname}</p>
        <p><strong>Last Name:</strong> {profile.lastname}</p>
        <p><strong>Email:</strong> {profile.email}</p>
        <p><strong>Phone:</strong> {profile.phone}</p>
        <p><strong>Gender:</strong> {profile.gender}</p>
        <p><strong>Age:</strong> {profile.age}</p>
        <p><strong>Address:</strong> {profile.address}</p>
        <p><strong>Nationality:</strong> {profile.nationality}</p>
      </div>
    );
  }

  // Show form only if profile does not exist yet
  return (
    <div className="p-6 max-w-2xl mx-auto bg-white shadow-lg rounded-lg mt-6">
      <h2 className="text-2xl font-bold mb-4 text-center">Create Your Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="firstname"
          placeholder="First Name"
          value={form.firstname}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="text"
          name="lastname"
          placeholder="Last Name"
          value={form.lastname}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <textarea
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="nationality"
          placeholder="Nationality"
          value={form.nationality}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Save Profile
        </button>
      </form>
    </div>
  );
}
