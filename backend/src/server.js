// backend/src/server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const axios = require("axios"); // <-- Added axios for API calls
require("dotenv").config();

// Create Express app
const app = express();

// Middlewares
app.use(cors()); // Allow requests from frontend
app.use(express.json()); // Parse JSON bodies

// --- Payment model ---
const paymentSchema = new mongoose.Schema({
  orderID: { type: String, required: true },
  userID: { type: String, required: true },
  method: { type: String, required: true },
  phone: { type: String, required: true },
  amount: { type: Number, required: true },
  status: { type: String, default: "Pending" },
  reference: { type: String, default: "" }, // for eBirr payment reference
  createdAt: { type: Date, default: Date.now },
});

const Payment = mongoose.model("Payment", paymentSchema);

// --- Routes ---

// Test route
app.get("/test", (req, res) => {
  res.json({ message: "Backend is working!" });
});

// Save generic payment (for Telebirr, CBE, Amole)
app.post("/payments", async (req, res) => {
  try {
    const { orderID, userID, method, phone, amount } = req.body;

    if (!orderID || !userID || !method || !phone || !amount) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const newPayment = new Payment({ orderID, userID, method, phone, amount });
    await newPayment.save();

    res.status(201).json({ message: "Payment saved successfully", payment: newPayment });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// --- eBirr Payment Route ---

    // Get order by orderID
app.get("/orders/:orderID", async (req, res) => {
  try {
    const { orderID } = req.params;
    const order = await Payment.findOne({ orderID });

    if (!order) {
      return res.status(404).json({ success: false, error: "Order not found" });
    }

    res.json({ success: true, order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Server error" });
  }
});


    console.log("eBirr raw response:", response.data);




// Update payment status manually
app.patch("/payments/:id/status", async (req, res) => {
  try {
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json({ message: "Status updated", payment });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// --- Start server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
