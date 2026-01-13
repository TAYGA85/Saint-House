const express = require("express");
const { readJSON, writeJSON } = require("../utils/fileHandler");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

// GET ALL USERS
router.get("/users", authMiddleware, adminMiddleware, (req, res) => {
  const users = readJSON("users.json");
  res.json(users);
});

module.exports = router;
// DELETE USER
router.delete("/users/:id", authMiddleware, adminMiddleware, (req, res) => {
  const id = Number(req.params.id);
  const users = readJSON("users.json");

  const filtered = users.filter(u => u.id !== id);
  writeJSON("users.json", filtered);

  res.json({ message: "User deleted" });
});

