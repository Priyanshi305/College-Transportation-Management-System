import { useState } from "react";
import axios from "axios";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    userId: "",
    name: "",
    role: "",
    contactNumber: "",
    department: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation: Check for empty fields
    if (!formData.userId.trim() || !formData.name.trim() || !formData.role.trim() || 
        !formData.contactNumber.trim() || !formData.department.trim() || !formData.address.trim()) {
      alert("Please fill in all fields!");
      return;
    }
    
    try {
      const res = await axios.post("http://localhost:5000/api/users/register", formData);
      alert(res.data.message);
      setFormData({
        userId: "",
        name: "",
        role: "",
        contactNumber: "",
        department: "",
        address: "",
      });
    } catch (err) {
      console.error("Registration error:", err);
      const status = err?.response?.status;
      const serverMessage = err?.response?.data?.message;

      if (status === 409) {
        alert(serverMessage || "User ID already exists. Please use a different User ID.");
      } else if (status === 400) {
        alert(serverMessage || "Please enter all required fields correctly.");
      } else {
        alert(serverMessage || "Registration failed!");
      }
    }
  };

  return (
    <div className="form-container">
      <h2>Registration</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="userId">User ID</label>
        <input id="userId" name="userId" placeholder="Enter user ID" onChange={handleChange} value={formData.userId} required />

        <label htmlFor="name">Full Name</label>
        <input id="name" name="name" placeholder="Enter full name" onChange={handleChange} value={formData.name} required />

        <label htmlFor="role">Role</label>
        <input id="role" name="role" placeholder="Student / Faculty / Admin" onChange={handleChange} value={formData.role} required />

        <label htmlFor="contactNumber">Contact Number</label>
        <input id="contactNumber" name="contactNumber" placeholder="Enter contact number" onChange={handleChange} value={formData.contactNumber} required />

        <label htmlFor="department">Department</label>
        <input id="department" name="department" placeholder="Enter department" onChange={handleChange} value={formData.department} required />

        <label htmlFor="address">Address</label>
        <textarea id="address" name="address" placeholder="Enter address" onChange={handleChange} value={formData.address} required />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default RegistrationForm;