const mongoose = require("mongoose")

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017/food-delivery"
    console.log("Backend: Connecting to MongoDB at:", mongoURI)
    await mongoose.connect(mongoURI)
    console.log("Backend: DB Connected successfully")
  } catch (error) {
    console.log("Backend: DB Connection Error:", error.message)
    console.log("Backend: Make sure MongoDB is running on your system")
  }
}

module.exports = connectDB
