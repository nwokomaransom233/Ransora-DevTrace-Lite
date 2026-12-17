# Codveda Level 1 Submission Evidence — Ransora DevTrace Lite

- **Developer:** Nwokoma Ransom Chidubem
- **Organisation:** Codveda Technologies
- **Internship:** Codveda Technology — Full-Stack Development Internship (Level 1 — Basic)
- **Selected Tasks:**
  - **Task 1:** Setup Development Environment
  - **Task 3:** Frontend with HTML, CSS and JavaScript

---

## 1. Project Overview

**Ransora DevTrace Lite** is a development task-monitoring web application built to satisfy Codveda Level 1 requirements. A responsive HTML5, CSS3, and Vanilla JavaScript frontend communicates dynamically via the Fetch API with a supporting Node.js and Express.js REST API backed by an in-memory store.

---

## 2. Codveda Requirements vs. Supporting Implementation

| Category | Item | Classification | Verification Reference |
|---|---|---|---|
| **Task 1** | Node.js (`v22.23.2`), npm (`10.9.8`), Git (`2.55.0.windows.3`), VS Code (`1.129.0`) & PostgreSQL (`17.12`) installed and verified | **Original Codveda Requirement** | [environment-audit.md](../docs/environment-audit.md) |
| **Task 1** | Local Git identity & `main` branch configured; repository initialized cleanly | **Original Codveda Requirement** | `git log`, `git config --global --list` |
| **Task 3** | Semantic HTML5 interface (`index.html`), clean CSS3 design (`styles.css`), Vanilla JS DOM & Fetch API integration | **Original Codveda Requirement** | [index.html](../frontend/index.html), [styles.css](../frontend/css/styles.css), [main.js](../frontend/js/main.js) |
| **Task 3** | Responsive UI (`1440px` desktop down to `320px` small mobile) & interactive states | **Original Codveda Requirement** | [qa-checklist.md](../docs/qa-checklist.md) |
| **Supporting** | Node.js + Express.js REST API (`/api/health`, `/api/tasks`) with in-memory data store & input validation | **Supporting Implementation** *(built so Task 3 consumes real REST API data; not claimed as Task 2)* | [app.js](../backend/src/app.js), [api-spec.md](../docs/api-spec.md) |
| **Supporting** | Automated Node.js test suites (`27` tests across backend API & frontend utilities) | **Supporting Engineering Quality** | [tasks.test.js](../tests/backend/tasks.test.js), [utils.test.js](../tests/frontend/utils.test.js) |
| **Supporting** | Deep-black loading overlay with luminous ring & multicoloured falling canvas particles + `prefers-reduced-motion` fallback | **Owner Design Enhancement** | [loadingParticles.js](../frontend/js/components/loadingParticles.js) |

---

## 3. Implementation Summary

1. **Stage 1 — Environment Setup:** Audited Node.js, npm, Git, VS Code, Antigravity, and installed/verified PostgreSQL 17.12 (`psql` + running `postgresql-x64-17` service).
2. **Stage 2 — Project Initialization:** Created `backend/`, `frontend/`, `tests/`, `docs/`, and `submission/` directories, configured ES Module `package.json` scripts, installed `express`, `cors`, and `dotenv`, added `.gitignore` and `.env.example`, and initialized local Git on `main`.
3. **Stage 3 & 4 — Express Backend & Verification:** Built the Express REST API (`GET /api/health`, `GET/POST/PUT/PATCH/DELETE /api/tasks`), verified 17 automated API tests, and manually tested endpoints in VS Code Thunder Client.
4. **Stage 5 & 6 — HTML5 & CSS3:** Built semantic accessible HTML5 markup and a responsive dark-sidebar + light-workspace CSS3 stylesheet.
5. **Stage 7 & 8 — Vanilla JS Integration & Loading States:** Connected all CRUD, search/filter, summary counts, details inspection, error/empty/retry states, dialogs, and the canvas particle loading animation.
6. **Stage 9 — Complete Application Testing:** Verified 5 viewports (`1440×900` to `320×568`), disconnect/Retry recovery, keyboard accessibility, and resolved a `320×568` card header text-wrapping defect.
7. **Stage 10 — Documentation & Submission Prep:** Completed user-ready README, technical docs, and submission evidence guides.

---

## 4. Technologies Used

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES Modules), Fetch API
- **Supporting Backend:** Node.js `v22.23.2`, Express.js `5.3.0`, `cors` `2.8.6`, `dotenv` `18.0.10`, In-Memory Store
- **Testing & Tooling:** `node --test`, Thunder Client, Git `2.55.0.windows.3`, npm `10.9.8`, VS Code `1.129.0`

---

## 5. Testing & Verification Results

- **Automated Test Suite (`npm test`):** `27 / 27` passed (`17` backend API tests + `5` particle animation tests + `5` formatter/validator tests), `0` failed, `0` skipped.
- **Manual API Testing (Thunder Client):** Verified `200 OK` (`/api/health`, `/api/tasks`, `/api/tasks/:id`, `PATCH`, `DELETE`), `201 Created` (`POST`), `400 Bad Request` (validation error), and `404 Not Found` (missing ID & unknown route).
- **Browser & Responsive QA:** Verified CRUD, details panel, search/filters, empty state, offline disconnect (`Disconnected` + `#error-state`) and `Retry` recovery, `Escape`/outside-click drawer behavior, and `0px` horizontal overflow across `1440×900`, `1366×768`, `768×1024`, `375×812`, and `320×568` with `0` console errors.

---

## 6. Challenges Encountered & Resolutions

1. **PostgreSQL 17.12 `winget` Download Stall & UAC Elevation:** Non-elevated `winget` stalled mid-download; resolved safely by installing interactively in an elevated PowerShell session and verifying `psql --version`, `postgresql-x64-17` service status, and `pg_isready` without exposing credentials.
2. **Thunder Client v3 Account Prompt & HTTP Method Mismatch:** Thunder Client v3 required free account sign-in before sending requests, and testing `POST` against `/api/tasks/task-7` returned `404 NOT_FOUND`—reinforcing how REST routes depend on both URL and HTTP verb (`PATCH` succeeded with `200 OK`).
3. **Small-Mobile (`320×568`) Task Card Title Wrapping:** Stage 9 testing revealed side-by-side status/priority badges squeezed `.task-title` to `84.59px` wide at `320px`. Fixed by stacking `.task-card-header` vertically below `600px`, restoring full-width readable titles and re-verifying at `320×568` and `375×812`.
4. **ES Module Browser Loading:** Serving `frontend/index.html` over HTTP (Live Server or `npx serve frontend`) avoids browser `file://` module CORS blocks.

---

## 7. Project Limitations

- Data is stored in memory and resets to the 6 initial tasks on backend restart (PostgreSQL integration belongs to Level 2).
- No authentication, user accounts, or multi-user permissions are included in Level 1.

---

## 8. Learning Outcomes

- Configuring and auditing a full-stack Windows development environment (`Node.js`, `npm`, `Git`, `PostgreSQL`).
- Designing and testing RESTful API contracts (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) with validation and clear HTTP status codes.
- Building an accessible, framework-free Vanilla JS frontend with XSS-safe DOM updates (`textContent`), Fetch API error recovery, responsive CSS Grid/Flexbox layouts, and leak-free canvas animations.

---

## 9. Codveda Submission Readiness Checklist

- [x] Task 1 environment setup verified and documented ([environment-audit.md](../docs/environment-audit.md))
- [x] Task 3 HTML5, CSS3, and Vanilla JS application implemented and verified
- [x] Automated (`27 / 27`) and manual QA tests completed cleanly
- [x] Documentation and submission guides prepared
- [x] **Owner Action:** Capture screenshots listed in [evidence-and-video-guide.md](./evidence-and-video-guide.md) (7 screenshots verified in `submission/Screenshots/`)
- [ ] **Owner Action:** Record short internship demonstration video
- [ ] **Owner Action:** Commit final changes and push to your approved GitHub repository
- [ ] **Owner Action:** Submit GitHub link and evidence on the Codveda internship portal
