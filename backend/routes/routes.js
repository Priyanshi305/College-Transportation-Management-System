import express from "express";
import Route from "../models/Route.js";

const router = express.Router();

// Get all routes
router.get("/", async (req, res) => {
  try {
    const routes = await Route.find();
    res.json(routes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add new route
router.post("/", async (req, res) => {
  try {
    const routeData = {
      route_id: req.body.route_id,
      start_point: req.body.start_point,
      end_point: req.body.end_point,
      distance_km: req.body.total_distance || req.body.distance_km,
      stops: req.body.stops || [],
      vehicle_id: req.body.vehicle_id,
      driver_name: req.body.driver_name,
      schedule_time: req.body.schedule_time,
    };
    const newRoute = new Route(routeData);
    await newRoute.save();
    res.status(201).json({ message: "Route added successfully!", route: newRoute });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get single route by ID
router.get("/:id", async (req, res) => {
  try {
    const route = await Route.findById(req.params.id);
    if (!route) return res.status(404).json({ message: "Not found" });
    res.json(route);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update route by ID
router.put("/:id", async (req, res) => {
  try {
    const updated = await Route.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete route
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Route.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.json(deleted);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
