import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { recommendationAPI, courseAPI } from "../services";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        setLoading(true);
        
        // First generate recommendations
        await recommendationAPI.generateRecommendations();
        
        // Then fetch them
        const response = await recommendationAPI.getRecommendedCourses();
        setRecommendations(response.data.data || []);
      } catch (err) {
        setError("Failed to load recommendations");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, []);

  const handleEnroll = async (courseId) => {
    try {
      await recommendationAPI.enrollCourse(courseId);
      alert("Enrolled successfully!");
      navigate("/enrolled");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to enroll");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Welcome, {user?.name}!</h1>
        <button onClick={handleLogout} className="btn btn-secondary">
          Logout
        </button>
      </header>

      <nav className="dashboard-nav">
        <button onClick={() => navigate("/courses")} className="btn">
          Browse Courses
        </button>
        <button onClick={() => navigate("/enrolled")} className="btn">
          My Courses
        </button>
        <button onClick={() => navigate("/profile")} className="btn">
          Profile
        </button>
      </nav>

      <main className="dashboard-content">
        <section className="recommendations-section">
          <h2>Recommended for You</h2>
          {error && <div className="error-message">{error}</div>}
          
          {loading ? (
            <div className="loading">Loading recommendations...</div>
          ) : recommendations.length === 0 ? (
            <p>No recommendations yet. Update your profile to get personalized recommendations.</p>
          ) : (
            <div className="courses-grid">
              {recommendations.map((rec) => (
                <div key={rec._id} className="course-card">
                  <h3>{rec.courseId.title}</h3>
                  <p className="instructor">{rec.courseId.instructor}</p>
                  <p className="category">{rec.courseId.category}</p>
                  <div className="course-info">
                    <span className="rating">⭐ {rec.courseId.rating}</span>
                    <span className="price">${rec.courseId.price}</span>
                  </div>
                  <div className="recommendation-score">
                    Match Score: {rec.score}%
                  </div>
                  <button
                    onClick={() => handleEnroll(rec.courseId._id)}
                    className="btn btn-primary"
                  >
                    Enroll Now
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
