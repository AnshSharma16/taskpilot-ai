# TaskPilot AI

**AI-Powered Task & Productivity Management System**

TaskPilot AI is a full-stack productivity management application designed to help users organize tasks, track progress, manage deadlines, and improve productivity through AI-powered assistance.

The application combines task management, progress tracking, and intelligent task breakdown into a unified dashboard.

## Features

### Task Management
- Create, view, update, and delete tasks.
- Assign priorities and categories.
- Track task status and deadlines.
- Search, filter, and sort tasks.

### Authentication & Authorization
- User registration and login.
- JWT-based authentication.
- Password hashing.
- Protected routes and user-specific task access.

### AI-Powered Assistance
- Generate task descriptions.
- Break large tasks into smaller actionable steps.
- Display AI-generated productivity suggestions.
- Handle AI service errors and loading states.

### Productivity Dashboard
- Overview of total tasks.
- Completed, pending, and in-progress task statistics.
- Task progress tracking.
- Responsive dashboard interface.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT, bcrypt |
| Validation | Zod |
| AI Integration | Mock AI Service / AI API |

## Project Structure

```text
taskpilot-ai/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       └── services/
│
├── server/
│   └── src/
│       ├── config/
│       ├── models/
│       ├── routes/
│       ├── controllers/
│       ├── middleware/
│       └── services/
│
├── .env.example
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB (local installation or MongoDB Atlas)
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/taskpilot-ai.git
cd taskpilot-ai
```

Install backend dependencies:

```bash
cd server
npm install
```

Install frontend dependencies:

```bash
cd ../client
npm install
```

### Environment Configuration

Create a `.env` file inside the server directory using `.env.example` as a reference.

Example configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
AI_API_KEY=
```

Never commit actual credentials or secrets.

### Running the Application

Start the backend:

```bash
cd server
npm run dev
```

Start the frontend in another terminal:

```bash
cd client
npm run dev
```

## Architecture

TaskPilot AI follows a modular client-server architecture.

- **Frontend:** Handles user interactions, dashboard rendering, and API communication.
- **Backend:** Provides RESTful APIs, authentication, validation, and business logic.
- **Database:** MongoDB stores user accounts and task information.
- **AI Service:** Handles task descriptions, task breakdown, and productivity suggestions.

## API Documentation

API endpoints and request/response examples will be documented as the backend implementation progresses.

## AI Tools & External Services

AI tools may be used during development for code assistance, debugging, and technical guidance.

The AI productivity feature will use a documented mock service or an external AI API, depending on availability.

## Development Status

🚧 Currently under development.

Features and implementation details will be updated as development progresses.

## Acknowledgement

Developed as a practical full-stack engineering project for the SyncSaS Technologies application process.

SyncSaS Technologies GitHub Organization: [Add official organization URL]

## License

No license has been assigned yet.
