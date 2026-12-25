# Frigga – Task Management System

A full-stack Task Management System built using the MERN stack with React, Node.js, Express.js, MongoDB Atlas, and Tailwind CSS.

## Overview

Frigga helps users create, organize, update, track, and manage their daily tasks through a clean and responsive dashboard.

## Features

- Create, read, update, and delete tasks.
- Set task priorities: Low, Medium, High.
- Manage task statuses: Pending, In Progress, Completed.
- Dashboard with real-time task statistics.
- Search tasks by title and description.
- Filter tasks by status and priority.
- Set task due dates.
- Form validation and API error handling.
- Responsive user interface.
- MongoDB Atlas database integration.

## Technology Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- Axios
- Lucide React
- React Hot Toast

**Backend**
- Node.js
- Express.js
- Mongoose
- MongoDB Atlas
- CORS
- dotenv

## Project Structure

```text
Frigga Task Management System/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/satrajitsahu/Frigga-Task-Management-System.git
cd Frigga-Task-Management-System
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a specific task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Get dashboard statistics |

### Search and Filtering

The tasks endpoint supports query parameters:

```text
/api/tasks?search=meeting
/api/tasks?status=Pending
/api/tasks?priority=High
/api/tasks?status=In%20Progress&priority=Medium
```

## Available Scripts

**Backend**
- `npm run dev` – Start development server.
- `npm start` – Start production server.

**Frontend**
- `npm run dev` – Start Vite development server.
- `npm run build` – Create production build.
- `npm run preview` – Preview production build.
- `npm run lint` – Run ESLint checks.

## Development and Testing

The project was developed with a Code0-assisted planning workflow, followed by manual implementation and verification.

The following areas were tested:
- Task creation, retrieval, updating, and deletion.
- Task search and filtering.
- Dashboard statistics.
- Invalid task title validation.
- MongoDB Atlas connectivity.
- Frontend linting and production build.

## Future Improvements

- User authentication and authorization.
- User-specific task management.
- Task reminders and notifications.
- Deployment and production monitoring.

## Author

**Satrajit Sahu**

GitHub: [satrajitsahu](https://github.com/satrajitsahu)

---

*Built as a full-stack software development assessment project.*