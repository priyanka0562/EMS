// src/components/ViewSalary.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ViewSalary() {
  const [history, setHistory] = useState([]);
  const empId = localStorage.getItem("loggedInEmployeeId");
  const navigate = useNavigate();

  useEffect(() => {
    if (!empId) return;

    axios
      .get(`http://localhost:8081/employees/${empId}`)
      .then((res) => {
        setHistory(res.data.salaryHistory || []);
      })
      .catch((err) => console.log(err));
  }, [empId]);

  return (
    <div className="p-6 w-full flex justify-center">
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-lg p-6 border border-gray-200">

        {/* Heading */}
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
          Salary Credit History
        </h1>

        {/* Table */}
        <div className="overflow-x-auto rounded-lg border border-gray-300 shadow-sm">
          <table className="min-w-full border-collapse">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="border p-3 text-center font-semibold">S.No</th>
                <th className="border p-3 text-center font-semibold">Date</th>
                <th className="border p-3 text-center font-semibold">Time</th>
                <th className="border p-3 text-center font-semibold">Month</th>
                <th className="border p-3 text-center font-semibold">Net Salary</th>
              </tr>
            </thead>

            <tbody>
              {history.length > 0 ? (
                history.map((item, index) => (
                  <tr
                    key={index}
                    className="text-center even:bg-gray-50 hover:bg-gray-100 transition"
                  >
                    <td className="border p-3">{index + 1}</td>
                    <td className="border p-3">{item.date}</td>
                    <td className="border p-3">{item.time}</td>
                    <td className="border p-3">{item.month}</td>
                    <td className="border p-3 text-green-700 font-semibold">
                      ₹{item.amount}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    className="border p-4 text-center text-gray-500"
                    colSpan={5}
                  >
                    No Salary History Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Back Button */}
        <div className="flex justify-center mt-6">
          <button
            onClick={() => navigate("/employee/dashboard")}
            className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-2 rounded-md shadow-sm"
          >
            &lt; Back
          </button>
        </div>
      </div>
    </div>
  );
}
