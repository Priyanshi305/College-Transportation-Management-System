import React, { useState } from "react";
import axios from "axios";

function VehicleForm() {
  const [form, setForm] = useState({
    vehicle_id: "",
    reg_no: "",
    type: "",
    driver_id: "",
    status: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation: Check for empty fields
    if (
      !form.vehicle_id.trim() ||
      !form.reg_no.trim() ||
      !form.type.trim() ||
      !form.driver_id.trim() ||
      !form.status.trim()
    ) {
      alert("Please fill in all fields!");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/vehicles", form);
      setMessage("✅ Vehicle added successfully!");
      
      // Clear form after successful submission
      setForm({
        vehicle_id: "",
        reg_no: "",
        type: "",
        driver_id: "",
        status: "",
      });
      
      // Clear message after 3 seconds
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error("Error adding vehicle:", err);
      setMessage("❌ Failed to add vehicle. Check console for details.");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <div className="form-container">
      <h2>Add Vehicle</h2>
      
      {message && <p className="status-message">{message}</p>}

      <form onSubmit={handleSubmit}>
        <input
          name="vehicle_id"
          placeholder="Vehicle ID"
          value={form.vehicle_id}
          onChange={handleChange}
          required
        />
        <input
          name="reg_no"
          placeholder="Registration No"
          value={form.reg_no}
          onChange={handleChange}
          required
        />
        <input
          name="type"
          placeholder="Type"
          value={form.type}
          onChange={handleChange}
          required
        />
        <input
          name="driver_id"
          placeholder="Driver ID"
          value={form.driver_id}
          onChange={handleChange}
          required
        />
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          required
        >
          <option value="">Select Status</option>
          <option value="Available">Available</option>
          <option value="In Use">In Use</option>
          <option value="Under Maintenance">Under Maintenance</option>
        </select>
        <button type="submit">Add Vehicle</button>
      </form>
    </div>
  );
}

export default VehicleForm;
