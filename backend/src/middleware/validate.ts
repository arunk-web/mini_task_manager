import { Request, Response, NextFunction } from 'express';

export const validateCreateTask = (req: Request, res: Response, next: NextFunction): void => {
  const { title } = req.body;

  if (!title || title.trim().length === 0) {
    res.status(400).json({ success: false, error: 'Title is required' });
    return;
  }
  if (title.length > 200) {
    res.status(400).json({ success: false, error: 'Title max 200 chars' });
    return;
  }

  next();
};

export const validateUpdateTask = (req: Request, res: Response, next: NextFunction): void => {
  const { title, completed } = req.body;

  if (title !== undefined && title.trim().length === 0) {
    res.status(400).json({ success: false, error: 'Title cannot be empty' });
    return;
  }
  if (completed !== undefined && typeof completed !== 'boolean') {
    res.status(400).json({ success: false, error: 'Completed must be true/false' });
    return;
  }

  next();
};