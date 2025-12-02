import React, { useState } from "react";
import axios from "axios";
import "./ordertracking.css";

const OrderTracking = () => {
  const [orderID, setOrderID] = useState("");
  const [order, setOrder] = useState(null);
  const [message, setMessage] = useState("");

  const handleTrack = async (e) => {
    e.preventDefault();
    setMessage("");
    setOrder(null);

    try {
      const res = await axios.get(`http://localhost:5000/orders/${orderID}`);
      setOrder(res.data.order);
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.error || "Error tracking order");
    }
  };

  return (
    <div className="tracking-container">
      <h1>Track Your Order</h1>

      <form onSubmit={handleTrack}>
        <input
          type="text"
          placeholder="Enter Order ID"
          value={orderID}
          onChange={(e) => setOrderID(e.target.value)}
        />
        <button type="submit">Track</button>
      </form>

      {message && <p className="message">{message}</p>}

      {order && (
        <div className="order-info">
          <h2>Order Details</h2>
          <p><strong>Order ID:</strong> {order.orderID}</p>
          <p><strong>User ID:</strong> {order.userID}</p>
          <p><strong>Method:</strong> {order.method}</p>
          <p><strong>Phone:</strong> {order.phone}</p>
          <p><strong>Amount:</strong> {order.amount}</p>
          <p><strong>Status:</strong> {order.status}</p>
        </div>
      )}
    </div>
  );
};

export default OrderTracking;
