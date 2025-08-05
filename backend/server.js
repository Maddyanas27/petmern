const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
const connectDB = require("./config/db")
const foodRouter = require("./routes/foodRoute")
const userRouter = require("./routes/userRoute")
const cartRouter = require("./routes/cartRoute")
const orderRouter = require("./routes/orderRoute")
const restaurantRouter = require("./routes/restaurantRoute")
require("dotenv").config()

// App config
const app = express()
const port = process.env.PORT || 4000

// Middleware
app.use(express.json())
app.use(cors())

// DB connection
connectDB()

// API endpoints
app.use("/api/food", foodRouter)
app.use("/api/user", userRouter)
app.use("/api/cart", cartRouter)
app.use("/api/order", orderRouter)
app.use("/api/restaurant", restaurantRouter)
app.use("/images", express.static("uploads"))

app.get("/", (req, res) => {
  res.send("API Working")
})

app.get("/health", (req, res) => {
  res.json({ 
    status: "OK", 
    message: "Backend is running", 
    timestamp: new Date().toISOString(),
    database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected"
  })
})

app.get("/test-db", async (req, res) => {
  try {
    const foodCount = await mongoose.model('food').countDocuments()
    const restaurantCount = await mongoose.model('restaurant').countDocuments()
    res.json({
      status: "OK",
      foodCount,
      restaurantCount,
      database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected"
    })
  } catch (error) {
    res.json({
      status: "Error",
      error: error.message,
      database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected"
    })
  }
})

app.listen(port, () => {
  console.log(`Server Started on http://localhost:${port}`)
})
