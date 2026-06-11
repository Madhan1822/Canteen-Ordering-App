const express = require("express");
const Menu = require("../models/Menu");
const { verifyAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

// GET /api/menu  — public
router.get("/", async (_req, res) => {
  try {
    const items = await Menu.find().sort({ category: 1, name: 1 });
    res.json(items);
  } catch {
    res.status(500).json({ message: "Failed to fetch menu" });
  }
});

// POST /api/menu  — admin only
router.post("/", verifyAdmin, async (req, res) => {
  try {
    const item = await Menu.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/menu/:id  — admin only
router.put("/:id", verifyAdmin, async (req, res) => {
  try {
    const item = await Menu.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/menu/:id  — admin only
router.delete("/:id", verifyAdmin, async (req, res) => {
  try {
    const item = await Menu.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json({ message: "Item deleted" });
  } catch {
    res.status(500).json({ message: "Failed to delete item" });
  }
});

module.exports = router;
