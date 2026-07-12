# The Daily Ledger — MERN To-Do List Application

A full-stack task management app built with MongoDB, Express, React, and Node.js. Tasks are recorded, checked off, and voided like entries in a ledger book — with a running "balance" of open items.

## Features

- Create, read, update, and delete tasks (full CRUD)
- Mark tasks complete/incomplete with a single click
- Priority levels (low / medium / high) with color coding
- Optional notes per task
- Filter by all / open / settled
- Optimistic UI updates for a snappy feel
- Responsive layout down to mobile

## Tech stack

- **Frontend:** React 18 (Vite), plain CSS with design tokens
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **API:** RESTful JSON endpoints under `/api/tasks`

## Project structure

```
mern-todo/
├── backend/
│   ├── models/Task.js       # Mongoose schema
│   ├── routes/tasks.js      # CRUD route handlers
│   ├── server.js            # Express app entry point
│   ├── .env.example         # Environment variable template
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── TaskForm.jsx
    │   │   ├── TaskList.jsx
    │   │   └── TaskItem.jsx
    │   ├── App.jsx
    │   ├── api.js            # fetch wrapper for the REST API
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js        # proxies /api to the backend in dev
    └── package.json
```

## Getting started

### Prerequisites

- Node.js 18+
- A MongoDB instance — either local (`mongod`) or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
# edit .env and set MONGO_URI to your MongoDB connection string
npm run dev
```

The API will start on `http://localhost:5000`.

### 2. Frontend setup

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The app will start on `http://localhost:5173` and proxy `/api` requests to the backend automatically.

### 3. Open the app

Visit `http://localhost:5173` in your browser.

## API reference

| Method | Endpoint                | Description                       |
|--------|--------------------------|-----------------------------------|
| GET    | `/api/tasks`             | List all tasks                    |
| GET    | `/api/tasks/:id`         | Get a single task                 |
| POST   | `/api/tasks`             | Create a task                     |
| PUT    | `/api/tasks/:id`         | Update a task                     |
| PATCH  | `/api/tasks/:id/toggle`  | Toggle completed state            |
| DELETE | `/api/tasks/:id`         | Delete a task                     |
| GET    | `/api/health`            | Health check + DB connection state|

### Example: create a task

```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Write project README", "priority": "high"}'
```

## Deployment notes

- **Backend:** deploy to Render, Railway, or Heroku; set `MONGO_URI` and `CLIENT_ORIGIN` as environment variables.
- **Frontend:** build with `npm run build` in `frontend/` and deploy the `dist/` folder to Vercel or Netlify. Update the API base URL (or proxy config) to point at your deployed backend.
- **Database:** use MongoDB Atlas for a managed, production-ready database.

## Possible next steps

- User authentication (JWT) so tasks are scoped per user
- Due dates and reminders
- Drag-and-drop reordering
- Automated tests (Jest + React Testing Library, Supertest for the API)
