# Student Management System

A complete MERN (MongoDB, Express, React, Node.js) stack application for managing students with MVC architecture.

## Tech Stack

- **Frontend**: React + Vite + Axios
- **Backend**: Node.js + Express
- **Database**: MongoDB Atlas + Mongoose
- **Styling**: Modern CSS

## Project Structure

```
student-management-system/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Student.js
│   ├── controllers/
│   │   └── studentController.js
│   ├── routes/
│   │   └── studentRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── StudentForm.jsx
│   │   │   ├── StudentList.jsx
│   │   │   └── StudentCard.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Backend API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/students | Create a new student |
| GET | /api/students | Get all students |
| GET | /api/students/:id | Get student by ID |
| PUT | /api/students/:id | Update student |
| DELETE | /api/students/:id | Delete student |

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MongoDB Atlas account

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Add your MongoDB URI to `.env`:
```
MONGO_URI=your_mongodb_atlas_connection_string
PORT=8080
```

5. Start the server:
```bash
npm run dev
```

### Frontend Setup

1. Open a new terminal and navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

## Features

### Backend
- MongoDB connection with Mongoose
- Express server with CORS and JSON middleware
- MVC architecture
- Full CRUD operations
- Error handling with try/catch

### Frontend
- Add Student Form (Name, Email, Course)
- View Students in card layout
- Edit Student
- Delete Student
- Search Student by Name
- Student Count display
- Loading States
- Success/Error Messages
- Responsive Design
- Modern UI with hover effects

## How to Run

1. Start backend: `cd backend && npm run dev`
2. Start frontend: `cd frontend && npm run dev`
3. Open http://localhost:3000 in your browser