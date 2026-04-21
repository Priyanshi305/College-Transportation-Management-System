import mongoose from "mongoose";

// Define the Route schema
const routeSchema = new mongoose.Schema({
  route_id: {
    type: String,
    required: true,
    unique: true,
  },
  start_point: {
    type: String,
    required: true,
  },
  end_point: {
    type: String,
    required: true,
  },
  stops: {
    type: [String], // array of stop names
    default: [],
  },
  distance_km: {
    type: Number,
    required: true,
  },
  vehicle_id: {
    type: String, // can later be changed to ObjectId referencing Vehicle model
  },
  driver_name: {
    type: String,
  },
  schedule_time: {
    type: String, // e.g. "8:30 AM"
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Create and export the model
export default mongoose.model("Route", routeSchema);
