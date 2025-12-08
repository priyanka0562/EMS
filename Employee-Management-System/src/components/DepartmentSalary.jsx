// src/components/DepartmentSalary.jsx
import axios from "axios";
import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";

export default function DepartmentSalary() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8081/employees")
      .then((res) => setEmployees(res.data || []))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div
      className="flex min-h-screen min-w-[1700px]"
      style={{
        backgroundImage:
          "url('https://img.freepik.com/free-vector/office-interior-open-space-flat-design-vector-illustration-businessmen-talking-modern-meeting-room-conference-hall_126523-3102.jpg?semt=ais_hybrid&w=740&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Sidebar />

      <div className="p-8 w-full flex justify-center">
        <div className="w-full max-w-6xl bg-white rounded-xl shadow-lg p-8 border">
          <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
            Department Salary Details
          </h1>

          <div className="overflow-x-auto border rounded-lg shadow">
            <table className="min-w-full border-collapse">
              <thead className="bg-gray-200">
                <tr>
                  <th className="border p-3 text-center font-semibold">S.No</th>
                  <th className="border p-3 text-center font-semibold">Employee Name</th>
                  <th className="border p-3 text-center font-semibold">Department</th>
                  <th className="border p-3 text-center font-semibold">Basic</th>
                  <th className="border p-3 text-center font-semibold">HRA</th>
                  <th className="border p-3 text-center font-semibold">Incentives</th>
                  <th className="border p-3 text-center font-semibold">Bonus</th>
                  <th className="border p-3 text-center font-semibold">Deductions</th>
                  <th className="border p-3 text-center font-semibold">Net Salary</th>
                </tr>
              </thead>

              <tbody>
                {employees.length > 0 ? (
                  employees.map((emp, index) => (
                    <tr
                      key={emp.id}
                      className="text-center even:bg-gray-50 hover:bg-gray-100 transition"
                    >
                      <td className="border p-3">{index + 1}</td>
                      <td className="border p-3">
                        {emp.firstname} {emp.lastname}
                      </td>
                      <td className="border p-3">{emp.department}</td>
                      <td className="border p-3">
                        ₹{emp.salaryDetails?.basic || 0}
                      </td>
                      <td className="border p-3">
                        ₹{emp.salaryDetails?.hra || 0}
                      </td>
                      <td className="border p-3">
                        ₹{emp.salaryDetails?.incentives || 0}
                      </td>
                      <td className="border p-3">
                        ₹{emp.salaryDetails?.bonus || 0}
                      </td>
                      <td className="border p-3">
                        ₹{emp.salaryDetails?.deductions || 0}
                      </td>
                      <td className="border p-3 font-semibold text-green-700">
                        ₹{emp.salaryDetails?.netSalary || 0}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="9"
                      className="border p-5 text-center text-gray-500"
                    >
                      No Records Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}
