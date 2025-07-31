const express = require("express")
const { loginUser, registerUser, getUserProfile, updateUserProfile } = require("../controllers/userController")
const authMiddleware = require("../middleware/auth")

const userRouter = express.Router()

userRouter.post("/register", registerUser)
userRouter.post("/login", loginUser)
userRouter.get("/profile", authMiddleware, getUserProfile)
userRouter.put("/profile", authMiddleware, updateUserProfile)

module.exports = userRouter
