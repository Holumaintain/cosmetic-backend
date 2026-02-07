import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: false }, // can be missing
    category: { type: String, required: true },
    brand: { type: String, required: true },
    countInStock: { type: Number, required: true, default: 0 },
    skinTypes: { type: [String], default: [] },
    isFeatured: { type: Boolean, default: false },
    isHotDeal: { type: Boolean, default: false },
    rating: { type: Number, default: 0 },
    original: { type: Number }, // optional original price
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
