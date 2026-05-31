const mongoose = require("mongoose");

const recommendationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true
    },
    score: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    },
    reason: {
      type: String,
      enum: ["Interest Match", "Skill Match", "Similar Students", "Popular Course"],
      default: "Interest Match"
    },
    status: {
      type: String,
      enum: ["Pending", "Viewed", "Enrolled", "Rejected"],
      default: "Pending"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Recommendation", recommendationSchema);
