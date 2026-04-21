import mongoose from "mongoose";

const passengerSchema = new mongoose.Schema({
  passengerId: {
    type: String,
    unique: true,
  },
  name: String,
  category: String,
  department: String,
  phone: String,
  address: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Passenger", passengerSchema);