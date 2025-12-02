// src/components/EmployeeSalary.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function EmployeeSalary() {
  const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const [details, setDetails] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:3000/employees/${loggedUser.id}`).then((res) => {
      setDetails(res.data.salaryDetails);
    });
  }, []);

  if (!details)
    return <p className="p-10 text-xl">Salary details not assigned yet...</p>;

  return (
    <div className="p-10 bg-blue-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-blue-700">
        My Salary Details 💵
      </h1>

      <div className="bg-white p-8 rounded-xl shadow-lg w-[50%]">

        <p className="text-lg"><b>Basic Salary:</b> ₹{details.basic}</p>
        <p className="text-lg"><b>HRA:</b> ₹{details.hra}</p>
        <p className="text-lg"><b>Incentives:</b> ₹{details.incentives}</p>
        <p className="text-lg"><b>Bonus:</b> ₹{details.bonus}</p>
        <p className="text-lg"><b>Deductions:</b> ₹{details.deductions}</p>

        <h2 className="text-2xl font-bold text-green-700 mt-4">
          Net Salary: ₹{details.netSalary}
        </h2>
      </div>
    </div>
  );
}
