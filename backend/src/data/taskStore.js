/**
 * In-memory task store for Ransora DevTrace Lite (Level 1).
 * Provides isolated CRUD operations and deterministic test reset support.
 */

export const VALID_STATUSES = ['todo', 'in-progress', 'in-review', 'done'];
export const VALID_PRIORITIES = ['low', 'medium', 'high'];

const SEED_TASKS = [
  {
    id: 'task-1',
    title: 'Verify local Node.js, Git, and PostgreSQL 17 environment',
    description: 'Audit development tools, configure Git identity, and record results in environment-audit.md.',
    project: 'Ransora DevTrace Lite',
    status: 'done',
    priority: 'high',
    assignee: 'Nwokoma Ransom Chidubem',
    dueDate: '2026-12-15',
    createdAt: '2026-12-15T10:00:00.000Z',
    updatedAt: '2026-12-15T18:55:00.000Z'
  },
  {
    id: 'task-2',
    title: 'Scaffold Level 1 project folders and package scripts',
    description: 'Initialize backend, frontend, tests, and docs directories with ES module configuration.',
    project: 'Ransora DevTrace Lite',
    status: 'done',
    priority: 'high',
    assignee: 'Nwokoma Ransom Chidubem',
    dueDate: '2026-12-15',
    createdAt: '2026-12-15T19:00:00.000Z',
    updatedAt: '2026-12-15T20:05:00.000Z'
  },
  {
    id: 'task-3',
    title: 'Build Express REST API routes and task validation',
    description: 'Implement GET, POST, PUT, PATCH, and DELETE endpoints with centralized JSON error handling.',
    project: 'API Verification',
    status: 'in-progress',
    priority: 'high',
    assignee: 'Nwokoma Ransom Chidubem',
    dueDate: '2026-12-16',
    createdAt: '2026-12-15T20:15:00.000Z',
    updatedAt: '2026-12-15T20:15:00.000Z'
  },
  {
    id: 'task-4',
    title: 'Create semantic HTML5 task monitoring layout',
    description: 'Structure header, navigation bar, task summary overview, and task form markup.',
    project: 'Codveda Frontend Lab',
    status: 'todo',
    priority: 'medium',
    assignee: 'Nwokoma Ransom Chidubem',
    dueDate: '2026-12-17',
    createdAt: '2026-12-15T20:20:00.000Z',
    updatedAt: '2026-12-15T20:20:00.000Z'
  },
  {
    id: 'task-5',
    title: 'Style responsive CSS3 interface for desktop and mobile',
    description: 'Apply clean typography, dark navigation styling, and responsive breakpoints at 1440px, 768px, and 375px.',
    project: 'Codveda Frontend Lab',
    status: 'todo',
    priority: 'medium',
    assignee: 'Nwokoma Ransom Chidubem',
    dueDate: '2026-12-18',
    createdAt: '2026-12-15T20:25:00.000Z',
    updatedAt: '2026-12-15T20:25:00.000Z'
  },
  {
    id: 'task-6',
    title: 'Document REST API contract and Postman verification steps',
    description: 'Keep api-spec.md synchronized with implemented endpoints, status codes, and payload schemas.',
    project: 'API Verification',
    status: 'in-review',
    priority: 'low',
    assignee: 'Nwokoma Ransom Chidubem',
    dueDate: '2026-12-16',
    createdAt: '2026-12-15T20:30:00.000Z',
    updatedAt: '2026-12-15T20:30:00.000Z'
  }
];

let tasks = [];
let nextTaskNumber = 1;

/**
 * Reset the in-memory store to the initial seeded tasks.
 */
export function resetTasks() {
  tasks = SEED_TASKS.map((task) => ({ ...task }));
  nextTaskNumber = SEED_TASKS.length + 1;
}

resetTasks();

/**
 * List tasks with optional filtering by status, priority, project, or search text.
 * @param {object} [filters]
 * @returns {Array<object>}
 */
export function listTasks({ status, priority, project, search } = {}) {
  const normalizedSearch = typeof search === 'string' ? search.trim().toLowerCase() : '';
  const normalizedProject = typeof project === 'string' ? project.trim().toLowerCase() : '';

  return tasks
    .filter((task) => {
      if (status && task.status !== status) {
        return false;
      }
      if (priority && task.priority !== priority) {
        return false;
      }
      if (normalizedProject && task.project.toLowerCase() !== normalizedProject) {
        return false;
      }
      if (normalizedSearch) {
        const haystack = `${task.title} ${task.description} ${task.project} ${task.assignee}`.toLowerCase();
        if (!haystack.includes(normalizedSearch)) {
          return false;
        }
      }
      return true;
    })
    .map((task) => ({ ...task }));
}

/**
 * Find a single task by its ID.
 * @param {string} id
 * @returns {object|null}
 */
export function findTaskById(id) {
  const found = tasks.find((task) => task.id === id);
  return found ? { ...found } : null;
}

/**
 * Create a new task and append it to the store.
 * @param {object} data
 * @returns {object}
 */
export function createTask(data) {
  const now = new Date().toISOString();
  const newTask = {
    id: `task-${nextTaskNumber++}`,
    title: data.title,
    description: data.description ?? '',
    project: data.project,
    status: data.status ?? 'todo',
    priority: data.priority ?? 'medium',
    assignee: data.assignee ?? '',
    dueDate: data.dueDate ?? null,
    createdAt: now,
    updatedAt: now
  };

  tasks.push(newTask);
  return { ...newTask };
}

/**
 * Fully replace an existing task (PUT), preserving id and createdAt.
 * @param {string} id
 * @param {object} data
 * @returns {object|null}
 */
export function replaceTask(id, data) {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) {
    return null;
  }

  const existing = tasks[index];
  const replaced = {
    id: existing.id,
    title: data.title,
    description: data.description ?? '',
    project: data.project,
    status: data.status ?? 'todo',
    priority: data.priority ?? 'medium',
    assignee: data.assignee ?? '',
    dueDate: data.dueDate ?? null,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString()
  };

  tasks[index] = replaced;
  return { ...replaced };
}

/**
 * Partially update an existing task (PATCH).
 * @param {string} id
 * @param {object} updates
 * @returns {object|null}
 */
export function updateTask(id, updates) {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) {
    return null;
  }

  const existing = tasks[index];
  const updated = {
    ...existing,
    ...updates,
    id: existing.id,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString()
  };

  tasks[index] = updated;
  return { ...updated };
}

/**
 * Delete a task by ID.
 * @param {string} id
 * @returns {object|null}
 */
export function deleteTask(id) {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) {
    return null;
  }

  const [removed] = tasks.splice(index, 1);
  return { ...removed };
}
