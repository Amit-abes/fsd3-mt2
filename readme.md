# Campus Lost and Found Portal

A full-stack MERN application for reporting and managing lost or found items on campus.

## Project structure

- `frontend/` - React + Vite client
- `backend/` - Node.js, Express, and Mongoose API

## Prerequisites

- Node.js 18 or newer
- npm
- Local or hosted MongoDB

## Setup

### Backend

```powershell
cd backend
Copy-Item .env.example .env
npm install
npm run dev
```

Run these commands from the repository root. Start MongoDB locally first; the backend defaults to `mongodb://127.0.0.1:27017/CampusLostFoundDB` if `MONGODB_URI` is not set. For hosted MongoDB, replace the value in `backend/.env` with your own connection string and keep that file private.

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The Vite development server proxies `/api` to `http://localhost:5000`.

For deployment, set `VITE_API_URL` in the frontend environment to the deployed backend URL. In this repository, leave it blank for local Vite proxy usage.

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/items` | Create a report |
| GET | `/api/items` | Get all reports with optional search/type/category filters |
| GET | `/api/items/:id` | Get report details |
| PUT | `/api/items/:id` | Update report details or status |
| DELETE | `/api/items/:id` | Delete a report |
| GET | `/api/dashboard` | Get report statistics |

## Footer

Before submission, replace `Your Name` and `Your Roll Number` in `frontend/src/App.jsx` with the student's name and roll number.
