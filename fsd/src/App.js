import React, { useState } from "react";
import PassengerForm from "./components/PassengerForm";
import EmployeeForm from "./components/EmployeeForm";
import VehicleForm from "./components/VehicleForm";
import RouteForm from "./components/RouteForm";
import RegistrationForm from "./components/RegistrationForm";
import PaymentForm from "./components/PaymentForm";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  const [page, setPage] = useState("dashboard");

  const renderPage = () => {
    switch (page) {
      case "passenger": return <PassengerForm />;
      case "employee": return <EmployeeForm />;
      case "vehicle": return <VehicleForm />;
      case "route": return <RouteForm />;
      case "registration": return <RegistrationForm />;
      case "payment": return <PaymentForm />;
      default: return <Dashboard />;
    }
  };

  return (
    <div>
      <nav className="navbar">
        <h2>College Transportation System</h2>
        <ul>
          <li onClick={() => setPage("dashboard")}>Dashboard</li>
          <li onClick={() => setPage("passenger")}>Passengers</li>
          <li onClick={() => setPage("employee")}>Employees</li>
          <li onClick={() => setPage("vehicle")}>Vehicles</li>
          <li onClick={() => setPage("route")}>Routes</li>
          <li onClick={() => setPage("registration")}>Registration</li>
          <li onClick={() => setPage("payment")}>Payments</li>
        </ul>
      </nav>
      <div className="page">{renderPage()}</div>
    </div>
  );
}

export default App;
