const express = require("express")
const { addFood, listFood, removeFood, getFoodByCategory, searchFood } = require("../controllers/foodController")
const multer = require("multer")

const foodRouter = express.Router()

// Image Storage Engine
const storage = multer.diskStorage({
  destination: "uploads",
  filename: (req, file, cb) => {
    return cb(null, `${Date.now()}${file.originalname}`)
  },
})

const upload = multer({ storage: storage })

foodRouter.post("/add", upload.single("image"), addFood)
foodRouter.get("/list", listFood)
foodRouter.post("/remove", removeFood)
foodRouter.get("/category/:category", getFoodByCategory)
foodRouter.get("/search", searchFood)

module.exports = foodRouter
