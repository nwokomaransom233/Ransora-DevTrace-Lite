# Architecture — Ransora DevTrace Lite (Level 1)

## Architectural Overview

Ransora DevTrace Lite follows a clean, decoupled client-server architecture designed specifically for **Codveda Level 1 (Basic)** scope.

```text
+-----------------------------------+       Fetch API (JSON/HTTP)       +-----------------------------------+
|            Frontend               |  <----------------------------->  |        Supporting Backend         |
|  HTML5 / CSS3 / Vanilla JS (ESM)  |                                   |      Node.js + Express.js         |
|  - Semantic views & modals        |                                   |  - routes/ -> controllers/        |
|  - api/ client (Fetch wrapper)    |                                   |  - middleware/ (validation, err)  |
|  - components/ & utils/           |                                   |  - data/ (in-memory store)        |
+-----------------------------------+                                   +-----------------------------------+
```

## Directory Responsibilities

- **`backend/src/data/`**: In-memory seed records, store accessors, progress calculation helpers, and activity trace logging. Keeps persistence isolated so Level 2 PostgreSQL integration can replace this layer cleanly without rewriting controllers or frontend code.
- **`backend/src/routes/`**: Express route definitions mapping REST endpoints to controllers.
- **`backend/src/controllers/`**: Request parsing, service/data invocation, and consistent JSON HTTP responses.
- **`backend/src/middleware/`**: Input validation, 404 fallback, and centralized JSON error handling.
- **`frontend/`**: Pure HTML5, CSS3, and Vanilla JavaScript organized into `css/`, `js/api/`, `js/components/`, `js/utils/`, and `assets/`.
- **`tests/`**: Automated Node.js tests (`node --test`) separated into `tests/backend/` and `tests/frontend/`.
- **`docs/` & `submission/`**: Environment audit, architecture, API specification, setup guide, QA verification log, and Codveda submission evidence.

## Explicit Level 1 Scope Boundaries

- **Included:** HTML5, CSS3, Vanilla JS, Fetch API, Node.js, Express.js, in-memory store, automated tests, responsive UI (`1440px`, `768px`, `375px`), and lightweight loading/error/empty states.
- **Excluded (Out of Scope for Level 1):** User authentication/JWT, user roles, PostgreSQL database connection, ORMs (Prisma/Sequelize), frontend frameworks (React/Vue/Angular), TypeScript, WebSockets, GraphQL, and AI features.
