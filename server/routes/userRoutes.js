const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const {
  getUserProfile,
  updateUserProfile,
  getAllUsers
} = require("../controllers/userController");

router.get("/", getAllUsers);
router.use(authMiddleware);
router.get("/profile", getUserProfile);
router.put("/profile", updateUserProfile);

module.exports = router;
