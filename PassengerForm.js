import React, { useState } from "react";
import axios from "axios";

function PassengerForm() {
  const [form, setForm] = useState({
    user_id: "",
    name: "",
    role: "",
    dept: "",
    contact_no: "",
    address: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation: Check for empty required fields
    if (!form.user_id.trim() || !form.name.trim()) {
      alert("Please fill in all fields!");
      return;
    }

    try {
      // Make a POST request to your backend API
      const res = await axios.post("http://localhost:5000/api/passengers", form);
      setMessage("✅ Passenger added successfully!");
      console.log("Response:", res.data);

      // Clear form after submission
      setForm({
        user_id: "",
        name: "",
        role: "",
        dept: "",
        contact_no: "",
        address: "",
      });
    } catch (err) {
      const serverMessage = err?.response?.data?.error || err?.response?.data?.message;
      console.error("❌ Error adding passenger:", err?.response?.data || err.message);
      setMessage(`❌ Failed to add passenger${serverMessage ? `: ${serverMessage}` : ''}.`);
    }
  };

  return (
    <div className="form-container">
      <h2>Add Passenger</h2>

      {message && <p className="status-message">{message}</p>}

      <form onSubmit={handleSubmit}>
        <input
          name="user_id"
          placeholder="User ID"
          value={form.user_id}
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
          name="role"
          placeholder="Role"
          value={form.role}
          onChange={handleChange}
        />
        <input
          name="dept"
          placeholder="Department"
          value={form.dept}
          onChange={handleChange}
        />
        <input
          name="contact_no"
          placeholder="Contact No"
          value={form.contact_no}
          onChange={handleChange}
        />
        <input
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
        />

        <button type="submit">Add Passenger</button>
      </form>
    </div>
  );
}

export default PassengerForm;
