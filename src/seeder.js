import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/productModel.js"; // 🔹 correct model import
import products from "./data/products.js";
import connectDB from "./config/db.js";

dotenv.config();

const seedProducts = async () => {
  try {
    await connectDB();

    // Delete existing products
    await Product.deleteMany();
    console.log("Existing products removed ✅");

    // Insert seed products
    const createdProducts = await Product.insertMany(products);
    console.log(`${createdProducts.length} products added ✅`);

    process.exit();
  } catch (error) {
    console.error("Error seeding products:", error);
    process.exit(1);
  }
};

seedProducts();
