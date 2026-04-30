import express from "express";
import User from "../models/User.js";

const router = express.Router();

// Register new user
router.post("/register", async (req, res) => {
  try {
    const { userId, name, role, contactNumber, department, address } = req.body;

    // Validate required fields
    if (!userId || !name || !role) {
      return res.status(400).json({ message: "userId, name, and role are required" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ registrationId: userId });
    if (existingUser) {
      return res.status(409).json({ message: "User with this ID already exists" });
    }

    // Create new user
    const newUser = new User({
      registrationId: userId,
      name: name,
      email: contactNumber || "",
    });

    await newUser.save();

    res.status(201).json({
      message: "User registered successfully!",
      user: {
        id: newUser._id,
        registrationId: newUser.registrationId,
        name: newUser.name,
      },
    });
  } catch (err) {
    console.error("Registration error:", err);
    res.status(500).json({ message: "Registration failed", error: err.message });
  }
});

// Login (optional - for future use)
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    // Implement login logic here if needed
    res.json({ message: "Login endpoint - implement as needed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
