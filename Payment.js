import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  paymentId: {
    type: String,
    unique: true,
  },
  registrationId: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  paymentDate: {
    type: Date,
    required: true,
  },
  paymentMode: {
    type: String,
    enum: ["UPI", "Card", "Cash"],
    required: true,
  },
});

export default mongoose.model("Payment", paymentSchema);