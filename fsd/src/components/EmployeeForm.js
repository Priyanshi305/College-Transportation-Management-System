import React, { useState } from "react";
import axios from "axios";

function EmployeeForm() {
  const [form, setForm] = useState({
    emp_id: "",
    name: "",
    designation: "",
    contact_no: "",
    address: "",
    license_no: "",
    join_date: "",
    salary: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation: Check for empty fields
    if (
      !form.emp_id.trim() ||
      !form.name.trim() ||
      !form.designation.trim() ||
      !form.contact_no.trim() ||
      !form.address.trim() ||
      !form.license_no.trim() ||
      !form.join_date.trim() ||
      !form.salary.trim()
    ) {
      alert("Please fill in all fields!");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/employees", form);
      setMessage("✅ Employee added successfully!");
      
      // Clear form after successful submission
      setForm({
        emp_id: "",
        name: "",
        designation: "",
        contact_no: "",
        address: "",
        license_no: "",
        join_date: "",
        salary: "",
      });
      
      // Clear message after 3 seconds
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error("Error adding employee:", err);
      setMessage("❌ Failed to add employee. Check console for details.");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <div className="form-container">
      <h2>Add Employee</h2>
      
      {message && <p className="status-message">{message}</p>}

      <form onSubmit={handleSubmit}>
        <input
          name="emp_id"
          placeholder="Employee ID"
          value={form.emp_id}
          onChange={handleChange}
          required
        />
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="designation"
          placeholder="Designation"
          value={form.designation}
          onChange={handleChange}
          required
        />
        <input
          name="contact_no"
          placeholder="Contact No"
          value={form.contact_no}
          onChange={handleChange}
          required
        />
        <input
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
          required
        />
        <input
          name="license_no"
          placeholder="License No"
          value={form.license_no}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="join_date"
          value={form.join_date}
          onChange={handleChange}
          required
        />
        <input
          name="salary"
          type="number"
          placeholder="Salary"
          value={form.salary}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Employee</button>
      </form>
    </div>
  );
}

export default EmployeeForm;
