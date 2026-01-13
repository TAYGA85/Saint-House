const express = require("express");
const { readJSON, writeJSON } = require("../utils/fileHandler");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

// GET ALL PRODUCTS (public)
router.get("/", (req, res) => {
  const products = readJSON("products.json");
  res.json(products);
});

// ADD PRODUCT (admin only)
router.post("/", authMiddleware, adminMiddleware, (req, res) => {
  const { name, price, image } = req.body;

  if (!name || !price) {
    return res.status(400).json({ message: "Missing data" });
  }

  const products = readJSON("products.json");

  const newProduct = {
    id: Date.now(),
    name,
    price,
    image: image || ""
  };

  products.push(newProduct);
  writeJSON("products.json", products);

  res.status(201).json({ message: "Product added", product: newProduct });
});

// DELETE PRODUCT (admin only)
router.delete("/:id", authMiddleware, adminMiddleware, (req, res) => {
  const id = Number(req.params.id);
  const products = readJSON("products.json");

  const updatedProducts = products.filter(p => p.id !== id);
  writeJSON("products.json", updatedProducts);

  res.json({ message: "Product deleted" });
});

module.exports = router;
