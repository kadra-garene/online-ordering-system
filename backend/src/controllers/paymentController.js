const Payment = require("../models/Payment");

// Create a payment
exports.createPayment = async (req, res) => {
  const { orderId, userId, method, amount, status, transactionId } = req.body;
  try {
    const payment = await Payment.create({ orderId, userId, method, amount, status, transactionId });
    res.status(201).json({ message: "Payment created successfully", payment });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get payments for a user
exports.getUserPayments = async (req, res) => {
  const { userId } = req.params;
  try {
    const payments = await Payment.find({ userId }).populate("orderId", "items totalAmount status");
    res.json({ payments });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Update payment status
exports.updatePaymentStatus = async (req, res) => {
  const { paymentId } = req.params;
  const { status } = req.body;
  try {
    const payment = await Payment.findByIdAndUpdate(paymentId, { status }, { new: true });
    res.json({ message: "Payment status updated", payment });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
