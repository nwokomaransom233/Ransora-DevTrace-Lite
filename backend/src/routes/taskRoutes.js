import { Router } from 'express';
import {
  createTaskHandler,
  deleteTaskHandler,
  getTaskById,
  getTasks,
  replaceTaskHandler,
  updateTaskHandler
} from '../controllers/taskController.js';
import {
  validateCreateTask,
  validatePatchTask,
  validateReplaceTask,
  validateTaskQuery
} from '../middleware/validateTask.js';

const router = Router();

router.get('/', validateTaskQuery, getTasks);
router.get('/:id', getTaskById);
router.post('/', validateCreateTask, createTaskHandler);
router.put('/:id', validateReplaceTask, replaceTaskHandler);
router.patch('/:id', validatePatchTask, updateTaskHandler);
router.delete('/:id', deleteTaskHandler);

export default router;
