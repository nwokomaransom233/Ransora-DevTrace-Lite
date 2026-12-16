import {
  computeTaskSummary,
  extractUniqueProjects,
  formatDate,
  formatPriority,
  formatStatus,
  formatTimestamp
} from '../utils/formatters.js';

const statTotal = document.getElementById('stat-total');
const statTodo = document.getElementById('stat-todo');
const statInProgress = document.getElementById('stat-in-progress');
const statDone = document.getElementById('stat-done');

const projectSelect = document.getElementById('filter-project');
const taskCountSummary = document.getElementById('task-count-summary');
const taskList = document.getElementById('task-list');
const taskTemplate = document.getElementById('task-item-template');
const emptyState = document.getElementById('empty-state');
const emptyStateMessage = document.getElementById('empty-state-message');
const errorState = document.getElementById('error-state');
const errorStateMessage = document.getElementById('error-state-message');

const detailSection = document.getElementById('task-detail-section');
const detailId = document.getElementById('detail-id');
const detailTitle = document.getElementById('detail-title');
const detailProject = document.getElementById('detail-project');
const detailStatus = document.getElementById('detail-status');
const detailPriority = document.getElementById('detail-priority');
const detailAssignee = document.getElementById('detail-assignee');
const detailDueDate = document.getElementById('detail-due-date');
const detailDescription = document.getElementById('detail-description');
const detailCreatedAt = document.getElementById('detail-created-at');
const detailUpdatedAt = document.getElementById('detail-updated-at');

function setSidebarCount(key, count) {
  const el = document.querySelector(`[data-count-for="${key}"]`);
  if (el) {
    el.textContent = String(count);
  }
}

/**
 * Populate overview cards and sidebar navigation counts from actual API tasks.
 * @param {Array<object>} allTasks
 */
export function renderSummaryCounts(allTasks) {
  const summary = computeTaskSummary(allTasks);

  if (statTotal) statTotal.textContent = String(summary.total);
  if (statTodo) statTodo.textContent = String(summary.todo);
  if (statInProgress) statInProgress.textContent = String(summary.inProgress);
  if (statDone) statDone.textContent = String(summary.done);

  setSidebarCount('all', summary.total);
  setSidebarCount('todo', summary.todo);
  setSidebarCount('in-progress', summary.inProgress);
  setSidebarCount('in-review', summary.inReview);
  setSidebarCount('done', summary.done);
}

/**
 * Populate the project filter dropdown dynamically from available tasks.
 * @param {Array<object>} allTasks
 * @param {string} selectedProject
 */
export function renderProjectOptions(allTasks, selectedProject = '') {
  if (!projectSelect) {
    return;
  }

  const projects = extractUniqueProjects(allTasks);
  const fragment = document.createDocumentFragment();

  const defaultOption = document.createElement('option');
  defaultOption.value = '';
  defaultOption.textContent = 'All projects';
  fragment.appendChild(defaultOption);

  for (const projectName of projects) {
    const option = document.createElement('option');
    option.value = projectName;
    option.textContent = projectName;
    fragment.appendChild(option);
  }

  projectSelect.replaceChildren(fragment);
  projectSelect.value = projects.includes(selectedProject) ? selectedProject : '';
}

/**
 * Render the dynamic list of development tasks or the empty state.
 * @param {Array<object>} tasks
 * @param {{ selectedTaskId?: string|null, hasActiveFilters?: boolean }} [options]
 */
export function renderTaskList(tasks, { selectedTaskId = null, hasActiveFilters = false } = {}) {
  if (!taskList || !taskTemplate) {
    return;
  }

  if (errorState) {
    errorState.hidden = true;
  }

  const count = tasks.length;
  if (taskCountSummary) {
    taskCountSummary.textContent = `Showing ${count} ${count === 1 ? 'task' : 'tasks'}`;
  }

  if (count === 0) {
    taskList.replaceChildren();
    if (emptyState) {
      emptyState.hidden = false;
    }
    if (emptyStateMessage) {
      emptyStateMessage.textContent = hasActiveFilters
        ? 'No development tasks match the current search or filter criteria.'
        : 'No development tasks found. Create a task to get started.';
    }
    return;
  }

  if (emptyState) {
    emptyState.hidden = true;
  }

  const fragment = document.createDocumentFragment();

  for (const task of tasks) {
    const clone = taskTemplate.content.cloneNode(true);
    const card = clone.querySelector('.task-card');
    if (!card) continue;

    card.dataset.taskId = task.id;
    card.classList.toggle('is-selected', task.id === selectedTaskId);

    const projectEl = card.querySelector('[data-field="project"]');
    const titleEl = card.querySelector('[data-field="title"]');
    const statusEl = card.querySelector('[data-field="status"]');
    const priorityEl = card.querySelector('[data-field="priority"]');
    const descriptionEl = card.querySelector('[data-field="description"]');
    const assigneeEl = card.querySelector('[data-field="assignee"]');
    const dueDateEl = card.querySelector('[data-field="dueDate"]');

    if (projectEl) projectEl.textContent = task.project || 'Unassigned project';
    if (titleEl) titleEl.textContent = task.title || 'Untitled task';

    if (statusEl) {
      statusEl.textContent = formatStatus(task.status);
      statusEl.dataset.status = task.status || 'todo';
    }

    if (priorityEl) {
      priorityEl.textContent = `${formatPriority(task.priority)} Priority`;
      priorityEl.dataset.priority = task.priority || 'medium';
    }

    if (descriptionEl) {
      descriptionEl.textContent = task.description || 'No description provided.';
    }

    if (assigneeEl) {
      assigneeEl.textContent = task.assignee || 'Unassigned';
    }

    if (dueDateEl) {
      dueDateEl.textContent = formatDate(task.dueDate);
    }

    fragment.appendChild(clone);
  }

  taskList.replaceChildren(fragment);
}

/**
 * Show the failed request state panel when loading tasks fails.
 * @param {string} message
 */
export function renderErrorState(message) {
  if (taskList) {
    taskList.replaceChildren();
  }
  if (emptyState) {
    emptyState.hidden = true;
  }
  if (taskCountSummary) {
    taskCountSummary.textContent = 'Unable to load tasks';
  }
  if (errorStateMessage) {
    errorStateMessage.textContent = message;
  }
  if (errorState) {
    errorState.hidden = false;
  }
}

/**
 * Populate and reveal the task details inspection panel.
 * @param {object} task
 */
export function renderTaskDetails(task) {
  if (!detailSection || !task) {
    return;
  }

  if (detailId) detailId.textContent = task.id || '—';
  if (detailTitle) detailTitle.textContent = task.title || '—';
  if (detailProject) detailProject.textContent = task.project || '—';
  if (detailStatus) detailStatus.textContent = formatStatus(task.status);
  if (detailPriority) detailPriority.textContent = formatPriority(task.priority);
  if (detailAssignee) detailAssignee.textContent = task.assignee || 'Unassigned';
  if (detailDueDate) detailDueDate.textContent = formatDate(task.dueDate);
  if (detailDescription) detailDescription.textContent = task.description || 'No description provided.';
  if (detailCreatedAt) detailCreatedAt.textContent = formatTimestamp(task.createdAt);
  if (detailUpdatedAt) detailUpdatedAt.textContent = formatTimestamp(task.updatedAt);

  detailSection.hidden = false;
}

/**
 * Hide the task details inspection panel.
 */
export function hideTaskDetails() {
  if (detailSection) {
    detailSection.hidden = true;
  }
}
