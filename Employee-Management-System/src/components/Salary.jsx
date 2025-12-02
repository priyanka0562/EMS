import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Salary() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/employees").then((res) => {
      setEmployees(res.data);
    });
  }, []);

  return (
    <div className="page-container">
      <div className="page-content">
        <h1 className="text-4xl font-bold mb-6">
          Salary Management 💰
        </h1>

        <div className="card-center">
          <table className="table-full">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Net Salary</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.firstname} {emp.lastname}</td>
                  <td>{emp.department}</td>
                  <td className="text-green-600 font-bold">
                    ₹{emp.netSalary || 0}
                  </td>
                  <td>
                    <Link to={`/salary/edit/${emp.id}`}>
                      <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded">
                        Assign Salary
                      </button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}
