// src/components/EmployeeSalary.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function EmployeeSalary() {
  const empId = localStorage.getItem("loggedInEmployeeId");
  const [details, setDetails] = useState(null);
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!empId) return;

    axios
      .get(`http://localhost:8081/employees/${empId}`)
      .then((res) => {
        setDetails(res.data.salaryDetails);
        setHistory(res.data.salaryHistory || []);
      })
      .catch((err) => console.log(err));
  }, [empId]);

  if (!details)
    return <p className="p-0 text-xl">Salary details not assigned yet...</p>;

  return (
    <div
      className="p-20 w-full min-w-[1700px] min-h-screen"
      style={{
        backgroundImage:
          "url('https://img.freepik.com/free-photo/particle-lines-futuristic-gradient-background_53876-104053.jpg?semt=ais_hybrid&w=740&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <h1 className="text-3xl font-bold mb-6">My Salary Details 💵</h1>

      {/* Current Salary Table */}
      <table className="min-w-full border-collapse border border-gray-300 mb-8">
        <tbody>
          <tr>
            <td className="border p-2 font-semibold">Basic Salary</td>
            <td className="border p-2">₹{details.basic}</td>
          </tr>
          <tr>
            <td className="border p-2 font-semibold">HRA</td>
            <td className="border p-2">₹{details.hra}</td>
          </tr>
          <tr>
            <td className="border p-2 font-semibold">Incentives</td>
            <td className="border p-2">₹{details.incentives}</td>
          </tr>
          <tr>
            <td className="border p-2 font-semibold">Bonus</td>
            <td className="border p-2">₹{details.bonus}</td>
          </tr>
          <tr>
            <td className="border p-2 font-semibold">Deductions</td>
            <td className="border p-2">₹{details.deductions}</td>
          </tr>
          <tr>
            <td className="border p-2 font-semibold">Net Salary</td>
            <td className="border p-2 text-green-600 font-bold">
              ₹{details.netSalary}
            </td>
          </tr>
          <tr>
            <td className="border p-2 font-semibold">Last Updated</td>
            <td className="border p-2">{details.updatedAt}</td>
          </tr>
        </tbody>
      </table>

      {/* Salary History Table */}
      <h2 className="text-2xl font-bold mb-4">Salary Credit History 🔍</h2>
      <div className="overflow-x-auto border border-gray-300 mb-6">
        <table className="min-w-full border-collapse border border-gray-300">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2 text-center">S.No</th>
              <th className="border p-2 text-center">Date</th>
              <th className="border p-2 text-center">Time</th>
              <th className="border p-2 text-center">Month</th>
              <th className="border p-2 text-center">Net Salary</th>
            </tr>
          </thead>

          <tbody>
            {history.length > 0 ? (
              history.map((item, index) => (
                <tr key={index} className="text-center">
                  <td className="border p-2">{index + 1}</td>
                  <td className="border p-2">{item.date}</td>
                  <td className="border p-2">{item.time}</td>
                  <td className="border p-2">{item.month}</td>
                  <td className="border p-2">₹{item.amount}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="border p-2 text-center" colSpan={5}>
                  No Salary History Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Back Button */}
      <button
        onClick={() => navigate("/employee/dashboard")}
        className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
      >
        &lt; Back to Dashboard
      </button>
    </div>
  );
}
