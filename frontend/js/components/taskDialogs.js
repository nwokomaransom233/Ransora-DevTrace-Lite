import { validateTaskInput } from '../utils/validators.js';

const formDialog = document.getElementById('task-form-dialog');
const formHeading = document.getElementById('task-form-heading');
const formCloseBtn = document.getElementById('task-form-close-btn');
const formCancelBtn = document.getElementById('task-form-cancel-btn');
const formSubmitBtn = document.getElementById('task-form-submit-btn');
const taskForm = document.getElementById('task-form');
const formErrorSummary = document.getElementById('form-error-summary');

const taskIdInput = document.getElementById('task-id');
const titleInput = document.getElementById('task-title');
const projectInput = document.getElementById('task-project');
const descriptionInput = document.getElementById('task-description');
const statusSelect = document.getElementById('task-status');
const prioritySelect = document.getElementById('task-priority');
const assigneeInput = document.getElementById('task-assignee');
const dueDateInput = document.getElementById('task-due-date');

const errorTitle = document.getElementById('error-title');
const errorProject = document.getElementById('error-project');
const errorDescription = document.getElementById('error-description');

const deleteDialog = document.getElementById('delete-confirm-dialog');
const deleteTaskName = document.getElementById('delete-task-name');
const cancelDeleteBtn = document.getElementById('cancel-delete-btn');
const confirmDeleteBtn = document.getElementById('confirm-delete-btn');

let isSubmitting = false;
let isDeleting = false;
let pendingDeleteTask = null;
let lastTriggerElement = null;

function restoreFocus() {
  const trigger = lastTriggerElement;
  lastTriggerElement = null;
  if (trigger && typeof trigger.focus === 'function' && trigger.isConnected) {
    trigger.focus();
  }
}

function clearFormErrors() {
  if (errorTitle) errorTitle.textContent = '';
  if (errorProject) errorProject.textContent = '';
  if (errorDescription) errorDescription.textContent = '';
  if (formErrorSummary) {
    formErrorSummary.textContent = '';
    formErrorSummary.hidden = true;
  }
}

function showFormSummaryError(messages) {
  if (!formErrorSummary) {
    return;
  }

  const list = Array.isArray(messages) ? messages.filter(Boolean) : [String(messages)];
  formErrorSummary.textContent = list.join(' ');
  formErrorSummary.hidden = list.length === 0;
}

function applyFieldErrors(errors) {
  if (errorTitle && errors.title) errorTitle.textContent = errors.title;
  if (errorProject && errors.project) errorProject.textContent = errors.project;
  if (errorDescription && errors.description) errorDescription.textContent = errors.description;

  const extraErrors = Object.entries(errors)
    .filter(([field]) => !['title', 'project', 'description'].includes(field))
    .map(([, msg]) => msg);

  if (Object.keys(errors).length > 0) {
    const summaryMessages = extraErrors.length > 0 ? extraErrors : ['Please fix the highlighted form fields before saving.'];
    showFormSummaryError(summaryMessages);
  }
}

function closeFormDialog() {
  if (formDialog?.open) {
    formDialog.close();
  }
}

function closeDeleteDialog() {
  pendingDeleteTask = null;
  if (deleteDialog?.open) {
    deleteDialog.close();
  }
}

/**
 * Initialize Create/Edit and Delete confirmation dialogs.
 * @param {{ onSubmitTask: (args: { id: string, payload: object }) => Promise<void>, onConfirmDelete: (task: object) => Promise<void> }} handlers
 */
export function initTaskDialogs({ onSubmitTask, onConfirmDelete }) {
  formCloseBtn?.addEventListener('click', closeFormDialog);
  formCancelBtn?.addEventListener('click', closeFormDialog);
  cancelDeleteBtn?.addEventListener('click', closeDeleteDialog);

  formDialog?.addEventListener('cancel', (event) => {
    if (isSubmitting) {
      event.preventDefault();
    }
  });

  deleteDialog?.addEventListener('cancel', (event) => {
    if (isDeleting) {
      event.preventDefault();
    }
  });

  formDialog?.addEventListener('click', (event) => {
    if (!isSubmitting && event.target === formDialog) {
      closeFormDialog();
    }
  });

  deleteDialog?.addEventListener('click', (event) => {
    if (!isDeleting && event.target === deleteDialog) {
      closeDeleteDialog();
    }
  });

  formDialog?.addEventListener('close', restoreFocus);
  deleteDialog?.addEventListener('close', () => {
    pendingDeleteTask = null;
    restoreFocus();
  });

  taskForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    clearFormErrors();

    const rawInput = {
      title: titleInput?.value ?? '',
      project: projectInput?.value ?? '',
      description: descriptionInput?.value ?? '',
      status: statusSelect?.value ?? 'todo',
      priority: prioritySelect?.value ?? 'medium',
      assignee: assigneeInput?.value ?? '',
      dueDate: dueDateInput?.value ?? ''
    };

    const validation = validateTaskInput(rawInput);
    if (!validation.isValid) {
      applyFieldErrors(validation.errors);
      if (validation.errors.title) titleInput?.focus();
      else if (validation.errors.project) projectInput?.focus();
      else if (validation.errors.description) descriptionInput?.focus();
      return;
    }

    const editingId = taskIdInput?.value.trim() || '';
    const defaultLabel = editingId ? 'Update Task' : 'Save Task';

    isSubmitting = true;
    if (formSubmitBtn) {
      formSubmitBtn.disabled = true;
      formSubmitBtn.textContent = 'Saving...';
    }

    try {
      await onSubmitTask({ id: editingId, payload: validation.sanitized });
      closeFormDialog();
    } catch (error) {
      const details = Array.isArray(error?.details) ? error.details : [];
      const summary = details.length > 0 ? [error.message, ...details] : [error?.message || 'Could not save task.'];
      showFormSummaryError(summary);
    } finally {
      isSubmitting = false;
      if (formSubmitBtn) {
        formSubmitBtn.disabled = false;
        formSubmitBtn.textContent = defaultLabel;
      }
    }
  });

  confirmDeleteBtn?.addEventListener('click', async () => {
    if (isDeleting || !pendingDeleteTask) {
      return;
    }

    const targetTask = pendingDeleteTask;
    isDeleting = true;
    confirmDeleteBtn.disabled = true;
    confirmDeleteBtn.textContent = 'Deleting...';

    try {
      await onConfirmDelete(targetTask);
      closeDeleteDialog();
    } catch {
      // Error feedback is handled by the caller; keep dialog closed or let user retry cleanly
      closeDeleteDialog();
    } finally {
      isDeleting = false;
      confirmDeleteBtn.disabled = false;
      confirmDeleteBtn.textContent = 'Delete Task';
    }
  });

  function openCreateDialog() {
    lastTriggerElement = document.activeElement;
    taskForm?.reset();
    clearFormErrors();

    if (taskIdInput) taskIdInput.value = '';
    if (statusSelect) statusSelect.value = 'todo';
    if (prioritySelect) prioritySelect.value = 'medium';
    if (formHeading) formHeading.textContent = 'Create Development Task';
    if (formSubmitBtn) formSubmitBtn.textContent = 'Save Task';

    if (formDialog && typeof formDialog.showModal === 'function') {
      formDialog.showModal();
      titleInput?.focus();
    }
  }

  function openEditDialog(task) {
    if (!task) {
      return;
    }

    lastTriggerElement = document.activeElement;
    clearFormErrors();

    if (taskIdInput) taskIdInput.value = task.id || '';
    if (titleInput) titleInput.value = task.title || '';
    if (projectInput) projectInput.value = task.project || '';
    if (descriptionInput) descriptionInput.value = task.description || '';
    if (statusSelect) statusSelect.value = task.status || 'todo';
    if (prioritySelect) prioritySelect.value = task.priority || 'medium';
    if (assigneeInput) assigneeInput.value = task.assignee || '';
    if (dueDateInput) dueDateInput.value = task.dueDate || '';

    if (formHeading) formHeading.textContent = 'Edit Development Task';
    if (formSubmitBtn) formSubmitBtn.textContent = 'Update Task';

    if (formDialog && typeof formDialog.showModal === 'function') {
      formDialog.showModal();
      titleInput?.focus();
    }
  }

  function openDeleteDialog(task) {
    if (!task) {
      return;
    }

    lastTriggerElement = document.activeElement;
    pendingDeleteTask = task;
    if (deleteTaskName) {
      deleteTaskName.textContent = task.title || task.id;
    }

    if (deleteDialog && typeof deleteDialog.showModal === 'function') {
      deleteDialog.showModal();
      cancelDeleteBtn?.focus();
    }
  }

  return {
    openCreateDialog,
    openEditDialog,
    openDeleteDialog
  };
}
