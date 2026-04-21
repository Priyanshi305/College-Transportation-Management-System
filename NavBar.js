import React from "react";

function Navbar({ setPage }) {
  return (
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
  );
}

export default Navbar;
