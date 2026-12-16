# REST API Specification — Ransora DevTrace Lite (Level 1)

> **Status:** Stage 3 Express REST API implemented using an in-memory task store.

## Conventions

- **Base URL:** `http://localhost:5000/api`
- **Content-Type:** `application/json`
- **Success Envelope:**
  ```json
  {
    "success": true,
    "data": {}
  }
  ```
- **Error Envelope:**
  ```json
  {
    "success": false,
    "error": {
      "code": "ERROR_CODE",
      "message": "Human-readable description",
      "details": []
    }
  }
  ```

## Task Resource Schema

| Field | Type | Constraints |
|---|---|---|
| `id` | `string` | Auto-generated (`task-1`, `task-2`, ...) |
| `title` | `string` | Required on `POST`/`PUT`; 3–120 trimmed chars |
| `description` | `string` | Optional; max 500 trimmed chars |
| `project` | `string` | Required on `POST`/`PUT`; 2–80 trimmed chars |
| `status` | `string` | One of `todo`, `in-progress`, `in-review`, `done` (default: `todo`) |
| `priority` | `string` | One of `low`, `medium`, `high` (default: `medium`) |
| `assignee` | `string` | Optional; max 80 trimmed chars |
| `dueDate` | `string \| null` | Optional ISO calendar date (`YYYY-MM-DD`) or `null` |
| `createdAt` | `string` | ISO-8601 timestamp (server-managed) |
| `updatedAt` | `string` | ISO-8601 timestamp (server-managed) |

---

## Implemented Endpoints

### 1. Health Check
- **`GET /api/health`**
  - **Response (`200 OK`):**
    ```json
    {
      "success": true,
      "data": {
        "status": "ok",
        "service": "Ransora DevTrace Lite API",
        "environment": "development",
        "uptimeSeconds": 1.24,
        "timestamp": "2026-12-15T20:00:00.000Z"
      }
    }
    ```

### 2. List Tasks
- **`GET /api/tasks`**
  - **Optional Query Parameters:** `status`, `priority`, `project`, `search`
  - **Responses:**
    - `200 OK` — Returns `{ "success": true, "data": [...], "meta": { "count": <number> } }`
    - `400 Bad Request` (`VALIDATION_ERROR`) — Invalid `status` or `priority` query filter

### 3. Get Single Task
- **`GET /api/tasks/:id`**
  - **Responses:**
    - `200 OK` — Returns `{ "success": true, "data": { ... } }`
    - `404 Not Found` (`TASK_NOT_FOUND`) — Task ID does not exist

### 4. Create Task
- **`POST /api/tasks`**
  - **Request Body:**
    ```json
    {
      "title": "Connect Fetch API client to task list",
      "description": "Render dynamic task rows from GET /api/tasks.",
      "project": "Codveda Frontend Lab",
      "status": "todo",
      "priority": "high",
      "assignee": "Nwokoma Ransom Chidubem",
      "dueDate": "2026-12-20"
    }
    ```
  - **Responses:**
    - `201 Created` — Returns created task
    - `400 Bad Request` (`VALIDATION_ERROR` or `INVALID_JSON`) — Validation failure or malformed JSON

### 5. Replace Task (Full Update)
- **`PUT /api/tasks/:id`**
  - **Request Body:** Full task payload (`title` and `project` required; optional fields default if omitted).
  - **Responses:**
    - `200 OK` — Returns replaced task (preserves `id` and `createdAt`)
    - `400 Bad Request` (`VALIDATION_ERROR` or `INVALID_JSON`)
    - `404 Not Found` (`TASK_NOT_FOUND`)

### 6. Update Task (Partial Update)
- **`PATCH /api/tasks/:id`**
  - **Request Body:** At least one updatable field (`title`, `description`, `project`, `status`, `priority`, `assignee`, `dueDate`).
  - **Responses:**
    - `200 OK` — Returns updated task
    - `400 Bad Request` (`VALIDATION_ERROR` or `INVALID_JSON`)
    - `404 Not Found` (`TASK_NOT_FOUND`)

### 7. Delete Task
- **`DELETE /api/tasks/:id`**
  - **Responses:**
    - `200 OK` — Returns `{ "success": true, "data": { "id": "<id>", "deleted": true }, "message": "Task deleted successfully." }`
    - `404 Not Found` (`TASK_NOT_FOUND`)

---

## Error Codes

| HTTP Status | Code | Meaning |
|---|---|---|
| `400` | `VALIDATION_ERROR` | Missing/invalid fields or query filters |
| `400` | `INVALID_JSON` | Malformed JSON payload |
| `404` | `TASK_NOT_FOUND` | Requested task ID was not found |
| `404` | `NOT_FOUND` | Unknown API route |
| `413` | `PAYLOAD_TOO_LARGE` | Request body exceeds `100kb` |
| `500` | `INTERNAL_SERVER_ERROR` | Unexpected server error |
