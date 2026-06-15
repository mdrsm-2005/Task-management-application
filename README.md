# Task Management Application

A full-stack task management app built with React, Vite, Tailwind CSS, Node.js, Express, MongoDB, Mongoose, JWT authentication, and Axios.

## Project structure

- `client/` - React frontend
- `server/` - Node/Express backend

## Features

- User registration and login
- JWT authentication with protected routes
- Password hashing with bcrypt
- Task CRUD
- Search, filter, sort tasks
- Dashboard stats
- Responsive design with Tailwind CSS
- Toast notifications and loading states

## Backend setup

1. Navigate to the server folder:
   ```bash
   cd "c:\Task Management Application\server"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and set values:
   ```bash
   copy .env.example .env
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```

## Frontend setup

1. Navigate to the client folder:
   ```bash
   cd "c:\Task Management Application\client"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and keep `VITE_API_URL` pointing to your backend:
   ```bash
   copy .env.example .env
   ```
4. Start the frontend app:
   ```bash
   npm run dev
   ```

## API routes

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`

### Tasks
- `GET /api/tasks`
- `GET /api/tasks/:id`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

## Notes

- Store the JWT token in `localStorage` on successful login/registration.
- Protected routes require `Authorization: Bearer <token>`.
