# REST API Specification — Ransora DevTrace Lite (Level 1)

> **Status:** Planned for **Stage 3 (Express Backend)**. Endpoints below have not been implemented or executed yet.

## Conventions

- **Base URL:** `http://localhost:5000/api`
- **Content-Type:** `application/json`
- **Response Envelope:**
  - Success: `{ "success": true, "data": ... }`
  - Error: `{ "success": false, "error": { "code": "...", "message": "...", "details": [...] } }`

## Planned Endpoints

### Health & Dashboard
- `GET /api/health` — Returns `200 OK` with service status, environment, and uptime.
- `GET /api/dashboard/summary` — Returns `200 OK` with live statistics computed from in-memory project and task records (total projects, total/completed/in-progress/blocked tasks, overall completion rate, delayed/at-risk milestone counts, and recent activity feed).

### Projects
- `GET /api/projects` — Retrieve all projects with computed progress percentage and risk/delay indicator (`200 OK`).
- `GET /api/projects/:id` — Retrieve a single project and its associated tasks (`200 OK` or `404 Not Found`).
- `POST /api/projects` — Create a new project (`201 Created` or `400 Bad Request`).
- `PATCH /api/projects/:id` — Update project fields (`200 OK`, `400 Bad Request`, or `404 Not Found`).
- `DELETE /api/projects/:id` — Delete a project (`200 OK` or `404 Not Found`).

### Tasks
- `GET /api/tasks` — Retrieve all tasks, supporting optional query filters (`status`, `priority`, `projectId`, `search`) (`200 OK`).
- `GET /api/tasks/:id` — Retrieve an individual task (`200 OK` or `404 Not Found`).
- `POST /api/tasks` — Create a new task and update project progress/activity trace (`201 Created` or `400 Bad Request`).
- `PATCH /api/tasks/:id` — Update task properties/status and recalculate project progress (`200 OK`, `400 Bad Request`, or `404 Not Found`).
- `DELETE /api/tasks/:id` — Delete a task and recalculate project progress (`200 OK` or `404 Not Found`).
