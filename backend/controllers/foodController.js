const foodModel = require("../models/foodModel")
const fs = require("fs")

// Add food item
const addFood = async (req, res) => {
  const image_filename = `${req.file.filename}`

  const food = new foodModel({
    name: req.body.name,
    description: req.body.description,
    price: req.body.price,
    category: req.body.category,
    image: image_filename,
    restaurant: req.body.restaurant,
    isVeg: req.body.isVeg,
    preparationTime: req.body.preparationTime,
  })

  try {
    await food.save()
    res.json({ success: true, message: "Food Added" })
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: "Error" })
  }
}

// All food list
const listFood = async (req, res) => {
  try {
    const foods = await foodModel.find({}).populate("restaurant")
    res.json({ success: true, data: foods })
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: "Error" })
  }
}

// Remove food item
const removeFood = async (req, res) => {
  try {
    const food = await foodModel.findById(req.body.id)
    fs.unlink(`uploads/${food.image}`, () => {})

    await foodModel.findByIdAndDelete(req.body.id)
    res.json({ success: true, message: "Food Removed" })
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: "Error" })
  }
}

// Get food by category
const getFoodByCategory = async (req, res) => {
  try {
    const foods = await foodModel.find({ category: req.params.category }).populate("restaurant")
    res.json({ success: true, data: foods })
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: "Error" })
  }
}

// Search food
const searchFood = async (req, res) => {
  try {
    const { query } = req.query
    const foods = await foodModel
      .find({
        $or: [
          { name: { $regex: query, $options: "i" } },
          { description: { $regex: query, $options: "i" } },
          { category: { $regex: query, $options: "i" } },
        ],
      })
      .populate("restaurant")
    res.json({ success: true, data: foods })
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: "Error" })
  }
}

module.exports = { addFood, listFood, removeFood, getFoodByCategory, searchFood }
