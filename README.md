# TaskPilot AI

A responsive task and productivity management application built with React, Node.js, Express, and MongoDB. Users can manage personal tasks, track progress, and generate a structured task breakdown through a documented mock AI service.

**Repository:** https://github.com/AnshSharma16/taskpilot-ai

## Features

- Register and sign in with email and password.
- JWT-protected task operations.
- Create, view, edit, and delete tasks.
- Set task descriptions, categories, priorities, statuses, and due dates.
- Search, filter, and sort tasks.
- View task statistics and completion progress.
- Generate a deterministic task breakdown through the mock AI endpoint.
- User-scoped task access: users can only read or modify their own tasks.
- Responsive React dashboard with loading and error feedback.

## Technology

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| API | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Token (JWT), bcryptjs |
| Validation | Zod |
| HTTP client | Axios |
| Icons | Lucide React |

## Architecture

The application uses a client-server architecture:

1. **React client** renders the authentication screens and task dashboard.
2. **Axios** sends JSON requests to the Express REST API and attaches the JWT bearer token to protected requests.
3. **Express routes and middleware** handle routing, authentication, and request validation.
4. **Controllers and services** separate HTTP handling from application logic.
5. **Mongoose models** persist users and tasks in MongoDB.
6. **AI service** currently provides a deterministic mock task breakdown; it does not call an external language model.

### Backend structure

```text
server/
└── src/
    ├── config/        # MongoDB connection
    ├── controllers/  # HTTP request handlers
    ├── middleware/   # Authentication and validation
    ├── models/       # Mongoose schemas
    ├── routes/       # Express route definitions
    ├── services/     # Business logic and mock AI
    └── validators/   # Zod request schemas
```

### Frontend structure

```text
client/
└── src/
    ├── pages/        # Login, registration, dashboard
    └── services/     # Axios API client
```

## Data model

### User

| Field | Type | Notes |
|---|---|---|
| name | String | Required |
| email | String | Required, unique, stored lowercase |
| password | String | Required, bcrypt hash; excluded from normal queries |
| createdAt / updatedAt | Date | Managed by Mongoose timestamps |

### Task

| Field | Type | Notes |
|---|---|---|
| user | ObjectId | Required reference to the owning User |
| title | String | Required |
| description | String | Optional |
| category | String | Defaults to General |
| priority | String | low, medium, or high |
| status | String | pending, in-progress, or completed |
| dueDate | Date | Optional |
| createdAt / updatedAt | Date | Managed by Mongoose timestamps |

Task queries include the authenticated user's ID to enforce ownership for listing, updating, and deleting records.

## API reference

Base URL (local): `http://localhost:5000/api`

| Method | Endpoint | Authentication | Purpose |
|---|---|---|---|
| GET | `/health` | No | API health check |
| POST | `/auth/register` | No | Create an account |
| POST | `/auth/login` | No | Authenticate and receive a JWT |
| GET | `/tasks` | Bearer token | List the current user's tasks |
| POST | `/tasks` | Bearer token | Create a task |
| PATCH | `/tasks/:id` | Bearer token | Update an owned task |
| DELETE | `/tasks/:id` | Bearer token | Delete an owned task |
| POST | `/ai/breakdown` | Bearer token | Generate a mock task breakdown |

### Task list query parameters

- `search`: search task titles.
- `status`: filter by status.
- `priority`: filter by priority.
- `category`: filter by category.

Protected endpoints require:

```http
Authorization: Bearer <jwt>
```

Successful API responses use JSON. Validation failures return HTTP 400; missing or invalid authentication returns HTTP 401; an unavailable task returns HTTP 404. Registration reports an already-registered email with HTTP 409.

## Run locally

### Prerequisites

- Node.js and npm
- MongoDB local instance or a MongoDB Atlas connection string
- Git

### 1. Clone the repository

```bash
git clone https://github.com/AnshSharma16/taskpilot-ai.git
cd taskpilot-ai
```

### 2. Configure and start the backend

```bash
cd server
npm install
```

Create `server/.env` using `server/.env.example`:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/taskpilot
JWT_SECRET=replace_with_a_long_random_secret
```

Set `MONGODB_URI` to your own MongoDB connection string. Use a long, private value for `JWT_SECRET`.

Start the API:

```bash
npm run dev
```

The API runs at `http://localhost:5000`. Check `http://localhost:5000/api/health`.

### 3. Configure and start the frontend

Open a second terminal:

```bash
cd client
npm install
```

Create `client/.env` using `client/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Environment variables

| File | Variable | Description |
|---|---|---|
| `server/.env` | `PORT` | Express server port |
| `server/.env` | `NODE_ENV` | Runtime environment |
| `server/.env` | `MONGODB_URI` | MongoDB connection string |
| `server/.env` | `JWT_SECRET` | Secret used to sign JWTs |
| `client/.env` | `VITE_API_URL` | Backend API base URL |

Copy the corresponding `.env.example` files and fill in local values. Never commit real `.env` files, database credentials, or signing secrets. Variables prefixed with `VITE_` are exposed to the browser and must not contain secrets.

## AI implementation disclosure

The task-breakdown feature is currently a **mock AI service**. It returns a deterministic set of generic steps based on the submitted task title and description. It does not connect to Gemini, OpenAI, or another external model, and the returned steps should not be represented as model-generated output.

No external AI API key is required to run this implementation.

## Screenshots and demo

Add screenshots or a short screen recording of the working application here before final submission. Do not add placeholder images or claim a deployed demo if one is not available.

## Development notes

- Passwords are hashed with bcryptjs before persistence.
- JWTs are issued on successful registration and login.
- Zod validates authentication and task request bodies.
- Protected task operations scope database queries to the authenticated user.
- The frontend stores the authentication token in local storage for API requests.

## Acknowledgement

Built as a practical assignment for **SyncSaS Technologies**.

- Company website: https://www.syncsas.com/
- GitHub organization: https://github.com/SyncSasTechnologies


## AI-assisted development

AI tools were used for development assistance, including implementation guidance, debugging, and documentation. The candidate is responsible for reviewing, understanding, testing the submitted code.
