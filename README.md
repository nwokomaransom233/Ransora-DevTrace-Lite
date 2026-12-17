# Ransora DevTrace Lite

**Developer:** Nwokoma Ransom Chidubem  
**Organisation:** Codveda Technologies  
**Internship:** Codveda Technology — Full-Stack Development Internship (Level 1 — Basic)  
**Selected Tasks:**
1. **Task 1** — Setup Development Environment
2. **Task 3** — Frontend with HTML, CSS and JavaScript

---

## Introduction & Purpose

**Ransora DevTrace Lite** is a lightweight development task-monitoring web application built with semantic HTML5, CSS3, and Vanilla JavaScript connected to a supporting Node.js and Express.js REST API.

Its purpose is to demonstrate a complete Level 1 developer workflow: auditing and configuring a local development environment, structuring a clean repository with Git, building a responsive and accessible frontend without frameworks, and communicating dynamically with a real backend REST API via the Fetch API.

> **Level 1 Scope Note:** Task 2 (Database/Backend) is **not** a separately claimed Level 1 internship task. The Express.js backend in `backend/` exists strictly to serve genuine REST API data (using an in-memory store) to the Task 3 frontend. PostgreSQL `17.12` was installed and verified during the Stage 1 environment audit, while database integration and authentication are intentionally out of scope for Level 1.

---

## Main Application Features

- **Dynamic Task Overview:** Displays live summary counts (`Total Tasks`, `To Do`, `In Progress`, `Completed`) and per-status sidebar counters computed from actual API records.
- **Task Retrieval & Details Inspection:** Loads tasks from `GET /api/tasks` and opens a dedicated inspection panel via `GET /api/tasks/:id` showing all fields (`id`, `title`, `project`, `status`, `priority`, `assignee`, `dueDate`, `description`, `createdAt`, `updatedAt`).
- **Create, Edit & Delete Workflows:** Accessible native `<dialog>` forms for creating (`POST /api/tasks`), editing (`PUT /api/tasks/:id`), and confirming deletion (`DELETE /api/tasks/:id`) with client-side and server-side validation and duplicate-submit guards.
- **Search & Multi-Filter Toolbar:** Supports debounced keyword search plus status, priority, and dynamically populated project filters, synchronized with sidebar navigation views and a one-click reset.
- **Responsive Design:** Verified across Desktop (`1440×900`), Laptop (`1366×768`), Tablet (`768×1024`), Mobile (`375×812`), and Small Mobile (`320×568`) with an off-canvas mobile navigation drawer (`Escape` and click-outside support) and zero horizontal overflow.
- **Loading, Empty & Error Recovery States:**
  - Deep-black loading overlay with a luminous rotating ring and gentle multicoloured canvas falling particles (`prefers-reduced-motion` compliant, zero artificial delays).
  - Clear empty-state messaging when filters return zero matches.
  - Live API health status indicator (`Connected` / `Disconnected`), error state panel with **Retry** recovery, and dismissible notification banners.

---

## Technologies Used

- **Frontend:** HTML5, CSS3 (Grid, Flexbox, CSS Custom Properties), Vanilla JavaScript (ES Modules), Fetch API
- **Supporting Backend:** Node.js (`v22.23.2`), Express.js (`5.3.0`), `cors` (`2.8.6`), `dotenv` (`18.0.10`), In-Memory Task Store
- **Testing:** Node.js built-in test runner (`node --test`, `node:assert/strict`) + Thunder Client (manual API verification)
- **Development Tools:** npm (`10.9.8`), Git (`2.55.0.windows.3`), Visual Studio Code (`1.129.0`)
- **Environment Verification Only:** PostgreSQL `17.12` (`psql` + `postgresql-x64-17` service verified in `docs/environment-audit.md`; not connected to the Level 1 app)

---

## Project Directory Structure

```text
Ransora-DevTrace-Lite/
├── backend/
│   ├── package.json
│   └── src/
│       ├── app.js                         # Express app setup (CORS, JSON parser, routes, error middleware)
│       ├── server.js                      # HTTP server bootstrap & graceful shutdown
│       ├── controllers/
│       │   ├── healthController.js        # GET /api/health handler
│       │   └── taskController.js          # Task CRUD HTTP handlers
│       ├── data/
│       │   └── taskStore.js               # In-memory store with 6 seeded tasks & query filtering
│       ├── middleware/
│       │   ├── errorHandler.js            # Centralized JSON error handler (400/413/500)
│       │   ├── notFoundHandler.js         # 404 JSON fallback for unknown routes
│       │   └── validateTask.js            # Query and payload validation middleware
│       └── routes/
│           ├── index.js                   # /api route mount
│           └── taskRoutes.js              # /api/tasks CRUD route definitions
├── frontend/
│   ├── index.html                         # Semantic HTML5 shell, dialogs, templates, ARIA landmarks
│   ├── css/
│   │   └── styles.css                     # Design system, responsive layout, loading overlay & reduced motion
│   └── js/
│       ├── main.js                        # App state, event handlers, and API orchestration
│       ├── api/
│       │   └── taskApi.js                 # Fetch API wrapper & ApiError normalization
│       ├── components/
│       │   ├── loadingParticles.js        # Canvas particle animation controller with clean teardown
│       │   ├── notifications.js           # Notifications, loading overlay toggle, API status indicator
│       │   ├── taskDialogs.js             # Create/Edit & Delete modal workflows and focus restoration
│       │   └── taskView.js                # XSS-safe DOM rendering (cards, summary counts, details panel)
│       └── utils/
│           ├── formatters.js              # Status/priority labels, UTC date formatting, summary helpers
│           └── validators.js              # Client-side task validation mirroring backend rules
├── tests/
│   ├── backend/
│   │   └── tasks.test.js                  # 17 REST API integration tests
│   └── frontend/
│       ├── loadingParticles.test.js       # 5 particle animation & reduced-motion unit tests
│       └── utils.test.js                  # 5 formatter & validator unit tests
├── docs/
│   ├── api-spec.md                        # REST API endpoints, schemas & error codes
│   ├── architecture.md                    # System architecture & Level 1 boundaries
│   ├── environment-audit.md               # Verified Stage 1 environment & PostgreSQL 17.12 audit
│   ├── qa-checklist.md                    # Executed verification & QA log
│   └── setup-guide.md                     # Step-by-step setup, run & testing guide
├── submission/
│   ├── README.md                          # Codveda Level 1 submission summary
│   └── evidence-and-video-guide.md        # Screenshot checklist & presentation outline
├── .env.example                           # Non-sensitive environment defaults (PORT, NODE_ENV, CORS_ORIGIN)
├── .gitignore
└── package.json                           # Root scripts (install:backend, start, dev, test)
```

---

## Prerequisites

- **Node.js** `>= 22.0.0` (verified with `v22.23.2`)
- **npm** (verified with `10.9.8`)
- **Git** (verified with `2.55.0.windows.3`)
- A local static HTTP server for the frontend (e.g., **VS Code Live Server** extension or `npx serve`)

---

## Installation Instructions

1. Clone or open the `Ransora-DevTrace-Lite` folder in your terminal or VS Code.
2. Install the backend dependencies (`express`, `cors`, `dotenv`):
   ```powershell
   npm run install:backend
   ```
3. *(Optional)* Copy `.env.example` to `.env` if you want to customize `PORT` (default `5000`), `NODE_ENV`, or `CORS_ORIGIN`.

---

## Running the Application

Because the frontend uses native ES Modules (`<script type="module">`), open `frontend/` through a local HTTP server (not directly via `file://`). You need **two terminals**:

### 1. Start the Backend REST API

From the project root (`Ransora-DevTrace-Lite`):

```powershell
npm start
```

*(For automatic restart on file changes during development, run `npm run dev`.)*

Expected output:

```text
Ransora DevTrace Lite API running at http://localhost:5000
```

### 2. Start the Frontend

Choose either option while the backend is running:

- **Option A — VS Code Live Server (Recommended):**
  1. Open [frontend/index.html](frontend/index.html) in VS Code.
  2. Click **Go Live** in the bottom-right status bar (or right-click `index.html` → **Open with Live Server**).
- **Option B — Node `serve` from a second terminal:**
  ```powershell
  npx serve frontend
  ```
  Then open the printed `http://localhost:...` URL in your browser.

---

## API Endpoints

Base URL: `http://localhost:5000/api` — see [docs/api-spec.md](docs/api-spec.md) for full request/response examples.

| Method | Endpoint | Purpose | Success Status |
|---|---|---|---|
| `GET` | `/api/health` | Service health & uptime status | `200 OK` |
| `GET` | `/api/tasks` | List tasks (`status`, `priority`, `project`, `search` filters) | `200 OK` |
| `GET` | `/api/tasks/:id` | Retrieve a single task by ID | `200 OK` |
| `POST` | `/api/tasks` | Create a new development task | `201 Created` |
| `PUT` | `/api/tasks/:id` | Replace an existing task | `200 OK` |
| `PATCH` | `/api/tasks/:id` | Partially update a task | `200 OK` |
| `DELETE` | `/api/tasks/:id` | Delete a task by ID | `200 OK` |

---

## Testing Instructions

Run the complete automated test suite (`27` tests across `4` suites) from the project root:

```powershell
npm test
```

Run backend or frontend tests individually:

```powershell
npm run test:backend
npm run test:frontend
```

Latest verified test run: **`27 / 27` passed, `0` failed, `0` skipped**. For manual API testing steps in Thunder Client and browser QA checks, see [docs/setup-guide.md](docs/setup-guide.md) and [docs/qa-checklist.md](docs/qa-checklist.md).

---

## Known Limitations (Level 1 Scope)

- **In-memory data store:** Task records are stored in Node.js memory and reset to the 6 seeded sample tasks whenever the backend restarts. PostgreSQL database integration is reserved for Level 2.
- **No user authentication:** Login, signup, JWT, and role-based access control are intentionally excluded in Level 1.
- **Separate static frontend serving:** `frontend/` is served via a local static HTTP server rather than bundled inside the Express backend.
