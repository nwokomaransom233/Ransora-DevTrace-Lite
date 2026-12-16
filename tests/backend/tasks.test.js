import assert from 'node:assert/strict';
import { after, before, beforeEach, describe, it } from 'node:test';
import { createApp } from '../../backend/src/app.js';
import { resetTasks } from '../../backend/src/data/taskStore.js';

let server;
let baseUrl;

before(async () => {
  const app = createApp();
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', () => {
      const address = server.address();
      baseUrl = `http://127.0.0.1:${address.port}`;
      resolve();
    });
  });
});

beforeEach(() => {
  resetTasks();
});

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
});

describe('Ransora DevTrace Lite — Express REST API', () => {
  it('GET /api/health returns 200 and service status', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    const body = await res.json();

    assert.equal(res.status, 200);
    assert.equal(body.success, true);
    assert.equal(body.data.status, 'ok');
    assert.equal(body.data.service, 'Ransora DevTrace Lite API');
  });

  it('GET /api/tasks returns the 6 seeded sample tasks', async () => {
    const res = await fetch(`${baseUrl}/api/tasks`);
    const body = await res.json();

    assert.equal(res.status, 200);
    assert.equal(body.success, true);
    assert.equal(Array.isArray(body.data), true);
    assert.equal(body.data.length, 6);
    assert.equal(body.meta.count, 6);
  });

  it('GET /api/tasks supports status, priority, and search query filters', async () => {
    const res = await fetch(`${baseUrl}/api/tasks?status=done&priority=high&search=environment`);
    const body = await res.json();

    assert.equal(res.status, 200);
    assert.equal(body.data.length, 1);
    assert.equal(body.data[0].id, 'task-1');
  });

  it('GET /api/tasks returns 400 on invalid status filter', async () => {
    const res = await fetch(`${baseUrl}/api/tasks?status=archived`);
    const body = await res.json();

    assert.equal(res.status, 400);
    assert.equal(body.success, false);
    assert.equal(body.error.code, 'VALIDATION_ERROR');
  });

  it('GET /api/tasks/:id returns a single task when found', async () => {
    const res = await fetch(`${baseUrl}/api/tasks/task-3`);
    const body = await res.json();

    assert.equal(res.status, 200);
    assert.equal(body.success, true);
    assert.equal(body.data.id, 'task-3');
  });

  it('GET /api/tasks/:id returns 404 for a missing task ID', async () => {
    const res = await fetch(`${baseUrl}/api/tasks/task-999`);
    const body = await res.json();

    assert.equal(res.status, 404);
    assert.equal(body.success, false);
    assert.equal(body.error.code, 'TASK_NOT_FOUND');
  });

  it('POST /api/tasks creates a new task and persists it in memory', async () => {
    const payload = {
      title: 'Implement Fetch API client',
      description: 'Connect frontend UI to Express tasks endpoint.',
      project: 'Ransora DevTrace Lite',
      status: 'todo',
      priority: 'high',
      assignee: 'Nwokoma Ransom Chidubem',
      dueDate: '2026-12-22'
    };

    const createRes = await fetch(`${baseUrl}/api/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const createdBody = await createRes.json();

    assert.equal(createRes.status, 201);
    assert.equal(createdBody.success, true);
    assert.equal(createdBody.data.id, 'task-7');
    assert.equal(createdBody.data.title, payload.title);

    const getRes = await fetch(`${baseUrl}/api/tasks/task-7`);
    assert.equal(getRes.status, 200);
  });

  it('POST /api/tasks rejects invalid payloads with 400', async () => {
    const res = await fetch(`${baseUrl}/api/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'No',
        project: '',
        status: 'invalid-status',
        dueDate: '2026-02-31'
      })
    });
    const body = await res.json();

    assert.equal(res.status, 400);
    assert.equal(body.success, false);
    assert.equal(body.error.code, 'VALIDATION_ERROR');
    assert.equal(body.error.details.length >= 3, true);
  });

  it('PUT /api/tasks/:id replaces an existing task and preserves id and createdAt', async () => {
    const originalRes = await fetch(`${baseUrl}/api/tasks/task-4`);
    const original = (await originalRes.json()).data;

    const putRes = await fetch(`${baseUrl}/api/tasks/task-4`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'Finalized HTML5 task monitor structure',
        project: 'Codveda Frontend Lab',
        status: 'in-progress',
        priority: 'high'
      })
    });
    const putBody = await putRes.json();

    assert.equal(putRes.status, 200);
    assert.equal(putBody.data.id, original.id);
    assert.equal(putBody.data.createdAt, original.createdAt);
    assert.equal(putBody.data.title, 'Finalized HTML5 task monitor structure');
    assert.equal(putBody.data.status, 'in-progress');
    assert.equal(putBody.data.description, '');
  });

  it('PUT /api/tasks/:id returns 404 when task ID does not exist', async () => {
    const res = await fetch(`${baseUrl}/api/tasks/task-999`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'Non-existent task',
        project: 'Ransora DevTrace Lite'
      })
    });
    const body = await res.json();

    assert.equal(res.status, 404);
    assert.equal(body.error.code, 'TASK_NOT_FOUND');
  });

  it('PATCH /api/tasks/:id partially updates an existing task', async () => {
    const res = await fetch(`${baseUrl}/api/tasks/task-3`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'done', priority: 'medium' })
    });
    const body = await res.json();

    assert.equal(res.status, 200);
    assert.equal(body.success, true);
    assert.equal(body.data.status, 'done');
    assert.equal(body.data.priority, 'medium');
    assert.equal(body.data.title, 'Build Express REST API routes and task validation');
  });

  it('PATCH /api/tasks/:id rejects empty or invalid updates with 400', async () => {
    const emptyRes = await fetch(`${baseUrl}/api/tasks/task-3`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    });
    const emptyBody = await emptyRes.json();

    assert.equal(emptyRes.status, 400);
    assert.equal(emptyBody.error.code, 'VALIDATION_ERROR');
  });

  it('PATCH /api/tasks/:id returns 404 for a missing task ID', async () => {
    const res = await fetch(`${baseUrl}/api/tasks/task-999`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'done' })
    });
    const body = await res.json();

    assert.equal(res.status, 404);
    assert.equal(body.error.code, 'TASK_NOT_FOUND');
  });

  it('DELETE /api/tasks/:id removes a task and subsequent GET returns 404', async () => {
    const delRes = await fetch(`${baseUrl}/api/tasks/task-5`, {
      method: 'DELETE'
    });
    const delBody = await delRes.json();

    assert.equal(delRes.status, 200);
    assert.equal(delBody.success, true);
    assert.equal(delBody.data.id, 'task-5');
    assert.equal(delBody.data.deleted, true);

    const checkRes = await fetch(`${baseUrl}/api/tasks/task-5`);
    assert.equal(checkRes.status, 404);
  });

  it('DELETE /api/tasks/:id returns 404 for a missing task ID', async () => {
    const res = await fetch(`${baseUrl}/api/tasks/task-999`, {
      method: 'DELETE'
    });
    const body = await res.json();

    assert.equal(res.status, 404);
    assert.equal(body.error.code, 'TASK_NOT_FOUND');
  });

  it('returns 400 INVALID_JSON when request body contains malformed JSON', async () => {
    const res = await fetch(`${baseUrl}/api/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{"title": "Broken JSON"'
    });
    const body = await res.json();

    assert.equal(res.status, 400);
    assert.equal(body.success, false);
    assert.equal(body.error.code, 'INVALID_JSON');
  });

  it('returns 404 NOT_FOUND for unknown API routes', async () => {
    const res = await fetch(`${baseUrl}/api/unknown-route`);
    const body = await res.json();

    assert.equal(res.status, 404);
    assert.equal(body.success, false);
    assert.equal(body.error.code, 'NOT_FOUND');
  });
});
