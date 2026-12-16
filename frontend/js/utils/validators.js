/**
 * Client-side task validation mirroring backend/src/middleware/validateTask.js.
 */

export const VALID_STATUSES = ['todo', 'in-progress', 'in-review', 'done'];
export const VALID_PRIORITIES = ['low', 'medium', 'high'];

/**
 * Check whether a string is a valid calendar date in YYYY-MM-DD format.
 * @param {string} value
 * @returns {boolean}
 */
export function isValidIsoDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(`${value}T00:00:00Z`);

  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() + 1 === month &&
    parsed.getUTCDate() === day
  );
}

/**
 * Validate and sanitize task form input before sending to the API.
 * @param {object} input
 * @returns {{ isValid: boolean, errors: Record<string, string>, sanitized: object }}
 */
export function validateTaskInput(input = {}) {
  const errors = {};

  const title = typeof input.title === 'string' ? input.title.trim() : '';
  if (title.length < 3 || title.length > 120) {
    errors.title = 'Title must be between 3 and 120 characters.';
  }

  const project = typeof input.project === 'string' ? input.project.trim() : '';
  if (project.length < 2 || project.length > 80) {
    errors.project = 'Project must be between 2 and 80 characters.';
  }

  const description = typeof input.description === 'string' ? input.description.trim() : '';
  if (description.length > 500) {
    errors.description = 'Description must be 500 characters or fewer.';
  }

  const status = typeof input.status === 'string' && input.status ? input.status : 'todo';
  if (!VALID_STATUSES.includes(status)) {
    errors.status = `Status must be one of: ${VALID_STATUSES.join(', ')}.`;
  }

  const priority = typeof input.priority === 'string' && input.priority ? input.priority : 'medium';
  if (!VALID_PRIORITIES.includes(priority)) {
    errors.priority = `Priority must be one of: ${VALID_PRIORITIES.join(', ')}.`;
  }

  const assignee = typeof input.assignee === 'string' ? input.assignee.trim() : '';
  if (assignee.length > 80) {
    errors.assignee = 'Assignee must be 80 characters or fewer.';
  }

  const rawDueDate = typeof input.dueDate === 'string' ? input.dueDate.trim() : input.dueDate;
  let dueDate = null;
  if (rawDueDate !== null && rawDueDate !== undefined && rawDueDate !== '') {
    if (!isValidIsoDate(rawDueDate)) {
      errors.dueDate = 'Due date must be a valid date in YYYY-MM-DD format.';
    } else {
      dueDate = rawDueDate;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      title,
      project,
      description,
      status,
      priority,
      assignee,
      dueDate
    }
  };
}
