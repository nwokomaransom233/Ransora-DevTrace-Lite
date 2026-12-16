/**
 * Pure formatting and summary helpers for Ransora DevTrace Lite.
 */

export const STATUS_LABELS = {
  todo: 'To Do',
  'in-progress': 'In Progress',
  'in-review': 'In Review',
  done: 'Done'
};

export const PRIORITY_LABELS = {
  low: 'Low',
  medium: 'Medium',
  high: 'High'
};

/**
 * Format a task status key into a readable label.
 * @param {string} status
 * @returns {string}
 */
export function formatStatus(status) {
  return STATUS_LABELS[status] || String(status || 'Unknown');
}

/**
 * Format a task priority key into a readable label.
 * @param {string} priority
 * @returns {string}
 */
export function formatPriority(priority) {
  return PRIORITY_LABELS[priority] || String(priority || 'Medium');
}

/**
 * Format a YYYY-MM-DD date string safely in UTC without local timezone shifts.
 * @param {string|null|undefined} dateStr
 * @returns {string}
 */
export function formatDate(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') {
    return 'No due date';
  }

  const parsed = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return dateStr;
  }

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC'
  }).format(parsed);
}

/**
 * Format an ISO-8601 timestamp into a readable date/time string.
 * @param {string|null|undefined} isoStr
 * @returns {string}
 */
export function formatTimestamp(isoStr) {
  if (!isoStr || typeof isoStr !== 'string') {
    return '—';
  }

  const parsed = new Date(isoStr);
  if (Number.isNaN(parsed.getTime())) {
    return isoStr;
  }

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(parsed);
}

/**
 * Compute status counts directly from an array of task records.
 * @param {Array<object>} tasks
 * @returns {{ total: number, todo: number, inProgress: number, inReview: number, done: number }}
 */
export function computeTaskSummary(tasks) {
  const list = Array.isArray(tasks) ? tasks : [];

  return list.reduce(
    (summary, task) => {
      summary.total += 1;
      if (task?.status === 'todo') summary.todo += 1;
      else if (task?.status === 'in-progress') summary.inProgress += 1;
      else if (task?.status === 'in-review') summary.inReview += 1;
      else if (task?.status === 'done') summary.done += 1;
      return summary;
    },
    { total: 0, todo: 0, inProgress: 0, inReview: 0, done: 0 }
  );
}

/**
 * Extract sorted unique project names from an array of tasks.
 * @param {Array<object>} tasks
 * @returns {Array<string>}
 */
export function extractUniqueProjects(tasks) {
  if (!Array.isArray(tasks)) {
    return [];
  }

  const unique = new Set();
  for (const task of tasks) {
    if (typeof task?.project === 'string' && task.project.trim() !== '') {
      unique.add(task.project.trim());
    }
  }

  return Array.from(unique).sort((a, b) => a.localeCompare(b));
}
