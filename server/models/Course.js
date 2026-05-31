const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide a course title"],
      trim: true
    },
    description: {
      type: String,
      required: [true, "Please provide a course description"]
    },
    instructor: {
      type: String,
      required: [true, "Please provide instructor name"]
    },
    category: {
      type: String,
      required: true,
      enum: [
        "Web Development",
        "Mobile Development",
        "Data Science",
        "Machine Learning",
        "Cloud Computing",
        "DevOps",
        "AI",
        "Cybersecurity",
        "UI/UX Design",
        "Game Development"
      ]
    },
    level: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner"
    },
    duration: {
      type: Number,
      required: [true, "Please provide course duration in hours"]
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    reviews: {
      type: Number,
      default: 0
    },
    price: {
      type: Number,
      required: [true, "Please provide course price"]
    },
    students: {
      type: Number,
      default: 0
    },
    skills: {
      type: [String],
      default: []
    },
    prerequisites: {
      type: [String],
      default: []
    },
    image: {
      type: String,
      default: "https://via.placeholder.com/400x300"
    },
    url: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Course", courseSchema);
