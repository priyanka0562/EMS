import { Route, Routes } from "react-router-dom";
import "./App.css";

// Components
import AddEmployee from "./components/AddEmployee";
import Dashboard from "./components/Dashboard";
import Departments from "./components/Departments";
import EmployeeDetails from "./components/EmployeeDetails";
import Login from "./components/Login";
import ManageEmployees from "./components/ManageEmployees";
import ProtectedRoute from "./components/ProtectedRoute";
import Register from "./components/Register";
import Salary from "./components/Salary";
import EditEmployee from "./components/EditEmployee";
import EmployeeDashboard from "./components/EmployeeDashboard";
import EmployeeProfile from "./components/EmployeeProfile";
import DepartmentDetails from "./components/DepartmentDetails";
import DepartmentSalary from "./components/DepartmentSalary";
import AdminRegister from "./components/AdminRegister";
import SelectRole from "./components/SelectRole";
import SalaryForm from "./components/SalaryForm";
import ViewSalary from "./components/ViewSalary";
import EmployeeSalary from "./components/EmployeeSalary";

// Toastify
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<SelectRole />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/employee-login" element={<Login />} />
        <Route path="/admin-register" element={<AdminRegister />} />

        {/* Admin Routes */}
        <Route
          path="/dashboard"
          element={<ProtectedRoute Component={Dashboard} role="admin" />}
        />
        <Route
          path="/employees"
          element={<ProtectedRoute Component={ManageEmployees} role="admin" />}
        />
        <Route
          path="/salary"
          element={<ProtectedRoute Component={Salary} role="admin" />}
        />

        {/* 🔥 FIX: SalaryForm now also protected  */}
        <Route
          path="/salary/edit/:id"
          element={<ProtectedRoute Component={SalaryForm} role="admin" />}
        />

        <Route
          path="/departments"
          element={<ProtectedRoute Component={Departments} role="admin" />}
        />
        <Route
          path="/departments/:id"
          element={<ProtectedRoute Component={DepartmentDetails} role="admin" />}
        />
        <Route
          path="/employee/:id"
          element={<ProtectedRoute Component={EmployeeDetails} role="admin" />}
        />
        <Route
          path="/department-salary"
          element={<ProtectedRoute Component={DepartmentSalary} role="admin" />}
        />
        <Route
          path="/add-employee"
          element={<ProtectedRoute Component={AddEmployee} role="admin" />}
        />
        <Route
          path="/add-employee/:id"
          element={<ProtectedRoute Component={AddEmployee} role="admin" />}
        />
        <Route
          path="/edit-employee/:id"
          element={<ProtectedRoute Component={EditEmployee} role="admin" />}
        />

        {/* Employee Routes */}
        <Route
          path="/employee/dashboard"
          element={
            <ProtectedRoute Component={EmployeeDashboard} role="employee" />
          }
        />
        <Route path="/employee/salary" element={<EmployeeSalary />} />
        <Route
          path="/employee/profile"
          element={<ProtectedRoute Component={EmployeeProfile} role="employee" />}
        />
      </Routes>

      {/* Toast Container */}
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;
