const express = require("express")
const {
  addRestaurant,
  listRestaurants,
  removeRestaurant,
  getRestaurant,
} = require("../controllers/restaurantController")
const multer = require("multer")

const restaurantRouter = express.Router()

// Image Storage Engine
const storage = multer.diskStorage({
  destination: "uploads",
  filename: (req, file, cb) => {
    return cb(null, `${Date.now()}${file.originalname}`)
  },
})

const upload = multer({ storage: storage })

restaurantRouter.post("/add", upload.single("image"), addRestaurant)
restaurantRouter.get("/list", listRestaurants)
restaurantRouter.post("/remove", removeRestaurant)
restaurantRouter.get("/:id", getRestaurant)

module.exports = restaurantRouter
