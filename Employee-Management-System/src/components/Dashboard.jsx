import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "./Sidebar";

export default function Dashboard() {
  const [counts, setCounts] = useState({
    employees: 0,
    departments: 0,
    salaries: 0, // total monthly pay
  });

  const [firstname, setFirstname] = useState("");  
  const API = "http://localhost:8081";

  useEffect(() => {
    const name = localStorage.getItem("firstname");
    if (name) setFirstname(name);

    const loadCounts = async () => {
      try {
        const emp = await axios.get(`${API}/employees`);
        const dep = await axios.get(`${API}/departments`);
        
        // Sum all employee net salaries
        const totalSalary = emp.data.reduce((sum, e) => {
          return sum + Number(e.salaryDetails?.netSalary || 0);
        }, 0);

        setCounts({
          employees: emp.data.length,
          departments: dep.data.length,
          salaries: totalSalary,
        });
      } catch (err) {
        console.error("Error loading counts:", err);
      }
    };

    loadCounts();
  }, []);

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="relative flex-1 min-h-screen min-w-[1450px] mx-auto">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=60')",
          }}
        ></div>

        <div className="relative z-10 p-5">
          <h1 className="text-4xl font-bold mb-10 bg-white/70 inline-block px-4 py-2 rounded-lg">
            Welcome, {firstname || "User"} 👋
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/80 backdrop-blur p-6 rounded-xl shadow text-center">
              <h2 className="text-xl">Total Employees</h2>
              <p className="text-3xl font-bold">{counts.employees}</p>
            </div>

            <div className="bg-white/80 backdrop-blur p-6 rounded-xl shadow text-center">
              <h2 className="text-xl">Departments</h2>
              <p className="text-3xl font-bold">{counts.departments}</p>
            </div>

            <div className="bg-white/80 backdrop-blur p-6 rounded-xl shadow text-center">
              <h2 className="text-xl">Monthly Pay</h2>
              <p className="text-3xl font-bold">₹{counts.salaries}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
