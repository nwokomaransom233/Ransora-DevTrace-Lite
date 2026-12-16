import {
  checkHealth,
  createTask,
  deleteTask,
  fetchTaskById,
  fetchTasks,
  replaceTask
} from './api/taskApi.js';
import {
  beginLoading,
  endLoading,
  setApiStatus,
  showNotification
} from './components/notifications.js';
import { initTaskDialogs } from './components/taskDialogs.js';
import {
  hideTaskDetails,
  renderErrorState,
  renderProjectOptions,
  renderSummaryCounts,
  renderTaskDetails,
  renderTaskList
} from './components/taskView.js';

const VIEW_TITLES = {
  '': 'All Development Tasks',
  todo: 'To Do Tasks',
  'in-progress': 'In Progress Tasks',
  'in-review': 'In Review Tasks',
  done: 'Completed Tasks'
};

const state = {
  allTasks: [],
  visibleTasks: [],
  filters: {
    search: '',
    status: '',
    priority: '',
    project: ''
  },
  selectedTaskId: null
};

const sidebar = document.getElementById('app-sidebar');
const menuToggleBtn = document.getElementById('menu-toggle-btn');
const navButtons = Array.from(document.querySelectorAll('.nav-link[data-status-filter]'));
const viewHeading = document.getElementById('view-heading');

const refreshBtn = document.getElementById('refresh-tasks-btn');
const retryBtn = document.getElementById('retry-load-btn');
const sidebarNewTaskBtn = document.getElementById('sidebar-new-task-btn');
const topbarNewTaskBtn = document.getElementById('open-create-task-btn');
const emptyNewTaskBtn = document.getElementById('empty-create-task-btn');

const filterForm = document.getElementById('task-filter-form');
const searchInput = document.getElementById('search-input');
const statusSelect = document.getElementById('filter-status');
const prioritySelect = document.getElementById('filter-priority');
const projectSelect = document.getElementById('filter-project');

const taskList = document.getElementById('task-list');
const detailCloseBtn = document.getElementById('detail-close-btn');
const detailEditBtn = document.getElementById('detail-edit-btn');
const detailDeleteBtn = document.getElementById('detail-delete-btn');

let searchDebounceTimer = null;

function hasActiveFilters() {
  return Boolean(
    state.filters.search.trim() ||
      state.filters.status ||
      state.filters.priority ||
      state.filters.project
  );
}

function setSidebarOpen(isOpen) {
  if (!sidebar || !menuToggleBtn) {
    return;
  }

  sidebar.classList.toggle('is-open', isOpen);
  menuToggleBtn.setAttribute('aria-expanded', String(isOpen));
}

function syncNavigationUI() {
  const activeStatus = state.filters.status || '';

  for (const btn of navButtons) {
    const filterValue = btn.dataset.statusFilter === 'all' ? '' : btn.dataset.statusFilter;
    const isActive = filterValue === activeStatus;
    btn.classList.toggle('is-active', isActive);
    if (isActive) {
      btn.setAttribute('aria-current', 'page');
    } else {
      btn.removeAttribute('aria-current');
    }
  }

  if (viewHeading) {
    viewHeading.textContent = VIEW_TITLES[activeStatus] || 'All Development Tasks';
  }
}

async function syncSelectedTaskDetail() {
  if (!state.selectedTaskId) {
    return;
  }

  try {
    const response = await fetchTaskById(state.selectedTaskId);
    renderTaskDetails(response.data);
  } catch {
    state.selectedTaskId = null;
    hideTaskDetails();
  }
}

async function loadTasksAndSummary({ showOverlay = true } = {}) {
  if (showOverlay) {
    beginLoading('Loading development tasks...');
  }

  if (refreshBtn) {
    refreshBtn.disabled = true;
    refreshBtn.setAttribute('aria-busy', 'true');
    refreshBtn.textContent = 'Refreshing...';
  }
  if (retryBtn) {
    retryBtn.disabled = true;
  }

  try {
    await checkHealth();
    setApiStatus(true, 'Connected');

    const filtersActive = hasActiveFilters();
    const allTasksPromise = fetchTasks();
    const visibleTasksPromise = filtersActive ? fetchTasks(state.filters) : allTasksPromise;

    const [allResponse, visibleResponse] = await Promise.all([allTasksPromise, visibleTasksPromise]);

    state.allTasks = Array.isArray(allResponse?.data) ? allResponse.data : [];
    state.visibleTasks = Array.isArray(visibleResponse?.data) ? visibleResponse.data : [];

    renderSummaryCounts(state.allTasks);
    renderProjectOptions(state.allTasks, state.filters.project);
    if (projectSelect && state.filters.project && projectSelect.value !== state.filters.project) {
      state.filters.project = '';
    }

    syncNavigationUI();
    renderTaskList(state.visibleTasks, {
      selectedTaskId: state.selectedTaskId,
      hasActiveFilters: filtersActive
    });

    await syncSelectedTaskDetail();
  } catch (error) {
    setApiStatus(false, 'Disconnected');
    renderErrorState(error?.message || 'Unable to connect to the Express backend.');
    showNotification(error?.message || 'Failed to load tasks from the API.', 'error');
  } finally {
    if (refreshBtn) {
      refreshBtn.disabled = false;
      refreshBtn.removeAttribute('aria-busy');
      refreshBtn.textContent = 'Refresh';
    }
    if (retryBtn) {
      retryBtn.disabled = false;
    }
    if (showOverlay) {
      endLoading();
    }
  }
}

async function applyFilters() {
  beginLoading('Filtering tasks...');
  try {
    const response = await fetchTasks(state.filters);
    state.visibleTasks = Array.isArray(response?.data) ? response.data : [];
    syncNavigationUI();
    renderTaskList(state.visibleTasks, {
      selectedTaskId: state.selectedTaskId,
      hasActiveFilters: hasActiveFilters()
    });
  } catch (error) {
    setApiStatus(false, 'Disconnected');
    renderErrorState(error?.message || 'Unable to filter tasks.');
    showNotification(error?.message || 'Failed to filter tasks.', 'error');
  } finally {
    endLoading();
  }
}

async function inspectTaskById(taskId) {
  if (!taskId) {
    return;
  }

  beginLoading('Loading task details...');
  try {
    const response = await fetchTaskById(taskId);
    state.selectedTaskId = response.data.id;
    renderTaskDetails(response.data);
    renderTaskList(state.visibleTasks, {
      selectedTaskId: state.selectedTaskId,
      hasActiveFilters: hasActiveFilters()
    });
  } catch (error) {
    showNotification(error?.message || 'Unable to load task details.', 'error');
  } finally {
    endLoading();
  }
}

const dialogs = initTaskDialogs({
  async onSubmitTask({ id, payload }) {
    if (id) {
      const updated = await replaceTask(id, payload);
      state.selectedTaskId = updated.data.id;
      await loadTasksAndSummary({ showOverlay: false });
      showNotification(`Updated task "${updated.data.title}".`, 'success');
    } else {
      const created = await createTask(payload);
      state.selectedTaskId = created.data.id;
      await loadTasksAndSummary({ showOverlay: false });
      showNotification(`Created task "${created.data.title}".`, 'success');
    }
  },
  async onConfirmDelete(task) {
    try {
      await deleteTask(task.id);
      if (state.selectedTaskId === task.id) {
        state.selectedTaskId = null;
        hideTaskDetails();
      }
      await loadTasksAndSummary({ showOverlay: false });
      showNotification(`Deleted task "${task.title}".`, 'success');
    } catch (error) {
      showNotification(error?.message || 'Failed to delete task.', 'error');
      throw error;
    }
  }
});

// Navigation & Drawer Controls
menuToggleBtn?.addEventListener('click', () => {
  const isCurrentlyOpen = sidebar?.classList.contains('is-open');
  setSidebarOpen(!isCurrentlyOpen);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && sidebar?.classList.contains('is-open')) {
    setSidebarOpen(false);
    menuToggleBtn?.focus();
  }
});

document.addEventListener('click', (event) => {
  if (!sidebar?.classList.contains('is-open')) {
    return;
  }
  const clickedInsideSidebar = sidebar.contains(event.target);
  const clickedToggle = menuToggleBtn?.contains(event.target);
  if (!clickedInsideSidebar && !clickedToggle) {
    setSidebarOpen(false);
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 960 && sidebar?.classList.contains('is-open')) {
    setSidebarOpen(false);
  }
});

for (const btn of navButtons) {
  btn.addEventListener('click', () => {
    const nextStatus = btn.dataset.statusFilter === 'all' ? '' : btn.dataset.statusFilter || '';
    state.filters.status = nextStatus;
    if (statusSelect) {
      statusSelect.value = nextStatus;
    }
    setSidebarOpen(false);
    applyFilters();
  });
}

// Create & Refresh Controls
sidebarNewTaskBtn?.addEventListener('click', () => {
  setSidebarOpen(false);
  dialogs.openCreateDialog();
});
topbarNewTaskBtn?.addEventListener('click', () => dialogs.openCreateDialog());
emptyNewTaskBtn?.addEventListener('click', () => dialogs.openCreateDialog());

refreshBtn?.addEventListener('click', () => loadTasksAndSummary({ showOverlay: true }));
retryBtn?.addEventListener('click', () => loadTasksAndSummary({ showOverlay: true }));

// Search & Filter Controls
searchInput?.addEventListener('input', () => {
  state.filters.search = searchInput.value;
  window.clearTimeout(searchDebounceTimer);
  searchDebounceTimer = window.setTimeout(() => {
    applyFilters();
  }, 220);
});

statusSelect?.addEventListener('change', () => {
  state.filters.status = statusSelect.value;
  applyFilters();
});

prioritySelect?.addEventListener('change', () => {
  state.filters.priority = prioritySelect.value;
  applyFilters();
});

projectSelect?.addEventListener('change', () => {
  state.filters.project = projectSelect.value;
  applyFilters();
});

filterForm?.addEventListener('reset', () => {
  window.clearTimeout(searchDebounceTimer);
  window.setTimeout(() => {
    state.filters = { search: '', status: '', priority: '', project: '' };
    applyFilters();
  }, 0);
});

// Task List Card Actions (Details / Edit / Delete)
taskList?.addEventListener('click', async (event) => {
  const actionBtn = event.target.closest('button[data-action]');
  if (!actionBtn) {
    return;
  }

  const card = actionBtn.closest('.task-card');
  const taskId = card?.dataset.taskId;
  if (!taskId) {
    return;
  }

  const action = actionBtn.dataset.action;

  if (action === 'view') {
    await inspectTaskById(taskId);
    return;
  }

  if (action === 'edit') {
    beginLoading('Loading task...');
    try {
      const response = await fetchTaskById(taskId);
      dialogs.openEditDialog(response.data);
    } catch (error) {
      showNotification(error?.message || 'Unable to load task for editing.', 'error');
    } finally {
      endLoading();
    }
    return;
  }

  if (action === 'delete') {
    const task =
      state.visibleTasks.find((item) => item.id === taskId) ||
      state.allTasks.find((item) => item.id === taskId);
    if (task) {
      dialogs.openDeleteDialog(task);
    }
  }
});

// Detail Panel Actions
detailCloseBtn?.addEventListener('click', () => {
  state.selectedTaskId = null;
  hideTaskDetails();
  renderTaskList(state.visibleTasks, {
    selectedTaskId: null,
    hasActiveFilters: hasActiveFilters()
  });
});

detailEditBtn?.addEventListener('click', async () => {
  if (!state.selectedTaskId) {
    return;
  }
  beginLoading('Loading task...');
  try {
    const response = await fetchTaskById(state.selectedTaskId);
    dialogs.openEditDialog(response.data);
  } catch (error) {
    showNotification(error?.message || 'Unable to load task for editing.', 'error');
  } finally {
    endLoading();
  }
});

detailDeleteBtn?.addEventListener('click', () => {
  if (!state.selectedTaskId) {
    return;
  }
  const task =
    state.allTasks.find((item) => item.id === state.selectedTaskId) ||
    state.visibleTasks.find((item) => item.id === state.selectedTaskId);
  if (task) {
    dialogs.openDeleteDialog(task);
  }
});

// Initialize Application
loadTasksAndSummary({ showOverlay: true });
