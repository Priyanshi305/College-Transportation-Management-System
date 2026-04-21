import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import passengerRoutes from "./routes/passengers.js";
import employeeRoutes from "./routes/employees.js";
import paymentRoutes from "./routes/payments.js";
import routeRoutes from "./routes/routes.js";
import vehicleRoutes from "./routes/vehicles.js";
import authRoutes from "./routes/auth.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect("mongodb://localhost:27017/fsd", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection failed:", err));

// Basic route
app.get("/", (req, res) => {
  res.send("Hello from Express + MongoDB!");
});

// API Routes
app.use("/api/passengers", passengerRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/routes", routeRoutes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/users", authRoutes);

// Start the server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
