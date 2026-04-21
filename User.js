import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  registrationId: {
    type: String,
    unique: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("User", userSchema);      