import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  computeTaskSummary,
  extractUniqueProjects,
  formatDate,
  formatPriority,
  formatStatus
} from '../../frontend/js/utils/formatters.js';
import { isValidIsoDate, validateTaskInput } from '../../frontend/js/utils/validators.js';

describe('Frontend formatters', () => {
  it('formats known status and priority labels cleanly', () => {
    assert.equal(formatStatus('todo'), 'To Do');
    assert.equal(formatStatus('in-progress'), 'In Progress');
    assert.equal(formatStatus('in-review'), 'In Review');
    assert.equal(formatStatus('done'), 'Done');
    assert.equal(formatPriority('high'), 'High');
    assert.equal(formatPriority('medium'), 'Medium');
    assert.equal(formatPriority('low'), 'Low');
  });

  it('formats YYYY-MM-DD dates in UTC and handles missing dates', () => {
    assert.equal(formatDate(null), 'No due date');
    assert.equal(formatDate(''), 'No due date');
    assert.equal(formatDate('2026-12-15'), 'Dec 15, 2026');
  });

  it('computes task summary counts strictly from actual tasks', () => {
    const sample = [
      { status: 'todo', project: 'Alpha' },
      { status: 'in-progress', project: 'Beta' },
      { status: 'in-review', project: 'Alpha' },
      { status: 'done', project: 'Gamma' },
      { status: 'done', project: 'Beta' }
    ];

    assert.deepEqual(computeTaskSummary(sample), {
      total: 5,
      todo: 1,
      inProgress: 1,
      inReview: 1,
      done: 2
    });
    assert.deepEqual(extractUniqueProjects(sample), ['Alpha', 'Beta', 'Gamma']);
  });
});

describe('Frontend validators', () => {
  it('accepts valid task input and trims text fields', () => {
    const result = validateTaskInput({
      title: '  Connect task list to Express API  ',
      project: '  Ransora DevTrace Lite  ',
      description: '  Verify GET and POST requests. ',
      status: 'in-progress',
      priority: 'high',
      assignee: '  Nwokoma Ransom Chidubem  ',
      dueDate: '2026-12-28'
    });

    assert.equal(result.isValid, true);
    assert.deepEqual(result.errors, {});
    assert.equal(result.sanitized.title, 'Connect task list to Express API');
    assert.equal(result.sanitized.project, 'Ransora DevTrace Lite');
    assert.equal(result.sanitized.dueDate, '2026-12-28');
  });

  it('rejects invalid titles, projects, statuses, and calendar dates', () => {
    assert.equal(isValidIsoDate('2026-02-31'), false);
    assert.equal(isValidIsoDate('2026-12-16'), true);

    const result = validateTaskInput({
      title: 'Hi',
      project: 'A',
      status: 'archived',
      priority: 'urgent',
      dueDate: '2026-02-31'
    });

    assert.equal(result.isValid, false);
    assert.ok(result.errors.title);
    assert.ok(result.errors.project);
    assert.ok(result.errors.status);
    assert.ok(result.errors.priority);
    assert.ok(result.errors.dueDate);
  });
});
