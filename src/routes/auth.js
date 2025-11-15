// src/routes/auth.js
const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../models");
const { jwtSecret } = require("../config");

function createToken(user) {
  return jwt.sign({ sub: user.email, role: user.role }, jwtSecret, { expiresIn: "7d" });
}

router.post("/register", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "email and password required" });

  const existing = await db.User.findOne({ where: { email } });
  if (existing) return res.status(400).json({ message: "email already registered" });

  const hash = bcrypt.hashSync(password, 8);
  const user = await db.User.create({ email, passwordHash: hash });
  const token = createToken(user);
  return res.status(201).json({ accessToken: token, tokenType: "bearer" });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "email and password required" });

  const user = await db.User.findOne({ where: { email } });
  if (!user) return res.status(401).json({ message: "invalid credentials" });

  const ok = user.verifyPassword(password);
  if (!ok) return res.status(401).json({ message: "invalid credentials" });

  const token = createToken(user);
  return res.json({ accessToken: token, tokenType: "bearer" });
});

module.exports = router;
