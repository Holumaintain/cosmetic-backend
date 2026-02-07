import mongoose from "mongoose";

const orderSchema = mongoose.Schema(
  {
    orderItems: [],
    totalPrice: Number,
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    isPaid: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
