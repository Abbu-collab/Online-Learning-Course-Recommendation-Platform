import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  return (
    <div className="home-page">
      <header className="home-header">
        <div className="navbar">
          <h1 className="logo">📚 LearnHub</h1>
          <nav className="nav-links">
            {isAuthenticated ? (
              <>
                <button onClick={() => navigate("/dashboard")} className="btn">
                  Dashboard
                </button>
              </>
            ) : (
              <>
                <button onClick={() => navigate("/login")} className="btn">
                  Sign In
                </button>
                <button onClick={() => navigate("/register")} className="btn btn-primary">
                  Sign Up
                </button>
              </>
            )}
          </nav>
        </div>

        <div className="hero">
          <h1>Learn from Anywhere, At Your Own Pace</h1>
          <p>Discover personalized course recommendations based on your interests and skills</p>
          {!isAuthenticated && (
            <button onClick={() => navigate("/register")} className="btn btn-primary btn-large">
              Get Started
            </button>
          )}
        </div>
      </header>

      <main className="home-main">
        <section className="features">
          <h2>Why Choose LearnHub?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-icon">🎯</span>
              <h3>Personalized Recommendations</h3>
              <p>AI-powered course suggestions based on your interests and skills</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">📚</span>
              <h3>Vast Course Library</h3>
              <p>Thousands of courses across multiple categories and skill levels</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">👨‍🏫</span>
              <h3>Expert Instructors</h3>
              <p>Learn from industry professionals and experienced educators</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">💪</span>
              <h3>Flexible Learning</h3>
              <p>Study at your own pace and complete courses whenever you want</p>
            </div>
          </div>
        </section>

        <section className="categories">
          <h2>Popular Categories</h2>
          <div className="categories-grid">
            {["Web Development", "Data Science", "Mobile Development", "Cloud Computing", "AI/ML", "Cybersecurity"].map(
              (cat) => (
                <div key={cat} className="category-card">
                  <h3>{cat}</h3>
                  <button
                    onClick={() => navigate("/courses")}
                    className="btn btn-secondary"
                  >
                    Explore
                  </button>
                </div>
              )
            )}
          </div>
        </section>

        <section className="cta">
          <h2>Ready to Start Learning?</h2>
          <p>Join thousands of students learning new skills every day</p>
          {!isAuthenticated && (
            <button onClick={() => navigate("/register")} className="btn btn-primary btn-large">
              Sign Up Now
            </button>
          )}
        </section>
      </main>

      <footer className="home-footer">
        <p>&copy; 2024 LearnHub. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
