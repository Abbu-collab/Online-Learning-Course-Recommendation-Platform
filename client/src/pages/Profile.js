import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { userAPI } from "../services";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    interests: [],
    skills: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const { logout } = useAuth();

  const interests = [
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

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const response = await userAPI.getUserProfile();
        setProfile(response.data.data);
        setFormData({
          name: response.data.data.name,
          interests: response.data.data.interests,
          skills: response.data.data.skills
        });
      } catch (err) {
        setError("Failed to load profile");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleInterestChange = (interest) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSkillsChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      skills: e.target.value.split(",").map((s) => s.trim())
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      await userAPI.updateUserProfile(formData);
      setSuccess("Profile updated successfully!");
      setIsEditing(false);
      
      // Refresh profile
      const response = await userAPI.getUserProfile();
      setProfile(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile");
    }
  };

  if (loading) return <div className="loading">Loading profile...</div>;

  return (
    <div className="profile-page">
      <header className="profile-header">
        <h1>My Profile</h1>
        <button onClick={() => navigate("/dashboard")} className="btn">
          Back to Dashboard
        </button>
      </header>

      <div className="profile-container">
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        {!isEditing ? (
          <div className="profile-view">
            <div className="profile-info">
              <h2>{profile?.name}</h2>
              <p className="email">{profile?.email}</p>

              <section className="profile-section">
                <h3>Interests</h3>
                <div className="interests-display">
                  {profile?.interests?.length > 0 ? (
                    profile.interests.map((interest) => (
                      <span key={interest} className="badge">
                        {interest}
                      </span>
                    ))
                  ) : (
                    <p>No interests selected</p>
                  )}
                </div>
              </section>

              <section className="profile-section">
                <h3>Skills</h3>
                <div className="skills-display">
                  {profile?.skills?.length > 0 ? (
                    profile.skills.map((skill) => (
                      <span key={skill} className="badge badge-secondary">
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p>No skills added</p>
                  )}
                </div>
              </section>

              <section className="profile-section">
                <h3>Learning Journey</h3>
                <div className="stats">
                  <div className="stat">
                    <span className="stat-label">Enrolled Courses</span>
                    <span className="stat-value">{profile?.enrolledCourses?.length || 0}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Recommendations</span>
                    <span className="stat-value">{profile?.recommendedCourses?.length || 0}</span>
                  </div>
                </div>
              </section>

              <button onClick={() => setIsEditing(true)} className="btn btn-primary">
                Edit Profile
              </button>
            </div>
          </div>
        ) : (
          <div className="profile-edit">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Interests</label>
                <div className="interests-list">
                  {interests.map((interest) => (
                    <label key={interest} className="interest-checkbox">
                      <input
                        type="checkbox"
                        checked={formData.interests.includes(interest)}
                        onChange={() => handleInterestChange(interest)}
                      />
                      {interest}
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>Skills (comma separated)</label>
                <input
                  type="text"
                  value={formData.skills.join(", ")}
                  onChange={handleSkillsChange}
                  placeholder="e.g. JavaScript, Python, React"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
