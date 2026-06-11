const express = require("express");
const Order = require("../models/Order");
const Menu = require("../models/Menu");
const { verifyUser } = require("../middleware/authMiddleware");

const router = express.Router();
router.use(verifyUser);

// GET /api/orders  — user's own orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate("items.menuItem", "name price image category")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

// POST /api/orders  — place a new order
router.post("/", async (req, res) => {
  try {
    const { items, note } = req.body;

    // Verify items and compute totalAmount server-side (never trust client totals)
    let totalAmount = 0;
    const resolvedItems = [];

    for (const { menuItem: itemId, qty } of items) {
      const menuItem = await Menu.findById(itemId);
      if (!menuItem || !menuItem.available) {
        return res.status(400).json({ message: `Item ${itemId} unavailable` });
      }
      const resolvedQty = Math.max(1, Math.floor(qty));
      totalAmount += menuItem.price * resolvedQty;
      resolvedItems.push({ menuItem: itemId, qty: resolvedQty, priceAtOrder: menuItem.price });
    }

    const order = await Order.create({
      user: req.user.id,
      items: resolvedItems,
      totalAmount,
      note,
    });

    res.status(201).json({ message: "Order placed", order });
  } catch (err) {
    res.status(500).json({ message: "Failed to place order", error: err.message });
  }
});

// PATCH /api/orders/:id/cancel  — user cancels pending order
router.patch("/:id/cancel", async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user.id });
    if (!order) return res.status(404).json({ message: "Order not found" });
    if (order.status !== "Pending") {
      return res.status(400).json({ message: "Only pending orders can be cancelled" });
    }
    order.status = "Cancelled";
    await order.save();
    res.json({ message: "Order cancelled", order });
  } catch {
    res.status(500).json({ message: "Failed to cancel order" });
  }
});

module.exports = router;
