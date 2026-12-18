# TaskPilot AI

**AI-Powered Task & Productivity Management System**

TaskPilot AI is a full-stack task management application that helps users organize, track, and manage their work. It provides task creation and management, progress tracking, and AI-powered task breakdown using Google Gemini.

## Features

### Authentication
- User registration and login.
- Password hashing with bcrypt.
- JWT-based authentication.
- Protected API routes.
- User-specific task access.

### Task Management
- Create, view, update, and delete tasks.
- Set task priority, status, category, and due date.
- Add task descriptions.
- Search tasks.
- Filter tasks by status.
- Sort tasks.
- Track task statistics and completion progress.

### AI Task Breakdown
- Generate task breakdowns using Google Gemini.
- Send a task's title and description to the AI service.
- Receive structured, sequential steps.
- Display generated steps in the dashboard.

### User Interface
- React-based dashboard.
- Responsive layout.
- Loading and error states.
- Task management interface.
- AI breakdown modal.

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Validation | Zod |
| API Communication | Axios |
| AI Integration | Google Gemini, `@google/genai` |
| Icons | Lucide React |

## Architecture

The application follows a client-server architecture.

```text
React Frontend
      |
      | Axios HTTP Requests
      v
Express REST API
      |
      v
Routes
      |
      v
Middleware
      |
      v
Controllers
      |
      v
Services
      |
      +----------> MongoDB (Mongoose)
      |
      +----------> Google Gemini API
```

The backend separates routing, request validation, controllers, services, and database models to keep responsibilities organized.

## Project Structure

```text
taskpilot-ai/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       └── ...
│
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── services/
│       └── validators/
│
├── screenshots/
│   ├── login.png
│   ├── dashboard.png
│   ├── task-management.png
│   └── gemini-breakdown.png
│
├── .gitignore
└── README.md
```

## Database Models

### User

Stores registered user information.

| Field | Description |
|---|---|
| name | User's name |
| email | Unique user email |
| password | Hashed password |
| createdAt | Account creation timestamp |
| updatedAt | Last update timestamp |

### Task

Stores tasks associated with individual users.

| Field | Description |
|---|---|
| user | Reference to the owning user |
| title | Task title |
| description | Task description |
| category | Task category |
| priority | Task priority |
| status | Task status |
| dueDate | Task deadline |
| createdAt | Creation timestamp |
| updatedAt | Last update timestamp |

## API Documentation

Base URL:

```text
http://localhost:5000/api
```

### Health

| Method | Endpoint | Access |
|---|---|---|
| GET | `/health` | Public |

### Authentication

| Method | Endpoint | Access |
|---|---|---|
| POST | `/auth/register` | Public |
| POST | `/auth/login` | Public |

### Tasks

| Method | Endpoint | Access |
|---|---|---|
| GET | `/tasks` | Protected |
| POST | `/tasks` | Protected |
| PATCH | `/tasks/:id` | Protected |
| DELETE | `/tasks/:id` | Protected |

### AI

| Method | Endpoint | Access |
|---|---|---|
| POST | `/ai/breakdown` | Protected |

Protected endpoints require a valid JWT bearer token.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB database
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/AnshSharma16/taskpilot-ai.git
cd taskpilot-ai
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_supported_gemini_model
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 3. Configure the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Vite will display the local frontend URL in the terminal.

## Google Gemini Integration

TaskPilot AI uses Google Gemini to generate task-specific breakdowns.

The process:

1. The user selects a task and requests an AI breakdown.
2. The frontend sends the task title and description to the backend.
3. The protected AI endpoint invokes the Gemini service.
4. Gemini generates structured steps in JSON format.
5. The backend returns the generated steps.
6. The frontend displays the breakdown in a modal.

The Gemini API key and model configuration are stored in backend environment variables.

## Environment Variables

| Variable | Location | Purpose |
|---|---|---|
| `PORT` | Server | Backend port |
| `NODE_ENV` | Server | Runtime environment |
| `MONGODB_URI` | Server | MongoDB connection string |
| `JWT_SECRET` | Server | JWT signing secret |
| `GEMINI_API_KEY` | Server | Google Gemini API key |
| `GEMINI_MODEL` | Server | Gemini model identifier |
| `VITE_API_URL` | Client | Backend API base URL |

Never commit actual `.env` files or API credentials.

## Application Screenshots

### Login

![Login](screenshots/login.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Task Management

![Task Management](screenshots/task-management.png)

### Gemini Task Breakdown

![Gemini Task Breakdown](screenshots/gemini-breakdown.png)

## Acknowledgement

Developed as part of the Graduate Software Engineer Trainee practical assignment.

**Organization:** [SyncSaS Technologies](https://github.com/SyncSasTechnologies)

## Development Disclosure

AI tools were used as development assistance during implementation and debugging. The project was reviewed and tested locally.