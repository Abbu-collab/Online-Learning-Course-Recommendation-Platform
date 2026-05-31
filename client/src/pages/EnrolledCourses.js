import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { recommendationAPI } from "../services";

const EnrolledCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEnrolledCourses = async () => {
      try {
        setLoading(true);
        const response = await recommendationAPI.getEnrolledCourses();
        setCourses(response.data.data || []);
      } catch (err) {
        setError("Failed to load enrolled courses");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchEnrolledCourses();
  }, []);

  return (
    <div className="courses-page">
      <header className="courses-header">
        <h1>My Enrolled Courses</h1>
        <button onClick={() => navigate("/dashboard")} className="btn">
          Back to Dashboard
        </button>
      </header>

      <main className="courses-content">
        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading">Loading your courses...</div>
        ) : courses.length === 0 ? (
          <div className="no-courses">
            <p>You haven't enrolled in any courses yet.</p>
            <button onClick={() => navigate("/courses")} className="btn btn-primary">
              Browse Courses
            </button>
          </div>
        ) : (
          <div className="courses-grid">
            {courses.map((course) => (
              <div key={course._id} className="course-card">
                <img src={course.image} alt={course.title} />
                <h3>{course.title}</h3>
                <p className="instructor">{course.instructor}</p>
                <p className="category">{course.category}</p>
                <div className="course-info">
                  <span className="duration">⏱️ {course.duration}h</span>
                  <span className="rating">⭐ {course.rating}</span>
                </div>
                <button
                  onClick={() => navigate(`/course/${course._id}`)}
                  className="btn btn-primary"
                >
                  Continue Learning
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default EnrolledCourses;
