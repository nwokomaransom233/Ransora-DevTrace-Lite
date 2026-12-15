# Ransora DevTrace Lite

**Developer:** Nwokoma Ransom Chidubem  
**Organisation:** Ransora Digital Studio  
**Internship:** Codveda Technology — Full-Stack Development (Level 1 — Basic)  
**Selected Tasks:** Task 1 (Setup Development Environment) & Task 3 (Frontend with HTML, CSS and JavaScript)

---

## Project Description

Ransora DevTrace Lite is a clean, lightweight development project and task-monitoring web application. Its purpose is to demonstrate how a semantic HTML5, CSS3, and Vanilla JavaScript frontend retrieves real data from a supporting Node.js and Express.js REST API via the Fetch API and renders dynamic project progress, task tracking, and activity updates.

> **Level 1 Scope Note:** Task 2 (Backend/Database) is **not** a separately selected Level 1 internship task. The Express.js backend in this repository exists strictly to serve genuine REST API data (backed by an in-memory store) to the frontend for Task 3. PostgreSQL 17.12 is installed and verified in the local environment audit, while database integration is reserved for Level 2.

---

## Project Objectives

- Verify and document a complete local development environment (`Node.js`, `npm`, `Git`, `PostgreSQL 17.12`, `VS Code`).
- Follow a clean local Git and GitHub workflow on the `main` branch without committing secrets.
- Build a responsive, accessible frontend using HTML5, CSS3, and Vanilla JavaScript (no frontend frameworks or TypeScript).
- Consume a real Express.js REST API (`GET`, `POST`, `PATCH`, `DELETE`) using the browser Fetch API with genuine loading, empty, success, and error states.
- Maintain clear, testable code and accurate engineering documentation.

---

## Core Features (Level 1 Scope)

- **Project Overview & Progress Tracking:** View development projects with automatically computed completion percentages and milestone status indicators.
- **Task Monitoring & CRUD:** View, search, filter, create, update, and delete development tasks dynamically against the Express API.
- **Automatic Activity Feed:** Record recent project and task changes in an in-memory trace log.
- **Ransora Loading Experience:** Lightweight cinematic loading state (deep black canvas, luminous rotating ring, subtle multicoloured falling particles) shown only during genuine loading with a `prefers-reduced-motion` fallback.
- **Responsive Design:** Usable layouts across Desktop (`1440px`), Tablet (`768px`), and Mobile (`375px`).

---

## Technology Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES Modules), Fetch API
- **Supporting Backend:** Node.js (`v22.23.2`), Express.js, `cors`, `dotenv`, In-Memory Data Store
- **Testing:** Node.js built-in test runner (`node --test`)
- **Tooling:** npm (`10.9.8`), Git (`2.55.0.windows.3`), VS Code (`1.129.0`)

---

## Project Structure

```text
Ransora-DevTrace-Lite/
├── backend/
│   ├── package.json
│   └── src/
│       ├── data/
│       ├── routes/
│       ├── controllers/
│       └── middleware/
├── frontend/
│   ├── css/
│   ├── js/
│   │   ├── api/
│   │   ├── components/
│   │   └── utils/
│   └── assets/
├── tests/
│   ├── backend/
│   └── frontend/
├── docs/
│   ├── environment-audit.md
│   ├── architecture.md
│   ├── api-spec.md
│   ├── setup-guide.md
│   └── qa-checklist.md
├── submission/
│   └── README.md
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## Installation Instructions

1. Ensure Node.js `>=22.0.0` and npm are installed.
2. Install backend dependencies:
   ```powershell
   npm run install:backend
   ```
3. Copy `.env.example` to `.env` if you wish to customize local defaults (`PORT`, `NODE_ENV`, `CORS_ORIGIN`).

---

## How to Run (Available After Stage 3 & Stage 4)

- **Backend API:**
  ```powershell
  npm start
  # or with file-watch reload during development:
  npm run dev
  ```
- **Frontend:** Served via the configured static server / Express static middleware once Stage 4–5 are implemented.

---

## Planned REST API Endpoints (Stage 3)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Service health & uptime status |
| `GET` | `/api/dashboard/summary` | Derived overview statistics from actual records |
| `GET` | `/api/projects` | List all projects with computed progress |
| `GET` | `/api/projects/:id` | Retrieve a single project |
| `POST` | `/api/projects` | Create a new project |
| `PATCH` | `/api/projects/:id` | Update a project |
| `DELETE` | `/api/projects/:id` | Delete a project |
| `GET` | `/api/tasks` | List tasks (supports query filters) |
| `GET` | `/api/tasks/:id` | Retrieve a single task |
| `POST` | `/api/tasks` | Create a new task |
| `PATCH` | `/api/tasks/:id` | Update a task or its status |
| `DELETE` | `/api/tasks/:id` | Delete a task |

---

## Testing Instructions (Available After Stage 3 & Stage 7)

```powershell
npm test
npm run test:backend
npm run test:frontend
```

---

## Current Project Stage

- **Stage 1 — Environment Setup:** Completed and verified (see `docs/environment-audit.md`).
- **Stage 2 — Project Initialization:** Completed and verified (directory structure, packages, initial docs, and local Git repository on `main`).
- **Stages 3–8:** Pending owner approval after Stage 2 verification.
