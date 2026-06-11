const express = require("express");
const Order = require("../models/Order");
const User = require("../models/User");
const { verifyAdmin } = require("../middleware/authMiddleware");

const router = express.Router();
router.use(verifyAdmin);

// GET /api/admin/orders  — all orders
router.get("/orders", async (_req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email phone")
      .populate("items.menuItem", "name price image")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

// PATCH /api/admin/orders/:id  — update order status
router.patch("/orders/:id", async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ["Pending", "Preparing", "Ready", "Completed", "Cancelled"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate("user", "name").populate("items.menuItem", "name price");
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch {
    res.status(500).json({ message: "Failed to update order" });
  }
});

// GET /api/admin/stats  — dashboard analytics
router.get("/stats", async (_req, res) => {
  try {
    const [totalOrders, totalUsers, revenueAgg, statusBreakdown] = await Promise.all([
      Order.countDocuments(),
      User.countDocuments({ role: "user" }),
      Order.aggregate([
        { $match: { status: { $nin: ["Cancelled"] } } },
        { $group: { _id: null, total: { $sum: "$totalAmount" } } },
      ]),
      Order.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    ]);

    res.json({
      totalOrders,
      totalUsers,
      totalRevenue: revenueAgg[0]?.total || 0,
      statusBreakdown: Object.fromEntries(statusBreakdown.map((s) => [s._id, s.count])),
    });
  } catch {
    res.status(500).json({ message: "Failed to fetch stats" });
  }
});

module.exports = router;
