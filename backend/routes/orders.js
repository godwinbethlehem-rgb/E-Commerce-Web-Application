const express = require("express");

const router = express.Router();

// Orders are stored in memory and reset when the backend restarts.
let orders = [];
let nextOrderId = 1;

// POST /orders - Save a simple order from the frontend cart.
router.post("/", (req, res) => {
  const { items, totalAmount, totalItems } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      message: "Order must contain at least one item"
    });
  }

  const newOrder = {
    id: nextOrderId,
    items,
    totalAmount: Number(totalAmount) || 0,
    totalItems: Number(totalItems) || 0,
    createdAt: new Date().toISOString()
  };

  nextOrderId += 1;
  orders.push(newOrder);

  return res.status(201).json({
    message: "Order Placed Successfully!",
    order: newOrder
  });
});

// GET /orders - Return all placed orders.
router.get("/", (req, res) => {
  res.status(200).json(orders);
});

module.exports = router;
