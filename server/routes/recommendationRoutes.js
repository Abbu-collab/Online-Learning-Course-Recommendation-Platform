const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const {
  getRecommendedCourses,
  generateRecommendations,
  enrollCourse,
  getEnrolledCourses,
  updateRecommendationStatus
} = require("../controllers/recommendationController");

router.use(authMiddleware);

router.get("/", getRecommendedCourses);
router.post("/generate", generateRecommendations);
router.post("/enroll", enrollCourse);
router.get("/enrolled/courses", getEnrolledCourses);
router.put("/:recommendationId/status", updateRecommendationStatus);

module.exports = router;
