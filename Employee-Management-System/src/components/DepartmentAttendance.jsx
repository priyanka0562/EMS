// src/components/DepartmentAttendance.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

/**
 * DepartmentAttendance - shows attendance stats per department
 * We assume employees have `attendanceRecords` = [{date:"YYYY-MM-DD", status:"present"|"absent"}]
 */

export default function DepartmentAttendance() {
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

  const compute = (deptName) => {
    const list = employees.filter(e => e.department === deptName);
    let totalRecords = 0;
    let presentCount = 0;
    list.forEach(emp => {
      const recs = emp.attendanceRecords || [];
      totalRecords += recs.length;
      presentCount += recs.filter(r => r.status === "present").length;
    });
    const attendanceRate = totalRecords ? ((presentCount / totalRecords) * 100).toFixed(2) : "0.00";
    return { totalEmployees: list.length, totalRecords, presentCount, attendanceRate };
  };

  return (
    <div className="p-8 bg-[#f8fafc] min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Department Attendance Stats</h1>

      <div className="grid gap-4">
        {departments.map(d => {
          const s = compute(d.name);
          return (
            <div key={d.id} className="bg-white p-4 rounded shadow border">
              <h2 className="text-xl font-semibold mb-2">{d.name}</h2>
              <p>Total Employees: {s.totalEmployees}</p>
              <p>Total Records: {s.totalRecords}</p>
              <p>Present Count: {s.presentCount}</p>
              <p>Attendance Rate: {s.attendanceRate}%</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
