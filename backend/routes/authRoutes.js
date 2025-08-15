const express = require("express");
const { registerUser, loginUser, getUserProfile } = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

// Authentication routes
router.post("/register", registerUser); // register a new user
router.post("/login", loginUser); // login an existing user
router.get("/profile", protect, getUserProfile); // get user profile, protected route

module.exports = router;