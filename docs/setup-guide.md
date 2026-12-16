# Setup & Testing Guide — Ransora DevTrace Lite

## 1. Verified Prerequisites

All local tools were verified in Stage 1 (see [environment-audit.md](./environment-audit.md)):
- **Node.js:** `v22.23.2` (`>= 22.0.0` required)
- **npm:** `10.9.8`
- **Git:** `2.55.0.windows.3` (default branch `main`)
- **PostgreSQL:** `17.12` (verified for environment readiness; not connected in Level 1)
- **IDE / API Client:** VS Code `1.129.0` with **Thunder Client** installed

---

## 2. Installation

From `c:\Users\USER\Downloads\Ransora-DevTrace-Lite`:

```powershell
npm run install:backend
```

### Optional Environment Configuration
Copy `.env.example` to `.env` if you need custom local settings:
- `PORT` (default: `5000`)
- `NODE_ENV` (default: `development`)
- `CORS_ORIGIN` (default: unset, allowing local development origins)

> Never commit `.env` files or credentials to Git.

---

## 3. Running the Backend

Start the Express REST API server from the project root:

```powershell
npm start
```

Or run with Node file watching during development:

```powershell
npm run dev
```

Confirm the server is listening:

```text
Ransora DevTrace Lite API running at http://localhost:5000
```

Quick health check URL: `http://localhost:5000/api/health`

---

## 4. Running the Frontend

Because `frontend/js/main.js` is loaded as an ES Module (`type="module"`), browsers block `file://` module imports via CORS. Serve `frontend/` over HTTP using either method while the backend is running:

### Option A: VS Code Live Server
1. Open [frontend/index.html](../frontend/index.html) in VS Code.
2. Click **Go Live** in the bottom status bar (or right-click → **Open with Live Server**).

### Option B: `npx serve`
In a second PowerShell terminal at the project root:

```powershell
npx serve frontend
```

Open the displayed `http://localhost:...` address in your browser.

---

## 5. Running Automated Tests

Run all automated backend and frontend tests (`27` tests total):

```powershell
npm test
```

Run suites separately:

```powershell
npm run test:backend
npm run test:frontend
```

---

## 6. Manual API Testing with Thunder Client

With `npm start` running in VS Code:
1. Open **Thunder Client** in the VS Code sidebar and click **New Request**.
2. Verify `GET http://localhost:5000/api/health` (`200 OK`).
3. Verify `GET http://localhost:5000/api/tasks` (`200 OK`, 6 sample tasks).
4. Verify `GET http://localhost:5000/api/tasks/task-1` (`200 OK`) and `GET /api/tasks/task-999` (`404 Not Found`).
5. Verify `POST http://localhost:5000/api/tasks` with JSON body (`201 Created`) and invalid payload (`400 Bad Request`).
6. Verify `PATCH http://localhost:5000/api/tasks/:id` (`200 OK`) and `DELETE http://localhost:5000/api/tasks/:id` (`200 OK`).
