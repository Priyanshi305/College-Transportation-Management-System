import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema({
  vehicle_id: {
    type: String,
    required: true,
    unique: true,
  },
  reg_no: {
    type: String,
    required: true,
    unique: true,
  },
  type: {
    type: String,
    required: true,
  },
  driver_id: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["Available", "In Use", "Under Maintenance"],
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Vehicle", vehicleSchema);



