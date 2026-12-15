# Setup Guide — Ransora DevTrace Lite

## Prerequisites (Verified in Stage 1)

See [environment-audit.md](./environment-audit.md) for full verification details:
- **Node.js:** `v22.23.2` (`>=22.0.0` required)
- **npm:** `10.9.8`
- **Git:** `2.55.0.windows.3` (default branch `main`)
- **PostgreSQL:** `17.12` (verified in Stage 1 for environment readiness; not connected in Level 1)

## Project Installation

From the project root (`Ransora-DevTrace-Lite`):

```powershell
npm run install:backend
```

## Environment Variables

Copy `.env.example` to `.env` if custom values are needed:

- `PORT` (default: `5000`)
- `NODE_ENV` (default: `development`)
- `CORS_ORIGIN` (default: `http://localhost:5000`)

> Never commit `.env` files or database credentials to Git.

## Git Commands Used in Stage 2

```powershell
git init
git branch --show-current
git status
git add .
git commit -m "chore: initialize Ransora DevTrace Lite Level 1 project structure"
```

## Running & Testing (Once Stages 3–7 Are Implemented)

```powershell
# Start server
npm start

# Development watch mode
npm run dev

# Run automated tests
npm test
```
