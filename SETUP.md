# Online Learning Platform - Quick Start Guide

## Setup Instructions

### 1. Backend Setup

```bash
cd server
npm install
```

Update `.env` file with your MongoDB URI and JWT Secret.

Start the backend:
```bash
npm run dev
```

The backend will be available at `http://localhost:5000`

### 2. Frontend Setup

```bash
cd client
npm install
npm start
```

The frontend will open at `http://localhost:3000`

### 3. Seeding Data

When the backend starts, it automatically seeds 10 sample courses into the database.

## Testing the Application

1. **Register** at `http://localhost:3000/register`
2. **Login** with your credentials
3. **Update Profile** and select interests
4. **View Recommendations** on the Dashboard
5. **Browse Courses** and enroll
6. **Track Progress** in "My Courses"

## Key Features Implemented

✅ User Authentication (JWT)
✅ Course Management
✅ Personalized Recommendations
✅ Course Enrollment
✅ User Profiles
✅ Search & Filtering
✅ Responsive UI
✅ Error Handling
✅ Data Validation
✅ Database Seeding

## API Documentation

See [README.md](./README.md) for complete API documentation.

## Troubleshooting

### MongoDB Connection Issues
- Verify MONGO_URI in `.env` is correct
- Check if MongoDB cluster is active
- Ensure IP whitelist includes your connection

### CORS Issues
- Backend CORS is enabled for all origins
- Check if API endpoints are correct

### Frontend Not Loading
- Clear browser cache
- Check if backend is running on port 5000
- Verify API_URL in `client/src/api.js`

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database
JWT_SECRET=your_secret_key_here
```

## Running in Production

### Backend
```bash
npm install --production
npm start
```

### Frontend
```bash
npm run build
npm start
```

## Support

For issues or questions, please refer to the main README.md or contact support.
