import express from "express";
import Payment from "../models/Payment.js";

const router = express.Router();

// Get all payments
router.get("/", async (req, res) => {
  try {
    const payments = await Payment.find();
    res.json(payments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add new payment
router.post("/pay", async (req, res) => {
  try {
    const { amount, date, mode, registrationId } = req.body;

    // Generate unique payment ID
    const prefix = "PAY";
    const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const random = Math.floor(1000 + Math.random() * 9000);
    const paymentId = `${prefix}-${datePart}-${random}`;

    // Parse date deterministically before passing to Mongoose.
    let paymentDate;
    if (date instanceof Date) {
      paymentDate = date;
    } else if (typeof date === "string") {
      const trimmedDate = date.trim();

      if (/^\d{4}-\d{2}-\d{2}$/.test(trimmedDate)) {
        const [year, month, day] = trimmedDate.split("-").map(Number);
        paymentDate = new Date(Date.UTC(year, month - 1, day));
      } else if (/^\d{2}-\d{2}-\d{4}$/.test(trimmedDate)) {
        const [day, month, year] = trimmedDate.split("-").map(Number);
        paymentDate = new Date(Date.UTC(year, month - 1, day));
      } else {
        paymentDate = new Date(trimmedDate);
      }
    } else {
      paymentDate = new Date(date);
    }

    if (Number.isNaN(paymentDate?.getTime?.())) {
      return res.status(400).json({ error: "Invalid payment date", receivedDate: date });
    }

    const modeMap = {
      UPI: "UPI",
      CARD: "Card",
      CASH: "Cash",
      Card: "Card",
      Cash: "Cash",
    };
    const paymentMode = modeMap[mode];

    if (!paymentMode) {
      return res.status(400).json({ error: "Invalid payment mode" });
    }

    const payment = new Payment({
      paymentId,
      registrationId: registrationId || "REG-" + Date.now(), // Generate if not provided
      amount: parseFloat(amount),
      paymentDate,
      paymentMode,
    });

    await payment.save();

    res.status(201).json({
      success: true,
      message: "Payment saved successfully",
      paymentId: payment.paymentId,
    });
  } catch (err) {
    console.error("Error saving payment:", err);
    res.status(500).json({ error: "Failed to save payment", details: err.message });
  }
});

// Get single payment by ID
router.get("/:id", async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);
    if (!payment) return res.status(404).json({ message: "Not found" });
    res.json(payment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
