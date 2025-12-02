import React, { useState } from "react";
import axios from "axios";
import "./payment.css";

const Payment = () => {
  const [orderID, setOrderID] = useState("");
  const [userID, setUserID] = useState("");
  const [method, setMethod] = useState("Telebirr");
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const paymentData = { orderID, userID, method, phone, amount };

    try {
      let response;

      // Decide which API to call based on payment method
      if (method === "eBirr") {
        response = await axios.post("/api/ebirr-payment", { phone, amount });
      } else {
        response = await axios.post("http://localhost:5000/payments", paymentData);
      }

      if (response.data.success || response.status === 200) {
        setMessage("Payment successful!");
        // Reset form
        setOrderID("");
        setUserID("");
        setPhone("");
        setAmount("");
        setMethod("Telebirr");
      } else {
        setMessage("Payment failed. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setMessage("Payment failed. Please try again.");
    }
  };

  return (
    <div className="payment-container">
      <h1>Payment</h1>

      {message && <p className="message">{message}</p>}

      <form onSubmit={handleSubmit} className="payment-form">
        <input
          type="text"
          placeholder="Order ID"
          value={orderID}
          onChange={(e) => setOrderID(e.target.value)}
        />

        <input
          type="text"
          placeholder="User ID"
          value={userID}
          onChange={(e) => setUserID(e.target.value)}
        />

        <select value={method} onChange={(e) => setMethod(e.target.value)}>
          <option value="Telebirr">Telebirr</option>
          <option value="CBE Birr">CBE Birr</option>
          <option value="Amole">Amole</option>
          <option value="eBirr">eBirr</option>
        </select>

        <input
          type="text"
          placeholder="Phone Number (09...)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount (ETB)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button type="submit">Pay Now</button>
      </form>
    </div>
  );
};

export default Payment;
