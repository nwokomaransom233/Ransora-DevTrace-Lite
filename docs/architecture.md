# Architecture — Ransora DevTrace Lite (Level 1)

## Architectural Overview

Ransora DevTrace Lite uses a decoupled client-server architecture tailored to **Codveda Technology — Level 1 (Basic)** scope.

```text
+------------------------------------------+      Fetch API (JSON/HTTP)      +------------------------------------------+
|                Frontend                  | <-----------------------------> |           Supporting Backend             |
|    HTML5 / CSS3 / Vanilla JS (ESM)       |                                 |         Node.js + Express.js             |
|  - frontend/index.html                   |                                 |  - server.js -> app.js                   |
|  - frontend/css/styles.css               |                                 |  - routes/ -> middleware/ -> controllers/|
|  - frontend/js/main.js                   |                                 |  - data/taskStore.js (in-memory store)   |
|  - api/taskApi.js + components/ + utils/ |                                 |                                          |
+------------------------------------------+                                 +------------------------------------------+
```

---

## Backend Modules (`backend/src/`)

- **`server.js`**: Loads optional `.env` configuration from the project root, binds Express to `PORT` (default `5000`), and closes gracefully on `SIGINT`/`SIGTERM`.
- **`app.js`**: Configures `cors`, `express.json({ limit: '100kb' })`, mounts `/api`, and attaches 404 and error middleware (`createApp()` exported separately for isolated testing).
- **`routes/index.js` & `routes/taskRoutes.js`**: Routes `GET /api/health` and `/api/tasks` CRUD operations.
- **`controllers/healthController.js` & `controllers/taskController.js`**: Maps validated HTTP requests to store operations and returns standardized `{ success, data, meta }` / `{ success, error }` JSON envelopes.
- **`middleware/validateTask.js`**: Validates query parameters (`status`, `priority`), required `POST`/`PUT` fields, partial `PATCH` payloads, and calendar dates (`YYYY-MM-DD`).
- **`middleware/notFoundHandler.js` & `middleware/errorHandler.js`**: Handles unknown routes (`404 NOT_FOUND`), malformed JSON (`400 INVALID_JSON`), oversized payloads (`413`), and unexpected errors (`500`).
- **`data/taskStore.js`**: In-memory store seeded with 6 realistic sample tasks (`task-1` through `task-6`), monotonic ID generation, filtering (`status`, `priority`, `project`, `search`), and `resetTasks()` for test isolation.

---

## Frontend Modules (`frontend/`)

- **`index.html`**: Semantic HTML5 layout (`<aside>`, `<header>`, `<main>`, `<section>`, `<template>`, native `<dialog>`) with accessible `<label>` associations, ARIA live regions, and skip-link navigation.
- **`css/styles.css`**: Responsive design system featuring a dark navy sidebar (`#0b1220`), light workspace (`#f4f6f9`), breakpoints at `960px` and `600px` (verified down to `320px`), visible `:focus-visible` outlines, and `@media (prefers-reduced-motion: reduce)`.
- **`js/api/taskApi.js`**: Fetch API wrapper normalizing network errors (`NETWORK_ERROR`) and HTTP API errors (`ApiError`) into consistent exceptions.
- **`js/utils/formatters.js` & `js/utils/validators.js`**: Pure ES modules for UTC-safe date formatting, dynamic task summary calculation (`computeTaskSummary`), unique project extraction, and client-side validation.
- **`js/components/loadingParticles.js`**: Self-contained `<canvas>` controller rendering gentle multicoloured falling particles on the deep-black `#loading-overlay` with single-loop protection, viewport resize handling, reduced-motion compliance, and full listener/RAF cleanup on `stop()`.
- **`js/components/notifications.js`**: Reference-counted `beginLoading`/`endLoading`, dismissible notification banners (capped at 4), and API health indicator updates.
- **`js/components/taskView.js`**: XSS-safe DOM rendering using `textContent` and `<template>` cloning (no `innerHTML` on user-supplied fields).
- **`js/components/taskDialogs.js`**: Create/Edit and Delete `<dialog>` lifecycle, duplicate-submission prevention, `Escape`/backdrop guard during active requests, and trigger focus restoration.
- **`js/main.js`**: Coordinates state, initial load, sidebar navigation, mobile drawer toggle, debounced search, filters, refresh/retry, and CRUD handlers.

---

## Level 1 Scope Boundaries

- **Included:** HTML5, CSS3, Vanilla JS, Fetch API, Node.js, Express.js, in-memory store, automated `node --test` suites, responsive layout (`1440px` to `320px`), and loading/empty/error states.
- **Excluded:** Authentication/JWT, user roles, PostgreSQL database connection (verified in `environment-audit.md` for Level 2 readiness), ORMs, frontend frameworks, TypeScript, WebSockets, and GraphQL.
