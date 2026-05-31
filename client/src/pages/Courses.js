import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { courseAPI } from "../services";

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    category: "",
    level: "",
    search: ""
  });
  const navigate = useNavigate();

  const categories = [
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
  ];

  const levels = ["Beginner", "Intermediate", "Advanced"];

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const response = await courseAPI.getAllCourses(filters);
        setCourses(response.data.data || []);
      } catch (err) {
        setError("Failed to load courses");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [filters]);

  const handleFilterChange = (filterName, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: value
    }));
  };

  return (
    <div className="courses-page">
      <header className="courses-header">
        <h1>Browse Courses</h1>
        <button onClick={() => navigate("/dashboard")} className="btn">
          Back to Dashboard
        </button>
      </header>

      <div className="courses-container">
        <aside className="filters-sidebar">
          <h3>Filters</h3>

          <div className="filter-group">
            <label>Search</label>
            <input
              type="text"
              placeholder="Search courses..."
              value={filters.search}
              onChange={(e) => handleFilterChange("search", e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label>Category</label>
            <select
              value={filters.category}
              onChange={(e) => handleFilterChange("category", e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Level</label>
            <select
              value={filters.level}
              onChange={(e) => handleFilterChange("level", e.target.value)}
            >
              <option value="">All Levels</option>
              {levels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>
        </aside>

        <main className="courses-main">
          {error && <div className="error-message">{error}</div>}

          {loading ? (
            <div className="loading">Loading courses...</div>
          ) : courses.length === 0 ? (
            <p>No courses found. Try adjusting your filters.</p>
          ) : (
            <div className="courses-grid">
              {courses.map((course) => (
                <div key={course._id} className="course-card">
                  <img src={course.image} alt={course.title} />
                  <h3>{course.title}</h3>
                  <p className="instructor">{course.instructor}</p>
                  <p className="category">{course.category}</p>
                  <p className="level">{course.level}</p>
                  <p className="description">{course.description}</p>
                  <div className="course-info">
                    <span className="duration">⏱️ {course.duration}h</span>
                    <span className="rating">⭐ {course.rating}</span>
                  </div>
                  <div className="course-footer">
                    <span className="price">${course.price}</span>
                    <button
                      onClick={() => navigate(`/course/${course._id}`)}
                      className="btn btn-primary"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Courses;
