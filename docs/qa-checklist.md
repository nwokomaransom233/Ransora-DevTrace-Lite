# QA & Verification Checklist — Ransora DevTrace Lite

> **Policy:** Only checks actually executed and observed are marked `[x]`. Manual owner submission tasks remain `[ ] Pending` until completed by the developer.

## Stage 1 — Environment Setup
- [x] Node.js (`v22.23.2`) and npm (`10.9.8`) verified
- [x] Git (`2.55.0.windows.3`), `user.name`, `user.email`, `init.defaultBranch=main`, and `core.editor` verified
- [x] PostgreSQL `17.12` (`psql --version`), service `postgresql-x64-17` (`Running`), and `pg_isready` (`localhost:5432`) verified
- [x] VS Code (`1.129.0`) and Antigravity availability verified
- [x] Results recorded in [environment-audit.md](./environment-audit.md)

## Stage 2 — Project Initialization
- [x] Directory structure created (`backend/`, `frontend/`, `tests/`, `docs/`, `submission/`)
- [x] Root and backend `package.json` configured and `express` (`^5.3.0`), `cors` (`^2.8.6`), `dotenv` (`^18.0.10`) installed
- [x] `.gitignore` and `.env.example` created without credentials
- [x] Local Git repository initialized on `main` branch (`c726632`)

## Stage 3 & Stage 4 — Express Backend & Verification
- [x] Express server starts cleanly on `http://localhost:5000`
- [x] `GET /api/health` and full task CRUD (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) verified
- [x] Validation (`400`), missing task ID (`404`), malformed JSON (`400`), and unknown route (`404`) verified
- [x] Automated backend suite passes (`17 / 17` in `tests/backend/tasks.test.js`)
- [x] Manual API verification completed in VS Code Thunder Client (`200`, `201`, `400`, `404`)
- [x] [api-spec.md](./api-spec.md) aligned with implemented endpoints

## Stage 5 & Stage 6 — HTML5 Structure & CSS3 Responsive Design
- [x] Semantic HTML5 validated (`77` unique IDs, `0` structural/ARIA reference errors)
- [x] External CSS connected (`frontend/css/styles.css`) with zero console/network errors
- [x] Responsive layouts verified with `0px` horizontal overflow at `1440×900`, `1366×768`, `768×1024`, `375×812`, and `320×568`
- [x] Stage 9 small-mobile `.task-card-header` stacking defect fixed and re-verified at `320×568` and `375×812`

## Stage 7 & Stage 8 — Vanilla JS, API Integration & Loading States
- [x] Live Fetch API retrieval, overview counts, details panel, Create, Edit, Delete, search, filter, and Reset verified in browser
- [x] Loading overlay particle controller (`loadingParticles.js`) unit-tested (`5 / 5` tests: opacity curve, single-loop/cleanup, `prefers-reduced-motion`, `resize()`)
- [x] Formatter and validator helpers unit-tested (`5 / 5` tests in `tests/frontend/utils.test.js`)
- [x] Backend disconnect (`Disconnected`, `#error-state` visible, `#loading-overlay` hidden) and `Retry` recovery verified in browser
- [x] Keyboard skip link, `Escape` dismissal for dialogs and mobile drawer, and outside-click drawer close verified with `0` console errors

## Stage 9 & Stage 10 — Final Verification & Owner Submission Actions
- [x] Final `npm test` executed after all edits: `27 / 27` passed, `0` failed, `0` skipped
- [x] Live demo server data verified clean with original 6 sample tasks (`task-1`..`task-6`)
- [x] Documentation (`README.md`, `docs/`, `submission/`) updated accurately
- [x] Capture submission screenshots personally (`submission/Screenshots/`: `01`–`07` verified present)
- [ ] Record short internship demonstration video (`submission/evidence-and-video-guide.md`)
- [ ] Commit final changes, add approved GitHub remote, and push `main`
- [ ] Submit repository/evidence through Codveda internship portal
