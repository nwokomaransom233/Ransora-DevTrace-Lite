import {
  createTask,
  deleteTask,
  findTaskById,
  listTasks,
  replaceTask,
  updateTask
} from '../data/taskStore.js';

function sendTaskNotFound(res, id) {
  return res.status(404).json({
    success: false,
    error: {
      code: 'TASK_NOT_FOUND',
      message: `Task with ID '${id}' was not found.`
    }
  });
}

/**
 * GET /api/tasks
 */
export function getTasks(req, res) {
  const tasks = listTasks({
    status: req.query.status || undefined,
    priority: req.query.priority || undefined,
    project: req.query.project || undefined,
    search: req.query.search || undefined
  });

  return res.status(200).json({
    success: true,
    data: tasks,
    meta: {
      count: tasks.length
    }
  });
}

/**
 * GET /api/tasks/:id
 */
export function getTaskById(req, res) {
  const task = findTaskById(req.params.id);
  if (!task) {
    return sendTaskNotFound(res, req.params.id);
  }

  return res.status(200).json({
    success: true,
    data: task
  });
}

/**
 * POST /api/tasks
 */
export function createTaskHandler(req, res) {
  const created = createTask(req.validatedBody);
  return res.status(201).json({
    success: true,
    data: created
  });
}

/**
 * PUT /api/tasks/:id
 */
export function replaceTaskHandler(req, res) {
  const updated = replaceTask(req.params.id, req.validatedBody);
  if (!updated) {
    return sendTaskNotFound(res, req.params.id);
  }

  return res.status(200).json({
    success: true,
    data: updated
  });
}

/**
 * PATCH /api/tasks/:id
 */
export function updateTaskHandler(req, res) {
  const updated = updateTask(req.params.id, req.validatedBody);
  if (!updated) {
    return sendTaskNotFound(res, req.params.id);
  }

  return res.status(200).json({
    success: true,
    data: updated
  });
}

/**
 * DELETE /api/tasks/:id
 */
export function deleteTaskHandler(req, res) {
  const deleted = deleteTask(req.params.id);
  if (!deleted) {
    return sendTaskNotFound(res, req.params.id);
  }

  return res.status(200).json({
    success: true,
    data: {
      id: deleted.id,
      deleted: true
    },
    message: 'Task deleted successfully.'
  });
}
