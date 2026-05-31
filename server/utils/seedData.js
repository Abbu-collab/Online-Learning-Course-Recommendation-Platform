const Course = require("../models/Course");

const seedCourses = async () => {
  try {
    const existingCourses = await Course.countDocuments();

    if (existingCourses > 0) {
      console.log("Courses already seeded");
      return;
    }

    const courses = [
      {
        title: "The Complete JavaScript Course 2024",
        description: "Master JavaScript from basics to advanced concepts",
        instructor: "Jonas Schmedtmann",
        category: "Web Development",
        level: "Beginner",
        duration: 30,
        rating: 4.8,
        reviews: 2500,
        price: 99.99,
        students: 150000,
        skills: ["JavaScript", "ES6", "DOM"],
        prerequisites: [],
        image: "https://via.placeholder.com/400x300?text=JavaScript",
        url: "https://example.com/javascript"
      },
      {
        title: "React - The Complete Guide",
        description: "Learn React with modern hooks and state management",
        instructor: "Maximilian Schwarzmüller",
        category: "Web Development",
        level: "Intermediate",
        duration: 40,
        rating: 4.7,
        reviews: 2000,
        price: 89.99,
        students: 120000,
        skills: ["React", "Hooks", "Redux"],
        prerequisites: ["JavaScript"],
        image: "https://via.placeholder.com/400x300?text=React",
        url: "https://example.com/react"
      },
      {
        title: "Python for Data Science",
        description: "Learn Python and data science libraries",
        instructor: "Jose Portilla",
        category: "Data Science",
        level: "Beginner",
        duration: 35,
        rating: 4.6,
        reviews: 1800,
        price: 79.99,
        students: 100000,
        skills: ["Python", "Pandas", "NumPy"],
        prerequisites: [],
        image: "https://via.placeholder.com/400x300?text=Python",
        url: "https://example.com/python"
      },
      {
        title: "Machine Learning A-Z",
        description: "Complete machine learning course with Python",
        instructor: "Kirill Eremenko",
        category: "Machine Learning",
        level: "Advanced",
        duration: 45,
        rating: 4.5,
        reviews: 1500,
        price: 129.99,
        students: 80000,
        skills: ["ML", "Python", "Scikit-Learn"],
        prerequisites: ["Python", "Statistics"],
        image: "https://via.placeholder.com/400x300?text=ML",
        url: "https://example.com/ml"
      },
      {
        title: "AWS Certified Solutions Architect",
        description: "Prepare for AWS certification exam",
        instructor: "Stephane Maarek",
        category: "Cloud Computing",
        level: "Intermediate",
        duration: 30,
        rating: 4.7,
        reviews: 1200,
        price: 109.99,
        students: 70000,
        skills: ["AWS", "Cloud", "Infrastructure"],
        prerequisites: [],
        image: "https://via.placeholder.com/400x300?text=AWS",
        url: "https://example.com/aws"
      },
      {
        title: "Docker & Kubernetes Mastery",
        description: "Master containerization and orchestration",
        instructor: "Bret Fisher",
        category: "DevOps",
        level: "Advanced",
        duration: 35,
        rating: 4.8,
        reviews: 900,
        price: 119.99,
        students: 60000,
        skills: ["Docker", "Kubernetes", "DevOps"],
        prerequisites: ["Linux"],
        image: "https://via.placeholder.com/400x300?text=Docker",
        url: "https://example.com/docker"
      },
      {
        title: "Flutter App Development",
        description: "Build mobile apps with Flutter",
        instructor: "Maximilian Schwarzmüller",
        category: "Mobile Development",
        level: "Intermediate",
        duration: 32,
        rating: 4.6,
        reviews: 1100,
        price: 89.99,
        students: 65000,
        skills: ["Flutter", "Dart", "Mobile"],
        prerequisites: [],
        image: "https://via.placeholder.com/400x300?text=Flutter",
        url: "https://example.com/flutter"
      },
      {
        title: "Ethical Hacking & Penetration Testing",
        description: "Learn cybersecurity and ethical hacking",
        instructor: "Zaid Sabih",
        category: "Cybersecurity",
        level: "Advanced",
        duration: 40,
        rating: 4.7,
        reviews: 800,
        price: 139.99,
        students: 50000,
        skills: ["Hacking", "Security", "Penetration Testing"],
        prerequisites: ["Networking"],
        image: "https://via.placeholder.com/400x300?text=Security",
        url: "https://example.com/hacking"
      },
      {
        title: "UI/UX Design Fundamentals",
        description: "Master UI/UX design principles and tools",
        instructor: "David Arty",
        category: "UI/UX Design",
        level: "Beginner",
        duration: 25,
        rating: 4.5,
        reviews: 700,
        price: 69.99,
        students: 45000,
        skills: ["Design", "Figma", "User Experience"],
        prerequisites: [],
        image: "https://via.placeholder.com/400x300?text=UIUX",
        url: "https://example.com/uiux"
      },
      {
        title: "Unity Game Development",
        description: "Create 2D and 3D games with Unity",
        instructor: "Ben Tristem",
        category: "Game Development",
        level: "Intermediate",
        duration: 50,
        rating: 4.6,
        reviews: 1300,
        price: 99.99,
        students: 75000,
        skills: ["Unity", "C#", "Game Development"],
        prerequisites: ["C#"],
        image: "https://via.placeholder.com/400x300?text=Unity",
        url: "https://example.com/unity"
      }
    ];

    await Course.insertMany(courses);
    console.log("Courses seeded successfully");
  } catch (error) {
    console.error("Error seeding courses:", error.message);
  }
};

module.exports = seedCourses;
