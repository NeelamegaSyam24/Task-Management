const express = require('express');
const { getDatabase, writeDatabase } = require('../db');
const { authMiddleware } = require('../middleware/auth');

function taskRoutes(io) {
  const router = express.Router();
  router.use(authMiddleware);

  router.get('/', async (req, res) => {
    const db = await getDatabase();
    const tasks = db.tasks.filter((task) => task.userId === req.user.id);
    res.json(tasks);
  });

  router.post('/', async (req, res) => {
    const { title, description, status, dueDate } = req.body;
    if (!title) {
      return res.status(400).json({ message: 'Task title is required' });
    }

    const db = await getDatabase();
    const task = {
      id: `task-${Date.now()}`,
      userId: req.user.id,
      title,
      description: description || '',
      status: status || 'todo',
      dueDate: dueDate || null,
      updatedAt: new Date().toISOString()
    };
    db.tasks.push(task);
    await writeDatabase(db);
    io.emit('taskUpdate', { type: 'created', task });
    res.status(201).json(task);
  });

  router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { title, description, status, dueDate } = req.body;
    const db = await getDatabase();
    const task = db.tasks.find((entry) => entry.id === id && entry.userId === req.user.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    task.title = title ?? task.title;
    task.description = description ?? task.description;
    task.status = status ?? task.status;
    task.dueDate = dueDate ?? task.dueDate;
    task.updatedAt = new Date().toISOString();
    await writeDatabase(db);
    io.emit('taskUpdate', { type: 'updated', task });
    res.json(task);
  });

  router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    const db = await getDatabase();
    const index = db.tasks.findIndex((entry) => entry.id === id && entry.userId === req.user.id);
    if (index === -1) {
      return res.status(404).json({ message: 'Task not found' });
    }
    const [deletedTask] = db.tasks.splice(index, 1);
    await writeDatabase(db);
    io.emit('taskUpdate', { type: 'deleted', task: deletedTask });
    res.json({ success: true });
  });

  return router;
}

module.exports = taskRoutes;
