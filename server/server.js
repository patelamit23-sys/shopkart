
require("dotenv").config()

const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const dns = require("dns")

const productRoutes = require("./routes/productRoutes.js")
const authRoutes = require("./routes/authRoutes.js")
const orderRoutes = require("./routes/orderRoutes.js")
const userRoutes = require("./routes/userRoutes.js")

const app = express()

// DNS configuration for MongoDB Atlas
dns.setServers(["8.8.8.8", "8.8.4.4"])

// CORS configuration
const corsOptions = {
  origin: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}

app.use(cors(corsOptions))
app.use(express.json())

// Test route
app.get("/", (req, res) => {
  res.send("ShopKart API is running")
})

// API Routes
app.use("/api/products", productRoutes)
app.use("/api/auth", authRoutes)
app.use("/api/orders", orderRoutes)
app.use("/api/users", userRoutes)

// Server port
const PORT = process.env.PORT || 5000

// Connect MongoDB and start server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB Atlas")

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`)
    })
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message)
    process.exit(1)
  })
