// src/routes/sweets.js
const express = require("express");
const router = express.Router();
const db = require("../models");
const { requireAuth, requireAdmin } = require("../middleware/auth");

// create sweet (admin only)
router.post("/", requireAuth, requireAdmin, async (req, res) => {
  const { name, category, price, quantity } = req.body;
  if (!name || !category || price == null || quantity == null) return res.status(400).json({ message: "invalid data" });
  const s = await db.Sweet.create({ name, category, price, quantity });
  return res.status(201).json(s);
});

// list sweets
router.get("/", async (req, res) => {
  const items = await db.Sweet.findAll();
  return res.json(items);
});

// purchase (anyone)
router.post("/:id/purchase", async (req, res) => {
  const id = req.params.id;
  const s = await db.Sweet.findByPk(id);
  if (!s) return res.status(404).json({ message: "not found" });
  if (s.quantity <= 0) return res.status(400).json({ message: "not available" });
  s.quantity = s.quantity - 1;
  await s.save();
  return res.json({ id: s.id, name: s.name, quantity: s.quantity });
});

// restock (admin only)
router.post("/:id/restock", requireAuth, requireAdmin, async (req, res) => {
  const id = req.params.id;
  const amount = parseInt(req.body.amount || "1", 10);
  if (isNaN(amount) || amount <= 0) return res.status(400).json({ message: "invalid amount" });
  const s = await db.Sweet.findByPk(id);
  if (!s) return res.status(404).json({ message: "not found" });
  s.quantity += amount;
  await s.save();
  return res.json(s);
});

module.exports = router;
