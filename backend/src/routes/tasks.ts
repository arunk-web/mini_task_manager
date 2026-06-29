import { Router, Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import Task from '../models/task';
import { validateCreateTask, validateUpdateTask } from '../middleware/validate';

const router = Router();

const isValidId = (id: string) => mongoose.Types.ObjectId.isValid(id);

// GET all tasks
router.get('/', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json({ success: true, data: tasks });
  } catch (err) { next(err); }
});

// POST create task
router.post('/', validateCreateTask, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, description } = req.body;
    const task = await new Task({
      title: title.trim(),
      description: description?.trim()
    }).save();
    res.status(201).json({ success: true, data: task });
  } catch (err) { next(err); }
});

// PATCH update task
router.patch('/:id', validateUpdateTask, async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!isValidId(req.params.id)) {
      res.status(400).json({ success: false, error: 'Invalid ID' });
      return;
    }

    const updates: Record<string, unknown> = {};
    if (req.body.title !== undefined)       updates.title = req.body.title.trim();
    if (req.body.description !== undefined) updates.description = req.body.description.trim();
    if (req.body.completed !== undefined)   updates.completed = req.body.completed;

    const task = await Task.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!task) {
      res.status(404).json({ success: false, error: 'Task not found' });
      return;
    }
    res.json({ success: true, data: task });
  } catch (err) { next(err); }
});

// DELETE task
router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!isValidId(req.params.id)) {
      res.status(400).json({ success: false, error: 'Invalid ID' });
      return;
    }
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      res.status(404).json({ success: false, error: 'Task not found' });
      return;
    }
    res.json({ success: true, message: 'Task deleted' });
  } catch (err) { next(err); }
});

export default router;