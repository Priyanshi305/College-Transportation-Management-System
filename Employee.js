import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  emp_id: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  designation: {
    type: String,
    required: true,
  },
  contact_no: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  license_no: {
    type: String,
    required: true,
  },
  join_date: {
    type: Date,
    required: true,
  },
  salary: {
    type: Number,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Employee", employeeSchema);



