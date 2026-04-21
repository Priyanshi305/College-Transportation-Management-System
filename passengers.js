import express from "express";
import Passenger from "../models/Passenger.js";

const router = express.Router();

// ✅ Get all passengers
router.get("/", async (req, res) => {
  try {
    const passengers = await Passenger.find();
    res.json(passengers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Add new passenger (handles both frontend field names and backend schema)
router.post("/", async (req, res) => {
  try {
    // Diagnostic: ensure model is imported correctly
    // eslint-disable-next-line no-console
    console.log("[passengers] Passenger import:", {
      type: typeof Passenger,
      modelName: Passenger?.modelName,
    });
    // Map frontend fields to backend schema
    const passengerData = {
      name: req.body.name,
      category: req.body.role || req.body.category,
      department: req.body.dept || req.body.department,
      phone: req.body.contact_no || req.body.phone,
      address: req.body.address,
    };

    // Generate passenger ID if not provided
    if (!req.body.passengerId) {
      const prefix = "PAS";
      const random = Math.floor(1000 + Math.random() * 9000);
      passengerData.passengerId = `${prefix}-${Date.now()}-${random}`;
    } else {
      passengerData.passengerId = req.body.passengerId;
    }

    const created = await Passenger.create(passengerData);
    
    // Log to verify data is saved
    console.log("✅ Passenger saved to MongoDB:", {
      id: created._id,
      passengerId: created.passengerId,
      name: created.name,
      collection: Passenger.collection.name,
      database: Passenger.db.name,
    });
    
    res.status(201).json({
      message: "Passenger added successfully!",
      passenger: created,
    });
  } catch (err) {
    console.error("Error adding passenger:", err);
    res.status(400).json({ error: err.message });
  }
});

// ✅ Get single passenger by ID
router.get("/:id", async (req, res) => {
  try {
    const passenger = await Passenger.findById(req.params.id);
    if (!passenger) return res.status(404).json({ message: "Not found" });
    res.json(passenger);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ Update passenger by ID
router.put("/:id", async (req, res) => {
  try {
    const updated = await Passenger.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ Delete passenger
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Passenger.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.json(deleted);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
