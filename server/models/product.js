const mongoose = require("mongoose")

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    brand: { type: String },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    mrp: { type: Number, required: true },
    rating: { type: Number, default: 0 },
    stock: { type: Number, default: 0 },
    image: { type: String, required: true },
    badge: { type: String },
    description: { type: String },
  },
  { timestamps: true }
)

module.exports = mongoose.model("Product", productSchema)