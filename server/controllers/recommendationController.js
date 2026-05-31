const Recommendation = require("../models/Recommendation");
const User = require("../models/User");
const Course = require("../models/Course");

const getRecommendedCourses = async (req, res) => {
  try {
    const userId = req.user.id;

    const recommendations = await Recommendation.find({ userId })
      .populate("courseId")
      .sort({ score: -1 });

    res.status(200).json({
      success: true,
      count: recommendations.length,
      data: recommendations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const generateRecommendations = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const courses = await Course.find({
      category: { $in: user.interests }
    });

    await Recommendation.deleteMany({ userId });

    const recommendations = courses.map((course) => {
      let score = 0;

      if (user.interests.includes(course.category)) {
        score += 40;
      }

      if (course.skills.some(skill => user.skills.includes(skill))) {
        score += 30;
      }

      if (course.rating >= 4) {
        score += 20;
      }

      if (course.students > 1000) {
        score += 10;
      }

      return {
        userId,
        courseId: course._id,
        score,
        reason: "Interest Match"
      };
    });

    await Recommendation.insertMany(recommendations);

    res.status(200).json({
      success: true,
      message: "Recommendations generated successfully",
      count: recommendations.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const enrollCourse = async (req, res) => {
  try {
    const userId = req.user.id;
    const { courseId } = req.body;

    const user = await User.findById(userId);
    const course = await Course.findById(courseId);

    if (!user || !course) {
      return res.status(404).json({
        success: false,
        message: "User or Course not found"
      });
    }

    if (user.enrolledCourses.includes(courseId)) {
      return res.status(400).json({
        success: false,
        message: "Already enrolled in this course"
      });
    }

    user.enrolledCourses.push(courseId);
    await user.save();

    course.students += 1;
    await course.save();

    await Recommendation.updateOne(
      { userId, courseId },
      { status: "Enrolled" }
    );

    res.status(200).json({
      success: true,
      message: "Enrolled successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getEnrolledCourses = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).populate("enrolledCourses");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      count: user.enrolledCourses.length,
      data: user.enrolledCourses
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateRecommendationStatus = async (req, res) => {
  try {
    const { recommendationId } = req.params;
    const { status } = req.body;

    if (!["Pending", "Viewed", "Enrolled", "Rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status"
      });
    }

    const recommendation = await Recommendation.findByIdAndUpdate(
      recommendationId,
      { status },
      { new: true }
    );

    if (!recommendation) {
      return res.status(404).json({
        success: false,
        message: "Recommendation not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Status updated successfully",
      data: recommendation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getRecommendedCourses,
  generateRecommendations,
  enrollCourse,
  getEnrolledCourses,
  updateRecommendationStatus
};
