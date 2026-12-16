# Project Evidence & Video Presentation Guide — Ransora DevTrace Lite

Use this guide to capture genuine personal evidence and record your Codveda Level 1 internship completion video.

---

## 1. Recommended Screenshots to Capture

Save captured screenshots inside `submission/Screenshots/`:

1. **`01-dashboard-desktop.png`** — Main application dashboard at desktop width (`1440px`) showing `API status: Connected`, overview cards (`6, 2, 1, 2`), and the 6 task cards.
2. **`02-create-task-modal.png`** — The **Create Development Task** `<dialog>` open with form fields filled (or showing client-side validation feedback).
3. **`03-edit-task-modal.png`** — Editing an existing task (`Edit Development Task`) and the resulting green success notification banner.
4. **`04-task-details-panel.png`** — Clicking **Details** on a task card so the right-hand **Task Details** inspection panel is open with all 10 task fields visible.
5. **`05-search-and-filter.png`** — Filtering tasks by keyword search, status (or sidebar category), priority, or project, showing updated count summary.
6. **`06-mobile-layout.png`** — Responsive mobile view (`375px` or `320px` in browser DevTools) showing stacked cards, readable titles, and/or the open mobile navigation drawer.
7. **`07-thunder-client-api.png`** — VS Code Thunder Client showing a live `200 OK` or `201 Created` JSON response from `http://localhost:5000/api/tasks`.
8. **`08-automated-tests.png`** *(Optional bonus)* — Terminal output of `npm test` showing `27 / 27` tests passing.

---

## 2. Short Video Presentation Outline (2–3 Minutes)

### 1. Introduction & The Project (0:00 – 0:25)
- Introduce yourself (**Nwokoma Ransom Chidubem**) and **Ransora DevTrace Lite** built for the **Codveda Technology Full-Stack Development Internship (Level 1 — Basic)** covering **Task 1 (Setup Development Environment)** and **Task 3 (Frontend with HTML, CSS and JavaScript)**.

### 2. The Problem It Addresses (0:25 – 0:45)
- Explain why developers need a clear, lightweight place to track development tasks by project, status (`To Do`, `In Progress`, `In Review`, `Done`), and priority without heavy enterprise clutter—and why Level 1 focuses on clean client-server fundamentals before adding a database in Level 2.

### 3. Technologies Used (0:45 – 1:05)
- **Frontend:** Semantic HTML5, modular CSS3 (responsive from `1440px` desktop to `320px` mobile), and Vanilla JavaScript ES Modules using the Fetch API.
- **Supporting Backend:** Node.js and Express.js REST API with an in-memory store and request validation (plus PostgreSQL 17.12 verified in the local environment audit for Level 2).

### 4. How Frontend & Backend Communicate (1:05 – 1:25)
- Show the backend running on `http://localhost:5000` and the frontend served locally, explaining how `taskApi.js` sends HTTP requests (`GET`, `POST`, `PUT`, `DELETE`) using `fetch()`, updates the live API health indicator, shows the loading overlay during requests, and safely renders JSON responses into the DOM.

### 5. Live CRUD & Filtering Demonstration (1:25 – 2:10)
- Show the initial 6 sample tasks and live overview counts.
- Click **New Task** to create a task (`POST /api/tasks`) and point out the updated counts and notification banner.
- Click **Details** (`GET /api/tasks/:id`) and **Edit** (`PUT /api/tasks/:id`) to update its status.
- Demonstrate keyword search, status/sidebar filtering, and **Reset**.
- Delete the test task via the confirmation modal (`DELETE /api/tasks/:id`) to return to the clean state.

### 6. Testing Performed (2:10 – 2:35)
- Mention automated verification (`npm test` passing `27 / 27` backend and frontend tests), manual API checks in VS Code Thunder Client, disconnect/Retry recovery testing, and responsive testing down to `320px` mobile.

### 7. What You Learned (2:35 – 2:55)
- Summarize key takeaways: verifying a clean local environment, separating backend/frontend responsibilities, handling validation and network errors gracefully, fixing real responsive edge cases (`320px` card headers), and maintaining honest engineering documentation.
