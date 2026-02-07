// src/routes/productRoutes.js
import express from "express";
import Product from "../models/Product.js"; // Make sure path is correct

const router = express.Router();

// GET /api/products?name=Missha
router.get("/", async (req, res) => {
  const { name } = req.query;
  try {
    if (name) {
      // Use regex for case-insensitive partial search
      const product = await Product.findOne({ name: { $regex: name, $options: "i" } });
      return res.json(product);
    }

    // Return all products if no name query
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/products/:id
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
