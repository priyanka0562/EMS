// src/components/SalaryForm.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export default function SalaryForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [emp, setEmp] = useState(null);
  const [salary, setSalary] = useState({
    basic: "",
    hra: "",
    incentives: "",
    bonus: "",
    deductions: "",
    netSalary: 0,
    updatedAt: "",
  });

  useEffect(() => {
    axios.get(`http://localhost:8081/employees/${id}`).then((res) => {
      setEmp(res.data);
      if (res.data.salaryDetails) setSalary({ ...res.data.salaryDetails });
    });
  }, [id]);

  const calculateNet = (s) => {
    const b = Number(s.basic || 0);
    const h = Number(s.hra || 0);
    const i = Number(s.incentives || 0);
    const bn = Number(s.bonus || 0);
    const d = Number(s.deductions || 0);
    return b + h + i + bn - d;
  };

  const handleChange = (e) => {
    const updated = { ...salary, [e.target.name]: e.target.value };
    updated.netSalary = calculateNet(updated);
    setSalary(updated);
  };

  const saveSalary = async () => {
  try {
    const now = new Date();
    const dateTime = now.toLocaleString("en-IN", {
      dateStyle: "full",
      timeStyle: "medium",
    });

    // convert empty string → 0
    const cleanNumbers = (obj) => {
      const cleaned = { ...obj };
      Object.keys(cleaned).forEach(key => {
        if (cleaned[key] === "" || cleaned[key] === null) {
          cleaned[key] = 0;
        }
      });
      return cleaned;
    };

    const finalData = cleanNumbers({
      ...salary,
      netSalary: calculateNet(salary),
      updatedAt: dateTime,
    });

    // Fetch employee
    const empRes = await axios.get(`http://localhost:8081/employees/${id}`);
    const empData = empRes.data;

    // Salary history
    const historyEntry = {
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString(),
      month: now.toLocaleString("en-IN", { month: "long" }),
      amount: finalData.netSalary,
    };

    const updatedHistory = empData.salaryHistory || [];
    updatedHistory.push(historyEntry);

    // PATCH request
    await axios.patch(`http://localhost:8081/employees/${id}`, {
      salaryDetails: finalData,
      salaryHistory: updatedHistory
    });

    toast.success("Salary Updated Successfully!", { autoClose: 2000 });

    setTimeout(() => {
      navigate("/salary");
    }, 2100);

  } catch (err) {
    console.error(err);
    toast.error("Failed to save salary!");
  }
};

  if (!emp) return <div className="p-5 text-xl">Loading...</div>;

  return (
    <div
      className="page-container min-w-[1750px] min-h-screen p-10"
      style={{
        backgroundImage:
          "url('https://img.freepik.com/free-vector/office-interior-open-space-flat-design-vector-illustration-businessmen-talking-modern-meeting-room-conference-hall_126523-3102.jpg?semt=ais_hybrid&w=740&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="page-content ml-100">
        <div className="form-card">
          <h2 className="form-title">
            Salary For <br />
            {emp.firstname} {emp.lastname}
          </h2>

          <div className="form-grid">
            <div>
              <label className="font-semibold">Basic Salary</label>
              <input
                name="basic"
                type="number"
                value={salary.basic}
                onChange={handleChange}
                className="border border-gray-400 w-full p-2 rounded"
              />
            </div>

            <div>
              <label className="font-semibold">HRA</label>
              <input
                name="hra"
                type="number"
                value={salary.hra}
                onChange={handleChange}
                className="border border-gray-400 w-full p-2 rounded"
              />
            </div>

            <div>
              <label className="font-semibold">Incentives</label>
              <input
                name="incentives"
                type="number"
                value={salary.incentives}
                onChange={handleChange}
                className="border border-gray-400 w-full p-2 rounded"
              />
            </div>

            <div>
              <label className="font-semibold">Bonus</label>
              <input
                name="bonus"
                type="number"
                value={salary.bonus}
                onChange={handleChange}
                className="border border-gray-400 w-full p-2 rounded"
              />
            </div>

            <div>
              <label className="font-semibold">Deductions</label>
              <input
                name="deductions"
                type="number"
                value={salary.deductions}
                onChange={handleChange}
                className="border border-gray-400 w-full p-2 rounded"
              />
            </div>
          </div>

          <h3 className="mt-5 text-xl font-bold text-green-600">
            Net Salary: ₹{salary.netSalary}
          </h3>

          <button
            type="button"
            onClick={saveSalary}
            className="mt-5 bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded"
          >
            Save Salary
          </button>
        </div>
      </div>
    </div>
  );
}
