import axiosInstance from "./api";

export const authAPI = {
  register: (userData) => axiosInstance.post("/auth/register", userData),
  login: (credentials) => axiosInstance.post("/auth/login", credentials),
  getCurrentUser: () => axiosInstance.get("/auth/me")
};

export const courseAPI = {
  getAllCourses: (params) => axiosInstance.get("/courses", { params }),
  getCourseById: (id) => axiosInstance.get(`/courses/${id}`),
  createCourse: (courseData) => axiosInstance.post("/courses", courseData),
  updateCourse: (id, courseData) => axiosInstance.put(`/courses/${id}`, courseData),
  deleteCourse: (id) => axiosInstance.delete(`/courses/${id}`)
};

export const recommendationAPI = {
  getRecommendedCourses: () => axiosInstance.get("/recommendations"),
  generateRecommendations: () => axiosInstance.post("/recommendations/generate"),
  enrollCourse: (courseId) => axiosInstance.post("/recommendations/enroll", { courseId }),
  getEnrolledCourses: () => axiosInstance.get("/recommendations/enrolled/courses"),
  updateRecommendationStatus: (id, status) =>
    axiosInstance.put(`/recommendations/${id}/status`, { status })
};

export const userAPI = {
  getUserProfile: () => axiosInstance.get("/users/profile"),
  updateUserProfile: (userData) => axiosInstance.put("/users/profile", userData),
  getAllUsers: () => axiosInstance.get("/users")
};
