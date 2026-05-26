# Task Manager

A full-stack task management web application with user authentication, task CRUD, and real-time updates.

## Structure
- `backend/`: Express API, JWT auth, WebSocket updates, JSON persistence
- `frontend/`: React + Vite UI for login, task tracking, and responsive design

## Setup
1. Install dependencies from the root:
   ```bash
   npm install
   ```
2. Start both servers:
   ```bash
   npm run dev
   ```
3. Backend runs on `http://localhost:4000`
4. Frontend runs on `http://localhost:5173`

## Features
- Register/login with JWT authorization
- Task create, read, update, delete
- Real-time task updates via WebSockets
- Responsive interface for desktop and mobile

## Notes
- The backend stores data in `backend/data/db.json`.
- Use the app to learn API integration, auth, and reactive UI updates.
