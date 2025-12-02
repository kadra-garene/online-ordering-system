const mongoose = require("mongoose");

const PaymentSchema = new mongoose.Schema({
  orderID: String,
  userID: String,
  method: String,
  amount: Number,
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Payment", PaymentSchema);
