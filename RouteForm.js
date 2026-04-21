import React, { useState } from "react";
import axios from "axios";

function RouteForm() {
  const [form, setForm] = useState({
    route_id: "",
    route_name: "",
    start_point: "",
    end_point: "",
    total_distance: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation: Check for empty fields
    if (
      !form.route_id.trim() ||
      !form.start_point.trim() ||
      !form.end_point.trim() ||
      !form.total_distance.trim()
    ) {
      alert("Please fill in all required fields!");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/routes", form);
      setMessage("✅ Route added successfully!");
      
      // Clear form after successful submission
      setForm({
        route_id: "",
        route_name: "",
        start_point: "",
        end_point: "",
        total_distance: "",
      });
      
      // Clear message after 3 seconds
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error("Error adding route:", err);
      setMessage("❌ Failed to add route. Check console for details.");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <div className="form-container">
      <h2>Add Route</h2>
      
      {message && <p className="status-message">{message}</p>}

      <form onSubmit={handleSubmit}>
        <input
          name="route_id"
          placeholder="Route ID"
          value={form.route_id}
          onChange={handleChange}
          required
        />
        <input
          name="start_point"
          placeholder="Start Point"
          value={form.start_point}
          onChange={handleChange}
          required
        />
        <input
          name="end_point"
          placeholder="End Point"
          value={form.end_point}
          onChange={handleChange}
          required
        />
        <input
          name="total_distance"
          type="number"
          placeholder="Total Distance (km)"
          value={form.total_distance}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Route</button>
      </form>
    </div>
  );
}

export default RouteForm;
