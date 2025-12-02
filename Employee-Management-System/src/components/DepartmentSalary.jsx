// src/components/DepartmentSalary.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function DepartmentSalary() {
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [dRes, eRes] = await Promise.all([
          axios.get("http://localhost:3000/departments"),
          axios.get("http://localhost:3000/employees")
        ]);
        setDepartments(dRes.data || []);
        setEmployees(eRes.data || []);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  const summaryFor = (deptName) => {
    const list = employees.filter(e => e.department === deptName);
    const salaries = list.map(e => Number(e.salary || 0));
    const total = salaries.reduce((a,b)=>a+b, 0);
    const avg = salaries.length ? (total / salaries.length).toFixed(2) : 0;
    const max = salaries.length ? Math.max(...salaries) : 0;
    const min = salaries.length ? Math.min(...salaries) : 0;
    return { total, avg, max, min, count: list.length };
  };

  return (
    <div className="p-8 bg-[#f8fafc] min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Department Salary Summary</h1>

      <table className="w-full bg-white border shadow rounded">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Department</th>
            <th className="p-2 border">Employees</th>
            <th className="p-2 border">Total Salary</th>
            <th className="p-2 border">Avg Salary</th>
            <th className="p-2 border">Highest</th>
            <th className="p-2 border">Lowest</th>
          </tr>
        </thead>
        <tbody>
          {departments.map(d => {
            const s = summaryFor(d.name);
            return (
              <tr key={d.id} className="text-center">
                <td className="p-2 border">{d.name}</td>
                <td className="p-2 border">{s.count}</td>
                <td className="p-2 border">₹{s.total}</td>
                <td className="p-2 border">₹{s.avg}</td>
                <td className="p-2 border">₹{s.max}</td>
                <td className="p-2 border">₹{s.min}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
