const express = require("express");
const router = express.Router();
const {
  createOrder,
  getUserOrders,
  updateOrderStatus,
  getOrderById,
} = require("../controllers/orderController");

// POST /api/orders
router.post("/", createOrder);

// GET /api/orders/user/:userId
router.get("/user/:userId", getUserOrders);

// GET /api/orders/:orderId
router.get("/:orderId", getOrderById);

// PATCH /api/orders/:orderId
router.patch("/:orderId", updateOrderStatus);

module.exports = router;
