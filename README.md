# Online Learning & Course Recommendation Platform

A comprehensive web application for discovering and enrolling in online courses with AI-powered personalized recommendations.

## Features

- **User Authentication**: Secure registration and login with JWT
- **Course Catalog**: Browse thousands of courses across multiple categories
- **Personalized Recommendations**: AI-powered course suggestions based on interests and skills
- **Course Management**: Enroll in courses and track progress
- **User Profiles**: Manage interests, skills, and learning journey
- **Search & Filtering**: Find courses by category, level, and keywords
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Project Structure

```
├── client/                  # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/           # Page components
│   │   ├── styles/          # CSS stylesheets
│   │   ├── context/         # React context for state management
│   │   ├── api.js           # API client configuration
│   │   ├── services.js      # API service functions
│   │   └── App.js           # Main App component
│   └── package.json
│
└── server/                  # Express backend
    ├── config/              # Database configuration
    ├── controllers/         # Route controllers
    ├── middleware/          # Custom middleware
    ├── models/              # Database models
    ├── routes/              # API routes
    ├── utils/               # Utility functions
    ├── server.js            # Main server file
    ├── .env                 # Environment variables
    └── package.json
```

## Tech Stack

### Frontend
- React 18
- React Router v6
- Axios
- CSS3

### Backend
- Node.js
- Express
- MongoDB
- Mongoose
- JWT (JSON Web Tokens)
- Bcryptjs

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with your MongoDB URI and JWT secret:
```
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
```

4. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will open at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile

### Courses
- `GET /api/courses` - Get all courses (with filters)
- `GET /api/courses/:id` - Get course details
- `POST /api/courses` - Create a new course
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course

### Recommendations
- `GET /api/recommendations` - Get recommended courses
- `POST /api/recommendations/generate` - Generate recommendations
- `POST /api/recommendations/enroll` - Enroll in a course
- `GET /api/recommendations/enrolled/courses` - Get enrolled courses
- `PUT /api/recommendations/:id/status` - Update recommendation status

### Users
- `GET /api/users` - Get all users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

## Course Categories

- Web Development
- Mobile Development
- Data Science
- Machine Learning
- Cloud Computing
- DevOps
- AI
- Cybersecurity
- UI/UX Design
- Game Development

## Features Overview

### For Students
- Browse courses across 10+ categories
- Get personalized course recommendations
- Enroll in courses instantly
- Track learning progress
- Manage profile and learning preferences
- Filter courses by level, category, and search

### For Instructors
- Create and manage courses
- Set course pricing and duration
- Manage course content and prerequisites
- Track student enrollment

## Future Enhancements

- Video streaming integration
- Course completion certificates
- Student reviews and ratings
- Discussion forums
- Live classes integration
- Mobile app
- Payment gateway integration
- Advanced analytics and reporting
- Machine learning algorithm improvements

## Contributing

Contributions are welcome! Please feel free to submit pull requests.

## License

This project is licensed under the MIT License.

## Support

For support, email support@learnhub.com or open an issue on GitHub.
