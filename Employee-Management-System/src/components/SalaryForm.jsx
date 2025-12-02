import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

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
    netSalary: 0
  });

  useEffect(() => {
    axios.get(`http://localhost:3000/employees/${id}`).then((res) => {
      setEmp(res.data);

      if (res.data) {
        setSalary({
          basic: res.data.basic || "",
          hra: res.data.hra || "",
          incentives: res.data.incentives || "",
          bonus: res.data.bonus || "",
          deductions: res.data.deductions || "",
          netSalary: res.data.netSalary || 0
        });
      }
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
    await axios.patch(`http://localhost:3000/employees/${id}`, salary);
    navigate("/salary");
  };

  if (!emp) return <div className="p-5 text-xl">Loading...</div>;

  return (
    <div className="page-container">
      <div className="page-content">

        <div className="form-card">

          <h2 className="form-title">
            Salary For <br />
            {emp.firstname} {emp.lastname}
          </h2>

          {/* GRID FORM FIELDS */}
          <div className="form-grid">
            <div>
              <label className="font-semibold">Basic Salary</label>
              <input
                name="basic"
                type="number"
                value={salary.basic}
                onChange={handleChange}
                className="border border-gray-400 w-full p-2 rounded"
                placeholder="Enter basic salary"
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
                placeholder="Enter HRA"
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
                placeholder="Enter incentives"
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
                placeholder="Enter bonus"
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
                placeholder="Enter deductions"
              />
            </div>
          </div>

          {/* NET SALARY */}
          <h3 className="mt-5 text-xl font-bold text-green-600">
            Net Salary: ₹{salary.netSalary}
          </h3>

          <button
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
