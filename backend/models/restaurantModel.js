const mongoose = require("mongoose")

const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  cuisine: [{ type: String, required: true }],
  rating: { type: Number, default: 0 },
  reviews: { type: Number, default: 0 },
  deliveryTime: { type: String, default: "30-45 mins" },
  deliveryFee: { type: Number, default: 0 },
  minimumOrder: { type: Number, default: 0 },
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
  },
  phone: { type: String },
  email: { type: String },
  isOpen: { type: Boolean, default: true },
  openingHours: {
    open: { type: String, default: "09:00" },
    close: { type: String, default: "23:00" },
  },
  menu: [{ type: mongoose.Schema.Types.ObjectId, ref: "Food" }],
})

const restaurantModel = mongoose.models.restaurant || mongoose.model("restaurant", restaurantSchema)
module.exports = restaurantModel
