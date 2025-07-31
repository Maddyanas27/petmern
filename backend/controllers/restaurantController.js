const restaurantModel = require("../models/restaurantModel")
const fs = require("fs")

// Add restaurant
const addRestaurant = async (req, res) => {
  const image_filename = `${req.file.filename}`

  const restaurant = new restaurantModel({
    name: req.body.name,
    description: req.body.description,
    image: image_filename,
    cuisine: JSON.parse(req.body.cuisine),
    deliveryTime: req.body.deliveryTime,
    deliveryFee: req.body.deliveryFee,
    minimumOrder: req.body.minimumOrder,
    address: JSON.parse(req.body.address),
    phone: req.body.phone,
    email: req.body.email,
  })

  try {
    await restaurant.save()
    res.json({ success: true, message: "Restaurant Added" })
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: "Error" })
  }
}

// List all restaurants
const listRestaurants = async (req, res) => {
  try {
    const restaurants = await restaurantModel.find({})
    res.json({ success: true, data: restaurants })
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: "Error" })
  }
}

// Remove restaurant
const removeRestaurant = async (req, res) => {
  try {
    const restaurant = await restaurantModel.findById(req.body.id)
    fs.unlink(`uploads/${restaurant.image}`, () => {})

    await restaurantModel.findByIdAndDelete(req.body.id)
    res.json({ success: true, message: "Restaurant Removed" })
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: "Error" })
  }
}

// Get restaurant by ID
const getRestaurant = async (req, res) => {
  try {
    const restaurant = await restaurantModel.findById(req.params.id).populate("menu")
    res.json({ success: true, data: restaurant })
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: "Error" })
  }
}

module.exports = { addRestaurant, listRestaurants, removeRestaurant, getRestaurant }
