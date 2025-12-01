import { Route, Routes } from "react-router-dom";

// Import components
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

// Toastify
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/employee-login" element={<Login />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={<ProtectedRoute Component={Dashboard} />}
          
        />
      <Route
       path="/employee/dashboard" 
      element={<EmployeeDashboard />} />
      <Route path="/employee/profile" element={<EmployeeProfile />} />
        <Route
          path="/employees"
          element={<ProtectedRoute Component={ManageEmployees} />}
        />

        <Route
          path="/departments"
          element={<ProtectedRoute Component={Departments} />}
        />
        <Route path="/salary" element={<ProtectedRoute Component={Salary} />} />
        <Route
          path="/employee/:id"
          element={<ProtectedRoute Component={EmployeeDetails} />}
        />

        {/* Add / Edit Employee */}
        <Route
          path="/add-employee"
          element={<ProtectedRoute Component={AddEmployee} />}
        />
        <Route
          path="/add-employee/:id"
          element={<ProtectedRoute Component={AddEmployee} />}
        />

        <Route path="/edit-employee/:id" element={<EditEmployee />} />
      </Routes>

      {/* ✅ Toast Container Added Here */}
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;
