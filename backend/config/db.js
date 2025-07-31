const mongoose = require("mongoose")

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/food-delivery")
    console.log("DB Connected")
  } catch (error) {
    console.log("DB Connection Error:", error)
  }
}

module.exports = connectDB
