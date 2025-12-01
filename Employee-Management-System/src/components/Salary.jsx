import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "./Sidebar";

export default function Salary() {
  const API = "http://localhost:3000/employees";
  const [list, setList] = useState([]);

  useEffect(() => {
    axios.get(API).then((res) => {
      setList(res.data);
    });
  }, []);

  return (
    <div className="flex min-h-screen min-w-[1700px]">
      <Sidebar />

      <div className="flex-1 p-8 bg-green-50">
        <h1 className="text-2xl font-bold mb-6">Employee Salary Details💸</h1><br />

        <table className="w-2/4 bg-white shadow rounded">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-3">Name</th>
              <th className="p-3">Department</th>
              <th className="p-3">Salary</th>
            </tr>
          </thead>

          <tbody>
            {list.map((emp) => (
              <tr key={emp.id} className="border-b">
                <td className="p-3">{emp.name}</td>
                <td className="p-3">{emp.department}</td>
                <td className="p-3 font-semibold">₹{emp.salary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
