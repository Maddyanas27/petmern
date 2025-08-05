const foodModel = require("../models/foodModel")
const restaurantModel = require("../models/restaurantModel")
const fs = require("fs")

// Add food item
const addFood = async (req, res) => {
  const image_filename = `${req.file.filename}`

  try {
    // Check if restaurant is provided, if not create a default one
    let restaurantId = req.body.restaurant
    if (!restaurantId) {
      // Check if default restaurant exists
      let defaultRestaurant = await restaurantModel.findOne({ name: "AnasDel Restaurant" })
      if (!defaultRestaurant) {
        // Create default restaurant
        defaultRestaurant = new restaurantModel({
          name: "AnasDel Restaurant",
          description: "Premium food delivery restaurant",
          image: "default-restaurant.jpg",
          cuisine: ["International", "Fast Food"],
          deliveryTime: "30-45 mins",
          deliveryFee: 0,
          minimumOrder: 0,
          address: {
            street: "123 Food Street",
            city: "Cuisine City",
            state: "Food State",
            zipCode: "12345"
          },
          phone: "+1-212-456-7890",
          email: "contact@anasdel.com"
        })
        await defaultRestaurant.save()
      }
      restaurantId = defaultRestaurant._id
    }

    const food = new foodModel({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      image: image_filename,
      restaurant: restaurantId,
      isVeg: req.body.isVeg,
      preparationTime: req.body.preparationTime,
    })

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
    console.log("Backend: Fetching all foods")
    
    // First, check if there are any foods without restaurant references
    const foodsWithoutRestaurant = await foodModel.find({ restaurant: { $exists: false } })
    console.log("Backend: Foods without restaurant:", foodsWithoutRestaurant.length)
    
    // If there are foods without restaurant, create default restaurant and update them
    if (foodsWithoutRestaurant.length > 0) {
      console.log("Backend: Creating default restaurant for orphaned foods")
      let defaultRestaurant = await restaurantModel.findOne({ name: "AnasDel Restaurant" })
      if (!defaultRestaurant) {
        defaultRestaurant = new restaurantModel({
          name: "AnasDel Restaurant",
          description: "Premium food delivery restaurant",
          image: "default-restaurant.jpg",
          cuisine: ["International", "Fast Food"],
          deliveryTime: "30-45 mins",
          deliveryFee: 0,
          minimumOrder: 0,
          address: {
            street: "123 Food Street",
            city: "Cuisine City",
            state: "Food State",
            zipCode: "12345"
          },
          phone: "+1-212-456-7890",
          email: "contact@anasdel.com"
        })
        await defaultRestaurant.save()
        console.log("Backend: Created default restaurant with ID:", defaultRestaurant._id)
      }
      
      // Update all foods without restaurant to use the default restaurant
      await foodModel.updateMany(
        { restaurant: { $exists: false } },
        { restaurant: defaultRestaurant._id }
      )
      console.log("Backend: Updated foods to use default restaurant")
    }
    
    const foods = await foodModel.find({}).populate("restaurant")
    console.log("Backend: Found", foods.length, "foods")
    res.json({ success: true, data: foods })
  } catch (error) {
    console.log("Backend: Error in listFood:", error)
    res.json({ success: false, message: error.message })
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
