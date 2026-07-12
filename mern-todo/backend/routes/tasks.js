const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// GET /api/tasks - list all tasks (newest first)
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch tasks', error: err.message });
  }
});

// GET /api/tasks/:id - fetch a single task
router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(400).json({ message: 'Invalid task id', error: err.message });
  }
});

// POST /api/tasks - create a new task
router.post('/', async (req, res) => {
  try {
    const { title, notes, priority } = req.body;
    const task = new Task({ title, notes, priority });
    const saved = await task.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: 'Failed to create task', error: err.message });
  }
});

// PUT /api/tasks/:id - update title/notes/priority/completed
router.put('/:id', async (req, res) => {
  try {
    const updates = { ...req.body };

    // Keep completedAt in sync whenever `completed` changes
    if (typeof updates.completed === 'boolean') {
      updates.completedAt = updates.completed ? new Date() : null;
    }

    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(400).json({ message: 'Failed to update task', error: err.message });
  }
});

// PATCH /api/tasks/:id/toggle - convenience endpoint to flip completed state
router.patch('/:id/toggle', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    task.completed = !task.completed;
    task.completedAt = task.completed ? new Date() : null;
    const updated = await task.save();
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: 'Failed to toggle task', error: err.message });
  }
});

// DELETE /api/tasks/:id - remove a task
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted', id: req.params.id });
  } catch (err) {
    res.status(400).json({ message: 'Failed to delete task', error: err.message });
  }
});

module.exports = router;
