# Ransora DevTrace Lite — Level 1 Technical Handover

- **Project Name:** Ransora DevTrace Lite
- **Developer:** Nwokoma Ransom Chidubem
- **Organisation Context:** Ransora Digital Studio *(Note: studio branding strings were omitted from the final Level 1 UI and `README.md` prior to commit `19c9882` per developer decision; retained here as organizational context for Level 2)*
- **Internship Program:** Codveda Technology — Full-Stack Development Internship (`Level 1 — Basic`)
- **Completed Level 1 Scope:**
  - **Task 1:** Setup Development Environment
  - **Task 3:** Frontend with HTML, CSS and JavaScript *(supported by a minimal in-memory Express.js REST API so the frontend performs genuine HTTP CRUD operations)*
- **Level 1 Repository Baseline:** `https://github.com/nwokomaransom233/Ransora-DevTrace-Lite.git` (branch `main`, commit `19c9882af74bec9e26275db005a88b2fa00b23fc`)
- **Handover Date:** 2026-12-17
- **Purpose of This Document:** Serve as the standalone architectural baseline for building **Level 2** (React, Node.js, Express, PostgreSQL) in a separate workspace without needing access to Level 1 development transcripts.

---

## Table of Contents

1. [Project Structure & Inspected File Inventory](#1-project-structure--inspected-file-inventory)
2. [Complete Technology Stack & Verified Environment](#2-complete-technology-stack--verified-environment)
3. [Application Architecture & Client–Server Communication](#3-application-architecture--clientserver-communication)
4. [REST API Endpoint Specification](#4-rest-api-endpoint-specification)
5. [Task Data Model, Validation Rules & Error Handling](#5-task-data-model-validation-rules--error-handling)
6. [Frontend Implementation, Components & Design Decisions](#6-frontend-implementation-components--design-decisions)
7. [Backend Implementation Details](#7-backend-implementation-details)
8. [Testing & Verification Summary](#8-testing--verification-summary)
9. [Existing Limitations, Unfinished Capabilities & Technical Debt](#9-existing-limitations-unfinished-capabilities--technical-debt)
10. [Level 1 → Level 2 Component Disposition (Retain, Improve, Replace)](#10-level-1--level-2-component-disposition-retain-improve-replace)
11. [Recommended Level 2 Architecture (React + Node.js + Express + PostgreSQL)](#11-recommended-level-2-architecture-react--nodejs--express--postgresql)
12. [Level 2 Evolution Strategy](#12-level-2-evolution-strategy)

---

## 1. Project Structure & Inspected File Inventory

Level 1 separates backend source code, static frontend assets, automated tests, technical documentation, and internship submission evidence into dedicated top-level directories:

```text
Ransora-DevTrace-Lite/
├── .env.example                                   # Non-sensitive env template (PORT, NODE_ENV, CORS_ORIGIN)
├── .gitignore                                     # Excludes node_modules/, .env*, logs, coverage, OS clutter
├── package.json                                   # Root ESM workspace scripts (install:backend, start, dev, test)
├── README.md                                      # Setup, run, API summary, and Level 1 scope documentation
├── backend/
│   ├── package.json                               # Backend ESM package (express, cors, dotenv)
│   ├── package-lock.json                          # Locked dependency tree (68 installed packages)
│   └── src/
│       ├── app.js                                 # Express app factory (createApp) & middleware pipeline
│       ├── server.js                              # Root .env loader, HTTP listener & SIGINT/SIGTERM shutdown
│       ├── controllers/
│       │   ├── healthController.js                # GET /api/health handler
│       │   └── taskController.js                  # CRUD handlers for /api/tasks
│       ├── data/
│       │   └── taskStore.js                       # In-memory task array, 6 seed records, filters & resetTasks()
│       ├── middleware/
│       │   ├── errorHandler.js                    # Centralized JSON error middleware (400/413/500)
│       │   ├── notFoundHandler.js                 # 404 JSON fallback for unmatched routes
│       │   └── validateTask.js                    # Query & body validation/sanitization middleware
│       └── routes/
│           ├── index.js                           # Mounts /health and /tasks under /api
│           └── taskRoutes.js                      # Connects validation middleware to taskController handlers
├── frontend/
│   ├── index.html                                 # Semantic HTML5 shell, ARIA landmarks, <template>, <dialog> modals
│   ├── assets/                                    # Reserved asset folder (.gitkeep only in Level 1)
│   ├── css/
│   │   └── styles.css                             # CSS3 design tokens, responsive layout, loading overlay, a11y
│   └── js/
│       ├── main.js                                # Application state, event wiring & API coordination
│       ├── api/
│       │   └── taskApi.js                         # Fetch API wrapper & ApiError class
│       ├── components/
│       │   ├── loadingParticles.js                # HTML5 <canvas> falling-particle controller
│       │   ├── notifications.js                   # Reference-counted loading state, toast banners, API badge
│       │   ├── taskDialogs.js                     # Create/Edit & Delete <dialog> controllers & focus management
│       │   └── taskView.js                        # XSS-safe DOM rendering (summary cards, task list, detail panel)
│       └── utils/
│           ├── formatters.js                      # Status/priority labels, UTC date formatter, summary calculations
│           └── validators.js                      # Client-side task input validation mirroring backend rules
├── tests/
│   ├── backend/
│   │   └── tasks.test.js                          # 17 HTTP integration tests against createApp()
│   └── frontend/
│       ├── loadingParticles.test.js               # 5 unit tests for particle opacity, RAF lifecycle & reduced motion
│       └── utils.test.js                          # 5 unit tests for formatters and input validators
├── docs/
│   ├── api-spec.md                                # Implemented Level 1 REST API specification
│   ├── architecture.md                            # High-level Level 1 module overview
│   ├── environment-audit.md                       # Verified Stage 1 workstation & PostgreSQL 17.12 audit
│   ├── qa-checklist.md                            # Stage-by-stage verification checklist
│   ├── setup-guide.md                             # Local setup, execution, and manual testing instructions
│   └── LEVEL-1-TECHNICAL-HANDOVER.md              # This technical handover document
└── submission/
    ├── README.md                                  # Codveda Level 1 submission summary
    ├── evidence-and-video-guide.md                # Screenshot inventory & demo video script outline
    └── Screenshots/                               # 7 captured PNG verification screenshots (01 through 07)
```

---

## 2. Complete Technology Stack & Verified Environment

### 2.1 Application Technologies

| Layer | Technology | Version / Specification | Role in Level 1 |
|---|---|---|---|
| **Frontend Markup** | HTML5 | Living Standard | Semantic page landmarks, native `<dialog>` modals, `<template>`, `<canvas>` |
| **Frontend Styling** | CSS3 | Custom Properties, Grid, Flexbox, `:has()` | Design tokens, dark sidebar + light workspace, responsive breakpoints (`1440px`–`320px`), `prefers-reduced-motion` |
| **Frontend Logic** | Vanilla JavaScript | ES Modules (`type="module"`) | Fetch API communication, client validation, state orchestration, DOM updates, canvas animation |
| **Backend Runtime** | Node.js | `v22.23.2` (`engines: ">=22.0.0"`) | Native ES Modules, built-in `fetch`, `node --watch`, and `node --test` |
| **Backend Framework** | Express.js | `5.3.0` (`^5.3.0` in `backend/package.json`) | HTTP routing, JSON body parsing (`100kb` limit), middleware pipeline |
| **CORS Middleware** | `cors` | `2.8.6` (`^2.8.6`) | Cross-origin headers allowing browser requests from local static frontend server |
| **Env Loader** | `dotenv` | `18.0.10` (`^18.0.10`) | Loads optional root `.env` (`PORT`, `NODE_ENV`, `CORS_ORIGIN`) |
| **Persistence** | In-Memory JS Array | `backend/src/data/taskStore.js` | Runtime storage seeded with 6 tasks (no database connection in Level 1) |
| **Automated Testing** | `node:test` + `node:assert/strict` | Built into Node.js 22 | Zero-dependency backend HTTP integration tests and frontend module unit tests |

### 2.2 Verified Local Workstation Tools (Ready for Level 2)

Verified on Windows x64 and recorded in `docs/environment-audit.md`:
- **Node.js:** `v22.23.2` (`C:\Users\USER\nodejs\node.exe`)
- **npm:** `10.9.8` (`C:\Users\USER\nodejs\npm.cmd`)
- **Git:** `2.55.0.windows.3` (`user.name=Nwokoma Ransom Chidubem`, `user.email=nwokomaransom233@gmail.com`, `init.defaultbranch=main`)
- **PostgreSQL:** `17.12` (`C:\Program Files\PostgreSQL\17\bin\psql.exe` on `PATH`; Windows service `postgresql-x64-17` `Running` with `Automatic` startup; verified accepting connections on `localhost:5432` via `pg_isready` without exposing credentials)
- **Editors & API Client:** Visual Studio Code `1.129.0` (with **Thunder Client** `v3.2.7` installed) and **Antigravity IDE**
- **Local Frontend Dev Server Used:** `npx serve frontend` (or Node `node:http` static server / VS Code Live Server on `http://localhost:3000`)

---

## 3. Application Architecture & Client–Server Communication

### 3.1 Runtime Topology

Level 1 runs as two decoupled local HTTP processes:

```mermaid
flowchart LR
  Browser["Browser Client<br/>(http://localhost:3000)"]
  StaticSrv["Static File Server<br/>(npx serve frontend)"]
  ExpressAPI["Express 5 REST API<br/>(http://localhost:5000/api)"]
  Middleware["CORS + JSON Parser (100kb)<br/>+ validateTask Middleware"]
  Controllers["healthController &<br/>taskController"]
  Store["In-Memory Store<br/>(taskStore.js — 6 seed tasks)"]

  StaticSrv -->|Serves HTML, CSS, ESM JS| Browser
  Browser -->|Fetch API JSON over HTTP| ExpressAPI
  ExpressAPI --> Middleware --> Controllers --> Store
```

### 3.2 How the Frontend Communicates with the Express REST API

1. **Base Configuration (`frontend/js/api/taskApi.js`):**
   - `API_BASE_URL` is defined as `'http://localhost:5000/api'`.
   - All requests pass through the internal `request(endpoint, options)` helper, which attaches `Accept: application/json` and conditionally adds `Content-Type: application/json` whenever a request `body` is supplied.
2. **CORS Negotiation (`backend/src/app.js`):**
   - If `process.env.CORS_ORIGIN` is unset (the default for local development), `cors({})` permits cross-origin requests from any local frontend port (e.g., `http://localhost:3000`).
   - If `CORS_ORIGIN` is defined in `.env`, `app.js` splits it by commas into an explicit origin allowlist.
3. **Initial & Refresh Data Flow (`frontend/js/main.js` → `loadTasksAndSummary`):**
   - Activates `#loading-overlay` via `beginLoading()` (unless `showOverlay: false` is passed after an inline dialog mutation) and disables `#refresh-tasks-btn` / `#retry-load-btn`.
   - Calls `GET /api/health` (`checkHealth()`) and updates `#api-status` to `Connected` (`.is-online`).
   - Executes `fetchTasks()` (unfiltered) to compute global summary counts (`Total`, `To Do`, `In Progress`, `Completed`, plus all 5 sidebar counters) and unique project filter `<option>`s.
   - If `state.filters` has active criteria, executes `fetchTasks(state.filters)` in parallel (`Promise.all`) to obtain the server-filtered task list; if no filters are active, reuses the single unfiltered promise so only one `GET /api/tasks` call is made.
   - If `state.selectedTaskId` is open in the details panel, refreshes it via `GET /api/tasks/:id` (`syncSelectedTaskDetail()`), hiding the panel automatically if the record no longer exists.
   - Guarantees `endLoading()` and button re-enablement inside `finally`.
4. **Filter & Search Flow (`applyFilters`):**
   - Typing in `#search-input` is debounced by `220ms`; dropdown changes (`status`, `priority`, `project`), sidebar view clicks, and form `reset` trigger `GET /api/tasks?...` with `URLSearchParams` and re-render `#task-list` while keeping global summary cards anchored to `state.allTasks`.
5. **Mutation Flow (Create, Edit, Delete):**
   - **Create:** Modal form validates client-side → `POST /api/tasks` → sets `state.selectedTaskId` to the new task ID → calls `loadTasksAndSummary({ showOverlay: false })` → displays green success notification.
   - **Edit:** Clicking `Edit` fetches fresh task state via `GET /api/tasks/:id` → opens modal → validates client-side → sends full replacement via `PUT /api/tasks/:id` (`replaceTask`) → reloads tasks/summary silently → displays green success notification.
   - **Delete:** Clicking `Delete` opens `#delete-confirm-dialog` → on confirm sends `DELETE /api/tasks/:id` → closes details panel if the deleted task was selected → reloads tasks/summary silently → displays green success notification.

---

## 4. REST API Endpoint Specification

All endpoints are mounted under `/api` and return `application/json`.

### 4.1 Response Envelopes

- **Success Envelope:**
  ```json
  {
    "success": true,
    "data": {},
    "meta": { "count": 6 }
  }
  ```
  *(`meta` is included on `GET /api/tasks`; `message` is included on `DELETE /api/tasks/:id`.)*

- **Error Envelope:**
  ```json
  {
    "success": false,
    "error": {
      "code": "VALIDATION_ERROR",
      "message": "Task validation failed.",
      "details": ["title must be between 3 and 120 characters."]
    }
  }
  ```
  *(`details` is included on `400 VALIDATION_ERROR` responses.)*

### 4.2 Complete Endpoint Inventory

| Method | Path | Middleware | Success Code & Payload | Error Codes |
|---|---|---|---|---|
| `GET` | `/api/health` | None | `200 OK` — `{ success: true, data: { status: "ok", service: "Ransora DevTrace Lite API", environment, uptimeSeconds, timestamp } }` | `500` |
| `GET` | `/api/tasks` | `validateTaskQuery` | `200 OK` — `{ success: true, data: Task[], meta: { count } }`. Optional query params: `status`, `priority`, `project` (case-insensitive exact match), `search` (case-insensitive substring across `title`, `description`, `project`, `assignee`). | `400 VALIDATION_ERROR` (invalid `status` or `priority`) |
| `GET` | `/api/tasks/:id` | None | `200 OK` — `{ success: true, data: Task }` | `404 TASK_NOT_FOUND` |
| `POST` | `/api/tasks` | `validateCreateTask` | `201 Created` — `{ success: true, data: Task }` (generates `id: "task-<N>"`, `createdAt`, `updatedAt`) | `400 VALIDATION_ERROR`, `400 INVALID_JSON`, `413 PAYLOAD_TOO_LARGE` |
| `PUT` | `/api/tasks/:id` | `validateReplaceTask` | `200 OK` — `{ success: true, data: Task }` (replaces record, preserves `id` and `createdAt`, resets omitted optional fields to defaults, refreshes `updatedAt`) | `400 VALIDATION_ERROR`, `400 INVALID_JSON`, `404 TASK_NOT_FOUND`, `413` |
| `PATCH` | `/api/tasks/:id` | `validatePatchTask` | `200 OK` — `{ success: true, data: Task }` (merges provided fields, preserves `id`, `createdAt`, and unmentioned fields, refreshes `updatedAt`) | `400 VALIDATION_ERROR` (including `{}` or no recognized fields), `400 INVALID_JSON`, `404 TASK_NOT_FOUND`, `413` |
| `DELETE` | `/api/tasks/:id` | None | `200 OK` — `{ success: true, data: { id, deleted: true }, message: "Task deleted successfully." }` | `404 TASK_NOT_FOUND` |
| `ANY` | `*` (unmatched) | `notFoundHandler` | — | `404 NOT_FOUND` (`Route <METHOD> <URL> not found.`) |

---

## 5. Task Data Model, Validation Rules & Error Handling

### 5.1 Task Entity Schema

```json
{
  "id": "task-1",
  "title": "Verify local Node.js, Git, and PostgreSQL 17 environment",
  "description": "Audit development tools, configure Git identity, and record results in environment-audit.md.",
  "project": "Ransora DevTrace Lite",
  "status": "done",
  "priority": "high",
  "assignee": "Nwokoma Ransom Chidubem",
  "dueDate": "2026-12-15",
  "createdAt": "2026-12-15T10:00:00.000Z",
  "updatedAt": "2026-12-15T18:55:00.000Z"
}
```

### 5.2 Field Validation & Sanitization Rules

Enforced identically in `backend/src/middleware/validateTask.js` (attaching sanitized output to `req.validatedBody`) and `frontend/js/utils/validators.js`:

| Field | Type | Required (`POST`/`PUT`) | Required (`PATCH`) | Constraints & Normalization | Default (`POST`/`PUT`) |
|---|---|---|---|---|---|
| `id` | `string` | Server-generated | Immutable | Sequential `task-<nextTaskNumber++>` (never reused after deletes during runtime) | Auto |
| `title` | `string` | **Yes** | Optional | Trimmed length `3`–`120` chars | — |
| `project` | `string` | **Yes** | Optional | Trimmed length `2`–`80` chars | — |
| `description` | `string` | Optional | Optional | `null`/`undefined` → `""`; trimmed length `<= 500` chars | `""` |
| `status` | `string` | Optional | Optional | Enum: `'todo' \| 'in-progress' \| 'in-review' \| 'done'` | `'todo'` |
| `priority` | `string` | Optional | Optional | Enum: `'low' \| 'medium' \| 'high'` | `'medium'` |
| `assignee` | `string` | Optional | Optional | `null`/`undefined` → `""`; trimmed length `<= 80` chars | `""` |
| `dueDate` | `string \| null` | Optional | Optional | `null`/`undefined`/`""` → `null`; otherwise `YYYY-MM-DD` verified against UTC `Date` year/month/day (rejects impossible calendar dates such as `2026-02-31`) | `null` |
| `createdAt` | `string` | Server-generated | Immutable | ISO-8601 UTC timestamp (`new Date().toISOString()`) | Auto |
| `updatedAt` | `string` | Server-generated | Auto-updated | ISO-8601 UTC timestamp updated on `POST`, `PUT`, `PATCH` | Auto |

Additional `PATCH` rule: `req.body` must be a plain JSON object containing **at least one** key from `['title', 'description', 'project', 'status', 'priority', 'assignee', 'dueDate']`; unknown keys are ignored during sanitization, and an empty or unknown-key-only object returns `400 VALIDATION_ERROR`.

### 5.3 Error-Handling Strategy

1. **Backend Centralized Pipeline (`backend/src/middleware/`):**
   - `validateTask.js` collects all field errors in a single pass (rather than failing on the first invalid field) so clients receive a complete `details: string[]` array with HTTP `400`.
   - `notFoundHandler.js` catches unmatched paths/methods and returns `404 NOT_FOUND`.
   - `errorHandler.js` intercepts malformed JSON (`SyntaxError` with `err.status === 400 && 'body' in err` → `400 INVALID_JSON`), body size violations (`err.type === 'entity.too.large'` → `413 PAYLOAD_TOO_LARGE`), custom status errors, and unexpected exceptions (`500 INTERNAL_SERVER_ERROR`, logging internally via `console.error` without leaking stack traces in the JSON body).
2. **Frontend Error Normalization & Recovery (`frontend/js/api/taskApi.js` & `main.js`):**
   - Network failures (`fetch` rejection when Express is offline) throw `new ApiError(..., 0, 'NETWORK_ERROR')` referencing the configured server origin.
   - Non-2xx or `payload.success === false` responses throw `ApiError(message, status, code, details)`.
   - Failed loads flip `#api-status` to `Disconnected` (`.is-offline`), replace `#task-list` with `#error-state` (`role="alert"` + `#retry-load-btn`), emit a persistent error banner (`role="alert"`, not auto-dismissed), and never emit false success messages.
   - Failed modal submissions keep `#task-form-dialog` open and render both `error.message` and `error.details` inside `#form-error-summary` so user input is not lost.

---

## 6. Frontend Implementation, Components & Design Decisions

### 6.1 HTML5 & Accessibility Architecture (`frontend/index.html`)

- **77 unique element IDs** validated with zero broken `<label for>`, `aria-labelledby`, `aria-describedby`, or `aria-controls` references.
- **Keyboard & Screen Reader Support:**
  - `.skip-link` jumps straight to `#main-content` on `:focus`.
  - Live regions (`aria-live="polite"`) on `#loading-overlay`, `#api-status`, `#notification-region`, `#task-count-summary`, `#task-list`, and inline `.field-error` paragraphs; `role="alert"` on `#error-state`, `#form-error-summary`, and error notification banners.
  - Native `<dialog>` elements (`#task-form-dialog` and `#delete-confirm-dialog`) provide native modal focus trapping, `::backdrop` rendering, and `Escape` handling, augmented in `taskDialogs.js` to restore focus to `lastTriggerElement` upon close.

### 6.2 CSS3 Design System & Responsive Layout (`frontend/css/styles.css`)

- **Visual Direction:** Avoids generic purple gradients, heavy borders, and AI-themed graphics. Pairs a high-contrast dark navy navigation sidebar (`--sidebar-bg: #0b1220`, `264px` sticky full-height on desktop) with a neutral light workspace (`--bg-page: #f4f6f9`, `--bg-surface: #ffffff`, soft layered shadows `--shadow-sm` / `--shadow-md`).
- **Adaptive Split-Pane Details View:** `.content-layout` defaults to a single full-width column and upgrades automatically to a two-column split (`minmax(0, 1.55fr) minmax(300px, 0.95fr)`) via `.content-layout:has(.task-detail-section:not([hidden]))` when a user clicks **Details**.
- **Responsive Breakpoints (Verified Down to `320×568`):**
  - `> 960px` (Desktop `1440×900`, Laptop `1366×768`): Sticky `264px` sidebar, 4-column `.summary-grid`, 5-column single-row `.filter-form`, multi-column auto-fill `.task-list` (`minmax(min(100%, 310px), 1fr)`).
  - `<= 960px` (Tablet `768×1024`): `.app-shell` collapses to 1 column; `.menu-toggle-btn` appears; `.sidebar` becomes a fixed off-canvas drawer (`transform: translateX(-100%)`, `.sidebar.is-open { transform: translateX(0); }`); `.summary-grid` and `.filter-form` adapt to 2 columns; `.content-layout` stacks details below the task list.
  - `<= 600px` (Mobile `375×812`, Small Mobile `320×568`): `.topbar` stacks cleanly; `.filter-form`, `.form-row`, and `.task-meta` become 1-column; `.task-card-header` stacks vertically (`flex-direction: column; align-items: flex-start`) so `.task-badges` sit below `.task-title` rather than compressing titles on `320px` screens; modal action buttons stack full-width.

### 6.3 JavaScript Modules (`frontend/js/`)

- **`main.js`**: Central state store (`allTasks`, `visibleTasks`, `filters`, `selectedTaskId`), startup bootstrap, sidebar & mobile drawer listeners (`Escape`, outside-click close, `>960px` resize reset), 220ms search debounce, delegated `#task-list` button handling (`data-action="view|edit|delete"`), and detail panel actions.
- **`components/taskView.js`**: Clones `#task-item-template` into a `DocumentFragment` and writes all task values exclusively via `textContent` and `dataset` attributes (100% XSS-safe; zero `innerHTML`).
- **`components/taskDialogs.js`**: Controls Create/Edit and Delete modals, locks submit/confirm buttons (`isSubmitting` / `isDeleting`, `'Saving...'` / `'Deleting...'`) to prevent duplicate requests, blocks `Escape` (`cancel` event) and backdrop clicks while requests are in flight, and restores focus on close.
- **`components/notifications.js`**: Reference-counted `beginLoading()` / `endLoading()` (starting/stopping `loadingParticles` only on `0 <-> 1` transitions), `setApiStatus()`, and `showNotification()` (capped at `MAX_NOTIFICATIONS = 4`, auto-dismissing non-error banners after `4500ms` with timer cleanup on manual dismiss).
- **`components/loadingParticles.js`**: Dependency-injectable 2D `<canvas>` animation controller rendering `24`–`56` multicoloured falling particles (`#60a5fa`, `#38bdf8`, `#34d399`, `#fbbf24`, `#f472b6`, `#a78bfa`, `#f87171`) on `#000000` alongside `.loading-ring`. Features HiDPI scaling (`dpr <= 2`), top-18% fade-in and bottom-22% fade-out (`computeParticleOpacity`), single-RAF loop guard, `resize` listener cleanup on `stop()`, and `prefers-reduced-motion: reduce` compliance (`0` RAF frames scheduled; renders one static particle frame).
- **`utils/formatters.js`**: `formatStatus`, `formatPriority`, UTC-pinned `formatDate` (`timeZone: 'UTC'` avoiding local-timezone day shifts on `YYYY-MM-DD` strings), `formatTimestamp`, `computeTaskSummary`, and `extractUniqueProjects`.
- **`utils/validators.js`**: Pure validation module shared conceptually with backend rules.

---

## 7. Backend Implementation Details

- **App / Server Separation (`app.js` vs. `server.js`):**
  - `createApp()` builds and returns the configured Express 5 instance without opening a TCP socket, enabling `tests/backend/tasks.test.js` to bind `app.listen(0, '127.0.0.1')` on an OS-assigned ephemeral port.
  - `server.js` resolves `../../.env` relative to `import.meta.url` (ensuring `npm --prefix backend start` from the project root still finds the root `.env`), binds `PORT` (default `5000`), and registers `SIGINT` and `SIGTERM` listeners calling `server.close()`.
- **Express 5 Compatibility:** Uses Express `5.3.0`, mounting `app.use(notFoundHandler)` after `/api` rather than legacy Express 4 `app.all('*', ...)` wildcard syntax.
- **In-Memory Data Layer (`backend/src/data/taskStore.js`):**
  - Seeds 6 realistic tasks (`task-1`..`task-6`) across 3 project names (`Ransora DevTrace Lite`, `API Verification`, `Codveda Frontend Lab`), all 4 statuses, and all 3 priorities.
  - Uses shallow cloning (`{ ...task }`) on `resetTasks()`, `listTasks()`, `findTaskById()`, `createTask()`, `replaceTask()`, `updateTask()`, and `deleteTask()` so controller mutations cannot corrupt internal store references.
  - Uses a monotonically increasing `nextTaskNumber` (initialized to `SEED_TASKS.length + 1 = 7`) so deleting a task and creating another never produces duplicate IDs within a server session.

---

## 8. Testing & Verification Summary

### 8.1 Automated Test Suite (`npm test`)

Re-executed and verified during handover inspection (`node --test tests/backend/*.test.js tests/frontend/*.test.js`):
- **Result:** **`27` total tests across `4` suites — `27` passed, `0` failed, `0` skipped** (exit code `0`).

1. **`tests/backend/tasks.test.js` (`17` integration tests):**
   - `GET /api/health` (`200`, `status: 'ok'`).
   - `GET /api/tasks` seeded count (`6`), combined query filtering (`status` + `priority` + `search`), and invalid status filter (`400 VALIDATION_ERROR`).
   - `GET /api/tasks/:id` found (`200`) and missing (`404 TASK_NOT_FOUND`).
   - `POST /api/tasks` creation + persistence (`201`) and multi-field validation failure (`400 VALIDATION_ERROR` with `details.length >= 3`, including `2026-02-31` invalid calendar date).
   - `PUT /api/tasks/:id` full replacement preserving `id` & `createdAt` (`200`) and missing ID (`404`).
   - `PATCH /api/tasks/:id` partial update (`200`), empty `{}` rejection (`400`), and missing ID (`404`).
   - `DELETE /api/tasks/:id` removal + subsequent `GET` `404` verification (`200`) and missing ID (`404`).
   - Malformed JSON payload (`400 INVALID_JSON`) and unknown route (`404 NOT_FOUND`).
2. **`tests/frontend/loadingParticles.test.js` (`5` unit tests):**
   - Top/middle/bottom opacity fade curve, downward particle stepping & top-edge recycling, duplicate `start()` loop prevention + listener teardown on `stop()`, `prefers-reduced-motion` zero-RAF enforcement, and HiDPI `resize()` buffer recalculation.
3. **`tests/frontend/utils.test.js` (`5` unit tests):**
   - Status/priority label mapping, UTC date formatting (`2026-12-15` → `Dec 15, 2026`) + null handling, `computeTaskSummary` & `extractUniqueProjects`, and `validateTaskInput` trimming + invalid input rejection.

### 8.2 Manual & Browser Verification Completed in Level 1

- **Thunder Client Manual API Tests (Stage 4):** Verified `GET /api/health` (`200`), `GET /api/tasks` (`200`), `GET /api/tasks/task-1` (`200`), `GET /api/tasks/task-999` (`404`), `POST /api/tasks` valid (`201`) & invalid (`400`), wrong method `POST /api/tasks/task-7` (`404 NOT_FOUND`), `PATCH /api/tasks/task-7` (`200`), and `DELETE /api/tasks/task-7` (`200`).
- **Browser E2E, Recovery & Responsive QA (Stages 6–9):** Verified full UI CRUD, search/filter/reset, empty state, simulated backend outage (`Disconnected` badge + `#error-state` without stuck loading overlay) and live **Retry** recovery, keyboard `Escape` / focus restoration / `.skip-link`, and `0px` horizontal overflow across `1440×900`, `1366×768`, `768×1024`, `375×812`, and `320×568` with `0` console errors.

---

## 9. Existing Limitations, Unfinished Capabilities & Technical Debt

1. **Volatile In-Memory Storage:** All created, edited, or deleted tasks exist only in Node.js process RAM (`taskStore.js`) and reset to the 6 seeded tasks whenever the backend restarts.
2. **Denormalized Project Representation:** `project` is stored as a free-text string on each task rather than a normalized `projects` entity with its own metadata, milestones, or foreign-key integrity.
3. **Hardcoded Frontend API Origin:** `API_BASE_URL` in `frontend/js/api/taskApi.js` is hardcoded to `'http://localhost:5000/api'`, requiring a build-time environment variable (`import.meta.env.VITE_API_BASE_URL`) or dev proxy in Level 2.
4. **Dual `GET /api/tasks` Fetch When Filters Are Active:** Because Level 1 has no dedicated `/api/tasks/summary` or SQL aggregation endpoint, `loadTasksAndSummary()` fetches both the unfiltered collection (for global overview/sidebar counts) and the filtered collection when filters are applied, and there is no pagination (`limit`/`offset`).
5. **Unused `PATCH` Client Function in UI:** `PATCH /api/tasks/:id` and `taskApi.updateTask()` are implemented and tested, but the UI currently updates tasks only through the full Edit modal (`PUT /api/tasks/:id` via `replaceTask()`). Quick inline status transitions on task cards would utilize `PATCH` naturally in Level 2.
6. **No Authentication, Security Hardening, or Request Logging:** Intentionally omitted for Level 1; there are no user accounts, JWT/session middleware, `helmet` HTTP headers, rate limiters, or structured request logs.
7. **Imperative DOM State Synchronization:** Manually querying and mutating 30+ DOM nodes across `main.js`, `taskView.js`, `taskDialogs.js`, and `notifications.js` works cleanly for a single-view Level 1 page, but would scale poorly once Level 2 introduces multi-page routing, relational project views, and user state.
8. **Scaffold `.gitkeep` Artifacts:** Empty `.gitkeep` files from Stage 2 remain inside directories that now contain real source files (plus `frontend/assets/.gitkeep` which has no assets yet).

---

## 10. Level 1 → Level 2 Component Disposition (Retain, Improve, Replace)

| Area / Module | Disposition | Guidance for Level 2 |
|---|---|---|
| **JSON API Envelope & Error Codes** (`docs/api-spec.md`) | **Retain** | Keep `{ success: true, data, meta }` and `{ success: false, error: { code, message, details } }` so error handling stays uniform across endpoints. |
| **Express `createApp()` / `server.js` Split** | **Retain** | Preserves fast, isolated integration testing on ephemeral ports without port conflicts. |
| **Validation Rules & UTC Date Helpers** (`validateTask.js`, `validators.js`, `formatters.js`) | **Retain & Improve** | Carry forward the exact field constraints, `isValidIsoDate` calendar check, and UTC date formatting; extend for relational `projectId` and pagination params. |
| **CSS Design Tokens & Responsive Palette** (`frontend/css/styles.css`) | **Retain & Improve** | Reuse the `:root` color tokens (`#0b1220` dark navy sidebar, `#f4f6f9` workspace, semantic status/priority pills, `:focus-visible`, and `<=600px` stacked card headers) modularized into React component styles or CSS Modules. |
| **Canvas Particle Controller** (`loadingParticles.js`) | **Retain** | `createLoadingParticlesController(canvas)` is already framework-agnostic and dependency-injectable; wrap it directly inside a React `useEffect` ref hook with `return () => controller.stop()`. |
| **Express Middleware & Routing** (`backend/src/`) | **Improve** | Add a service + PostgreSQL repository layer, async database error mapping (e.g., PostgreSQL constraint codes), `helmet`, request logging, and `/api/projects` + `/api/tasks/summary` endpoints. |
| **Fetch API Client** (`frontend/js/api/taskApi.js`) | **Improve** | Port `ApiError` and `request()` to read `import.meta.env.VITE_API_BASE_URL`, support `AbortController` signal cancellation on rapid filter changes, and utilize `PATCH /api/tasks/:id` for quick status updates. |
| **Automated Test Suites** (`tests/`) | **Improve** | Keep `node:test` integration tests against Express (backed by a dedicated `devtrace_test` PostgreSQL database or transaction rollback) and add React component tests (Vitest + React Testing Library). |
| **In-Memory Task Store** (`backend/src/data/taskStore.js`) | **Replace** | Retire completely. Replace with PostgreSQL 17 tables, SQL migrations, parameterized queries (`pg` `Pool`), and deterministic seed scripts. |
| **Imperative Vanilla JS UI** (`index.html` `<template>`, `main.js`, `taskView.js`, `taskDialogs.js`, `notifications.js`) | **Replace** | Retire completely. Rebuild as declarative React components, custom data-fetching hooks, and controlled forms. |
| **Ad-hoc `npx serve frontend` Workflow** | **Replace** | Replace with **Vite** (`npm run dev` with `/api` proxy or `VITE_API_BASE_URL`, plus `npm run build` production bundle). |

---

## 11. Recommended Level 2 Architecture (React + Node.js + Express + PostgreSQL)

### 11.1 Recommended Level 2 Workspace Layout

```text
Ransora-DevTrace-Level2/
├── .env.example
├── .gitignore
├── package.json                       # Root workspace scripts (dev, build, test, db:migrate, db:seed)
├── README.md
├── server/                            # Node.js + Express 5 + PostgreSQL (pg)
│   ├── package.json
│   ├── db/
│   │   ├── migrations/
│   │   │   ├── 001_create_projects.sql
│   │   │   └── 002_create_tasks.sql
│   │   ├── seeds/
│   │   │   └── seed_initial_data.js
│   │   └── migrate.js
│   └── src/
│       ├── app.js
│       ├── server.js
│       ├── config/
│       │   ├── env.js                 # Validates PORT, DATABASE_URL, CORS_ORIGIN at startup
│       │   └── db.js                  # pg.Pool connection & health query (SELECT 1)
│       ├── repositories/
│       │   ├── projectRepository.js   # Parameterized SQL queries ($1, $2, ...)
│       │   └── taskRepository.js
│       ├── services/
│       │   ├── projectService.js
│       │   └── taskService.js
│       ├── controllers/
│       │   ├── healthController.js    # Reports both API uptime and PostgreSQL connectivity
│       │   ├── projectController.js
│       │   └── taskController.js
│       ├── middleware/
│       │   ├── validateProject.js
│       │   ├── validateTask.js
│       │   ├── notFoundHandler.js
│       │   └── errorHandler.js
│       └── routes/
│           ├── index.js
│           ├── projectRoutes.js
│           └── taskRoutes.js
├── client/                            # React + Vite Frontend
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── styles/
│       │   └── tokens.css             # Ported Level 1 :root design tokens & base reset
│       ├── api/
│       │   ├── apiClient.js           # Ported ApiError + fetch wrapper with AbortController
│       │   ├── projectsApi.js
│       │   └── tasksApi.js
│       ├── hooks/
│       │   ├── useTasks.js
│       │   └── useProjects.js
│       ├── components/
│       │   ├── layout/                # Sidebar, Topbar, AppShell
│       │   ├── tasks/                 # TaskSummaryGrid, TaskFilterBar, TaskCard, TaskDetailPanel, TaskFormModal
│       │   ├── projects/              # ProjectOverviewList, ProjectFormModal
│       │   └── feedback/              # LoadingOverlay (wraps loadingParticles), NotificationStack, ConfirmDialog, ErrorPanel
│       └── utils/
│           ├── formatters.js
│           └── validators.js
├── tests/
│   ├── server/                        # Express + PostgreSQL integration tests
│   └── client/                        # Vitest + React Testing Library unit/component tests
└── docs/
```

### 11.2 Recommended PostgreSQL 17 Relational Schema

Leverage the local PostgreSQL `17.12` instance already verified on `localhost:5432` (using a dedicated database such as `ransora_devtrace` and a least-privilege application role configured strictly via `.env` `DATABASE_URL` — never hardcoded):

```sql
CREATE TABLE projects (
  id SERIAL PRIMARY KEY,
  name VARCHAR(80) NOT NULL UNIQUE,
  description VARCHAR(500) NOT NULL DEFAULT '',
  status VARCHAR(20) NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'completed', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE RESTRICT,
  title VARCHAR(120) NOT NULL,
  description VARCHAR(500) NOT NULL DEFAULT '',
  status VARCHAR(20) NOT NULL DEFAULT 'todo'
    CHECK (status IN ('todo', 'in-progress', 'in-review', 'done')),
  priority VARCHAR(10) NOT NULL DEFAULT 'medium'
    CHECK (priority IN ('low', 'medium', 'high')),
  assignee VARCHAR(80) NOT NULL DEFAULT '',
  due_date DATE NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_tasks_status_priority ON tasks(status, priority);
CREATE INDEX idx_tasks_project_id ON tasks(project_id);
CREATE INDEX idx_tasks_due_date ON tasks(due_date);
```

- **Server-Side Summary Aggregation:** Replace Level 1's double `GET /api/tasks` client call with a single SQL query (`SELECT COUNT(*)::int AS total, COUNT(*) FILTER (WHERE status = 'todo')::int AS todo, ... FROM tasks`) exposed at `GET /api/tasks/summary`.
- **Health Endpoint Upgrade:** Upgrade `GET /api/health` to run a lightweight `SELECT 1` via `pg.Pool` so both API uptime and PostgreSQL reachability are reported accurately.

---

## 12. Level 2 Evolution Strategy

To evolve cleanly without carrying forward Level 1 scaffolding debt:

1. **Initialize a Fresh Workspace & Git Repository for Level 2:**
   - Do **not** mutate or overwrite the completed Level 1 repository (`Ransora-DevTrace-Lite` must remain intact as submitted Codveda Level 1 evidence).
   - Start Level 2 in a new directory/repository without copying `.gitkeep` placeholders, `frontend/index.html` `<template>` markup, or `taskStore.js`.
2. **Phase 1 — Database Foundation First:**
   - Create `ransora_devtrace` (and `ransora_devtrace_test`) in the local PostgreSQL 17.12 instance.
   - Store connection settings exclusively in `.env` (gitignored) and document placeholders in `.env.example`.
   - Implement idempotent SQL migrations (`projects`, `tasks`) and seed data before writing React components.
3. **Phase 2 — Express + PostgreSQL Repository Layer:**
   - Carry over `createApp()`, centralized error handling, and `validateTask.js` rules, swapping `taskStore.js` calls for async `taskRepository` / `projectRepository` SQL queries using parameterized placeholders (`$1, $2`).
   - Add `GET /api/tasks/summary` and `/api/projects` endpoints, and verify all routes with automated `node:test` integration tests before starting frontend work.
4. **Phase 3 — Declarative React Frontend (Vite):**
   - Port the proven CSS custom properties (`tokens.css`), responsive breakpoints (including the `<=600px` stacked `.task-card-header` rule), `formatters.js`, `validators.js`, `ApiError`, and `createLoadingParticlesController` into modular React components and hooks.
   - Replace manual DOM queries (`document.getElementById`) with React state/props, and wire inline status dropdowns/buttons on `TaskCard` to `PATCH /api/tasks/:id` so partial updates are used alongside full modal editing.
5. **Phase 4 — End-to-End & Responsive Parity Verification:**
   - Verify full PostgreSQL persistence across server restarts (confirming created/edited tasks survive `server.js` restarts, closing Level 1's primary limitation), automated backend + React tests, accessibility (`Escape`, focus management, `prefers-reduced-motion`), and responsive layouts from `1440px` down to `320px`.
