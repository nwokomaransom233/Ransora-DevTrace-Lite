import { VALID_PRIORITIES, VALID_STATUSES } from '../data/taskStore.js';

const PATCHABLE_FIELDS = ['title', 'description', 'project', 'status', 'priority', 'assignee', 'dueDate'];

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function isValidIsoDate(value) {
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

function sendValidationError(res, message, details) {
  return res.status(400).json({
    success: false,
    error: {
      code: 'VALIDATION_ERROR',
      message,
      details
    }
  });
}

function validateFields(body, { requireAll }) {
  const details = [];
  const sanitized = {};

  const hasField = (field) => Object.prototype.hasOwnProperty.call(body, field);

  if (requireAll || hasField('title')) {
    if (typeof body.title !== 'string') {
      details.push('title is required and must be a string.');
    } else {
      const trimmed = body.title.trim();
      if (trimmed.length < 3 || trimmed.length > 120) {
        details.push('title must be between 3 and 120 characters.');
      } else {
        sanitized.title = trimmed;
      }
    }
  }

  if (requireAll || hasField('project')) {
    if (typeof body.project !== 'string') {
      details.push('project is required and must be a string.');
    } else {
      const trimmed = body.project.trim();
      if (trimmed.length < 2 || trimmed.length > 80) {
        details.push('project must be between 2 and 80 characters.');
      } else {
        sanitized.project = trimmed;
      }
    }
  }

  if (hasField('description')) {
    if (body.description === null || body.description === undefined) {
      sanitized.description = '';
    } else if (typeof body.description !== 'string') {
      details.push('description must be a string.');
    } else {
      const trimmed = body.description.trim();
      if (trimmed.length > 500) {
        details.push('description must be 500 characters or fewer.');
      } else {
        sanitized.description = trimmed;
      }
    }
  } else if (requireAll) {
    sanitized.description = '';
  }

  if (hasField('status')) {
    if (typeof body.status !== 'string' || !VALID_STATUSES.includes(body.status)) {
      details.push(`status must be one of: ${VALID_STATUSES.join(', ')}.`);
    } else {
      sanitized.status = body.status;
    }
  } else if (requireAll) {
    sanitized.status = 'todo';
  }

  if (hasField('priority')) {
    if (typeof body.priority !== 'string' || !VALID_PRIORITIES.includes(body.priority)) {
      details.push(`priority must be one of: ${VALID_PRIORITIES.join(', ')}.`);
    } else {
      sanitized.priority = body.priority;
    }
  } else if (requireAll) {
    sanitized.priority = 'medium';
  }

  if (hasField('assignee')) {
    if (body.assignee === null || body.assignee === undefined) {
      sanitized.assignee = '';
    } else if (typeof body.assignee !== 'string') {
      details.push('assignee must be a string.');
    } else {
      const trimmed = body.assignee.trim();
      if (trimmed.length > 80) {
        details.push('assignee must be 80 characters or fewer.');
      } else {
        sanitized.assignee = trimmed;
      }
    }
  } else if (requireAll) {
    sanitized.assignee = '';
  }

  if (hasField('dueDate')) {
    if (body.dueDate === null || body.dueDate === undefined || body.dueDate === '') {
      sanitized.dueDate = null;
    } else if (!isValidIsoDate(body.dueDate)) {
      details.push('dueDate must be a valid calendar date in YYYY-MM-DD format.');
    } else {
      sanitized.dueDate = body.dueDate;
    }
  } else if (requireAll) {
    sanitized.dueDate = null;
  }

  return { details, sanitized };
}

/**
 * Validate optional query filter parameters on GET /api/tasks.
 */
export function validateTaskQuery(req, res, next) {
  const details = [];
  const { status, priority } = req.query;

  if (status !== undefined && status !== '' && !VALID_STATUSES.includes(status)) {
    details.push(`status filter must be one of: ${VALID_STATUSES.join(', ')}.`);
  }

  if (priority !== undefined && priority !== '' && !VALID_PRIORITIES.includes(priority)) {
    details.push(`priority filter must be one of: ${VALID_PRIORITIES.join(', ')}.`);
  }

  if (details.length > 0) {
    return sendValidationError(res, 'Invalid query parameters.', details);
  }

  return next();
}

/**
 * Validate full task payload for POST /api/tasks and PUT /api/tasks/:id.
 */
export function validateFullTask(req, res, next) {
  if (!isPlainObject(req.body)) {
    return sendValidationError(res, 'Invalid request body.', ['Request body must be a JSON object.']);
  }

  const { details, sanitized } = validateFields(req.body, { requireAll: true });
  if (details.length > 0) {
    return sendValidationError(res, 'Task validation failed.', details);
  }

  req.validatedBody = sanitized;
  return next();
}

export const validateCreateTask = validateFullTask;
export const validateReplaceTask = validateFullTask;

/**
 * Validate partial task update payload for PATCH /api/tasks/:id.
 */
export function validatePatchTask(req, res, next) {
  if (!isPlainObject(req.body)) {
    return sendValidationError(res, 'Invalid request body.', ['Request body must be a JSON object.']);
  }

  const providedAllowedKeys = Object.keys(req.body).filter((key) => PATCHABLE_FIELDS.includes(key));
  if (providedAllowedKeys.length === 0) {
    return sendValidationError(res, 'Task update validation failed.', [
      `Provide at least one updatable field: ${PATCHABLE_FIELDS.join(', ')}.`
    ]);
  }

  const { details, sanitized } = validateFields(req.body, { requireAll: false });
  if (details.length > 0) {
    return sendValidationError(res, 'Task update validation failed.', details);
  }

  req.validatedBody = sanitized;
  return next();
}
