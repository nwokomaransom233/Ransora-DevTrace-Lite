/**
 * Fetch API client for the Ransora DevTrace Lite Express REST API.
 */

export const API_BASE_URL = 'http://localhost:5000/api';

export class ApiError extends Error {
  /**
   * @param {string} message
   * @param {number} [status=0]
   * @param {string} [code='API_ERROR']
   * @param {Array<string>} [details=[]]
   */
  constructor(message, status = 0, code = 'API_ERROR', details = []) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = Array.isArray(details) ? details : [];
  }
}

async function request(endpoint, options = {}) {
  const { body, headers = {}, ...restOptions } = options;

  const requestHeaders = {
    Accept: 'application/json',
    ...headers
  };

  if (body !== undefined) {
    requestHeaders['Content-Type'] = 'application/json';
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...restOptions,
      headers: requestHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined
    });
  } catch {
    const serverOrigin = API_BASE_URL.replace(/\/api$/, '');
    throw new ApiError(
      `Unable to reach the backend API. Make sure the Express server is running on ${serverOrigin}.`,
      0,
      'NETWORK_ERROR'
    );
  }

  let payload = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    try {
      payload = await response.json();
    } catch {
      payload = null;
    }
  }

  if (!response.ok || payload?.success === false) {
    const errorInfo = payload?.error || {};
    const fallbackMessage = `Request failed with HTTP ${response.status}.`;
    throw new ApiError(
      errorInfo.message || fallbackMessage,
      response.status,
      errorInfo.code || 'API_ERROR',
      errorInfo.details || []
    );
  }

  return payload;
}

/**
 * GET /api/health
 */
export function checkHealth() {
  return request('/health', { method: 'GET' });
}

/**
 * GET /api/tasks with optional query filters.
 * @param {object} [filters]
 */
export function fetchTasks(filters = {}) {
  const params = new URLSearchParams();

  for (const key of ['status', 'priority', 'project', 'search']) {
    const value = typeof filters[key] === 'string' ? filters[key].trim() : '';
    if (value) {
      params.set(key, value);
    }
  }

  const query = params.toString();
  return request(query ? `/tasks?${query}` : '/tasks', { method: 'GET' });
}

/**
 * GET /api/tasks/:id
 * @param {string} id
 */
export function fetchTaskById(id) {
  return request(`/tasks/${encodeURIComponent(id)}`, { method: 'GET' });
}

/**
 * POST /api/tasks
 * @param {object} taskData
 */
export function createTask(taskData) {
  return request('/tasks', { method: 'POST', body: taskData });
}

/**
 * PUT /api/tasks/:id
 * @param {string} id
 * @param {object} taskData
 */
export function replaceTask(id, taskData) {
  return request(`/tasks/${encodeURIComponent(id)}`, { method: 'PUT', body: taskData });
}

/**
 * PATCH /api/tasks/:id
 * @param {string} id
 * @param {object} partialData
 */
export function updateTask(id, partialData) {
  return request(`/tasks/${encodeURIComponent(id)}`, { method: 'PATCH', body: partialData });
}

/**
 * DELETE /api/tasks/:id
 * @param {string} id
 */
export function deleteTask(id) {
  return request(`/tasks/${encodeURIComponent(id)}`, { method: 'DELETE' });
}
