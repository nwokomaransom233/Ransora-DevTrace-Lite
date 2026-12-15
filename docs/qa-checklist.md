# QA & Verification Checklist — Ransora DevTrace Lite

> **Policy:** Only checks that have actually been executed and verified are marked `[x]`.

## Stage 1 — Environment Setup
- [x] Node.js (`v22.23.2`) and npm (`10.9.8`) verified
- [x] Git (`2.55.0.windows.3`), `user.name`, `user.email`, `init.defaultBranch=main`, and `core.editor` verified
- [x] PostgreSQL `17.12` (`psql --version`), service `postgresql-x64-17` (`Running`), and `pg_isready` (`localhost:5432`) verified
- [x] VS Code (`1.129.0`) and Antigravity availability verified
- [x] Results recorded in `docs/environment-audit.md`

## Stage 2 — Project Initialization
- [x] Approved directory structure created (`backend/`, `frontend/`, `tests/`, `docs/`, `submission/`)
- [x] Root and backend `package.json` configured and `express` (`^5.3.0`), `cors` (`^2.8.6`), `dotenv` (`^18.0.10`) installed
- [x] `.gitignore` and `.env.example` created without credentials
- [x] Local Git repository initialized on `main` branch and verified

## Stage 3 — Express Backend (Pending)
- [ ] Express server starts cleanly
- [ ] `GET /api/health` and `GET /api/dashboard/summary` return accurate JSON
- [ ] Full CRUD verified for projects and tasks (`200`, `201`, `400`, `404`)
- [ ] Automated backend tests pass

## Stage 4–6 — Frontend, API Integration & Responsiveness (Pending)
- [ ] Semantic HTML5, CSS3, and Vanilla JS Fetch integration working against live API
- [ ] Loading screen (black background, rotating ring, multicoloured falling particles, reduced-motion fallback), empty, success, and error states verified
- [ ] Responsive layout verified at `1440px` (Desktop), `768px` (Tablet), and `375px` (Mobile)

## Stage 7–8 — Testing, Documentation & Submission (Pending)
- [ ] All automated tests executed and passing after final edits
- [ ] Documentation updated with verified results
- [ ] GitHub repository remote added and pushed upon owner approval
