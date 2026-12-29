const express = require("express")
const router = express.Router()

const Order = require("../models/Order")
const Product = require("../models/Product")


// CREATE ORDER
router.post("/", async (req, res) => {
  try {
    const {
      userId,
      customerName,
      mobile,
      address,
      city,
      state,
      pincode,
      productId,
      quantity,
    } = req.body

    if (
      !userId ||
      !customerName ||
      !mobile ||
      !address ||
      !city ||
      !state ||
      !pincode ||
      !productId
    ) {
      return res.status(400).json({
        message: "Please fill all delivery details",
      })
    }

    const product = await Product.findById(productId)

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      })
    }

    const qty = Number(quantity) || 1

    if (product.stock < qty) {
      return res.status(400).json({
        message: "Product is out of stock",
      })
    }

    const totalAmount = product.price * qty

    const order = await Order.create({
      user: userId,
      customerName,
      mobile,
      address,
      city,
      state,
      pincode,

      product: product._id,
      productName: product.name,
      productImage: product.image,

      quantity: qty,
      price: product.price,
      totalAmount,

      paymentMethod: "Cash on Delivery",
      status: "Placed",
    })

    // Reduce stock
    product.stock -= qty
    await product.save()

    res.status(201).json({
      message: "Order placed successfully",
      order,
    })
  } catch (error) {
    console.error("Create order error:", error)

    res.status(500).json({
      message: "Failed to place order",
    })
  }
})


// GET ALL ORDERS - ADMIN
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 })

    res.json(orders)
  } catch (error) {
    console.error("Get orders error:", error)

    res.status(500).json({
      message: "Failed to fetch orders",
    })
  }
})


module.exports = router