import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { courseAPI, recommendationAPI } from "../services";

const CourseDetail = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true);
        const response = await courseAPI.getCourseById(id);
        setCourse(response.data.data);
      } catch (err) {
        setError("Failed to load course details");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  const handleEnroll = async () => {
    try {
      await recommendationAPI.enrollCourse(id);
      alert("Enrolled successfully!");
      navigate("/enrolled");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to enroll");
    }
  };

  if (loading) return <div className="loading">Loading course details...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!course) return <div>Course not found</div>;

  return (
    <div className="course-detail-page">
      <button onClick={() => navigate("/courses")} className="btn btn-secondary">
        ← Back to Courses
      </button>

      <div className="course-detail-container">
        <div className="course-hero">
          <img src={course.image} alt={course.title} />
        </div>

        <div className="course-content">
          <h1>{course.title}</h1>
          <p className="instructor">Instructor: {course.instructor}</p>

          <div className="course-meta">
            <span className="category">{course.category}</span>
            <span className="level">{course.level}</span>
            <span className="duration">⏱️ {course.duration} hours</span>
            <span className="rating">⭐ {course.rating} ({course.reviews} reviews)</span>
            <span className="students">👥 {course.students} students</span>
          </div>

          <div className="course-price-section">
            <span className="price">${course.price}</span>
            <button onClick={handleEnroll} className="btn btn-primary btn-large">
              Enroll Now
            </button>
          </div>

          <section className="course-section">
            <h2>About This Course</h2>
            <p>{course.description}</p>
          </section>

          {course.skills && course.skills.length > 0 && (
            <section className="course-section">
              <h2>Skills You'll Learn</h2>
              <ul className="skills-list">
                {course.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </section>
          )}

          {course.prerequisites && course.prerequisites.length > 0 && (
            <section className="course-section">
              <h2>Prerequisites</h2>
              <ul className="prerequisites-list">
                {course.prerequisites.map((prereq) => (
                  <li key={prereq}>{prereq}</li>
                ))}
              </ul>
            </section>
          )}

          {course.url && (
            <section className="course-section">
              <a href={course.url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                Visit Course Website
              </a>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
