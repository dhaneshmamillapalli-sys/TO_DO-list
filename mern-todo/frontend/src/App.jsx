import React, { useEffect, useMemo, useState } from 'react';
import { api } from './api.js';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';

const FILTERS = ['all', 'open', 'settled'];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    try {
      setLoading(true);
      const data = await api.getTasks();
      setTasks(data);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd(task) {
    const optimistic = { ...task, _id: `temp-${Date.now()}`, completed: false, createdAt: new Date().toISOString() };
    setTasks((prev) => [optimistic, ...prev]);
    try {
      const saved = await api.createTask(task);
      setTasks((prev) => prev.map((t) => (t._id === optimistic._id ? saved : t)));
    } catch (err) {
      setError(err.message);
      setTasks((prev) => prev.filter((t) => t._id !== optimistic._id));
    }
  }

  async function handleToggle(id) {
    setTasks((prev) =>
      prev.map((t) => (t._id === id ? { ...t, completed: !t.completed } : t))
    );
    try {
      const updated = await api.toggleTask(id);
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
    } catch (err) {
      setError(err.message);
      loadTasks();
    }
  }

  async function handleDelete(id) {
    const prevTasks = tasks;
    setTasks((prev) => prev.filter((t) => t._id !== id));
    try {
      await api.deleteTask(id);
    } catch (err) {
      setError(err.message);
      setTasks(prevTasks);
    }
  }

  const visibleTasks = useMemo(() => {
    if (filter === 'open') return tasks.filter((t) => !t.completed);
    if (filter === 'settled') return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  const settledCount = tasks.filter((t) => t.completed).length;
  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="ledger">
      <header className="ledger__masthead">
        <div className="ledger__masthead-left">
          <span className="ledger__eyebrow">Volume I</span>
          <h1 className="ledger__title">The Daily Ledger</h1>
        </div>
        <div className="ledger__date">{today}</div>
      </header>

      <TaskForm onAdd={handleAdd} />

      <nav className="ledger__filters" aria-label="Filter entries">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`ledger__filter ${filter === f ? 'is-active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </nav>

      {error && (
        <p className="ledger__error" role="alert">
          {error}
        </p>
      )}

      {loading ? (
        <p className="ledger__meta">Opening the ledger…</p>
      ) : (
        <TaskList tasks={visibleTasks} onToggle={handleToggle} onDelete={handleDelete} />
      )}

      <footer className="ledger__footer">
        <span>
          {settledCount} of {tasks.length} settled
        </span>
        <span className="ledger__footer-rule" aria-hidden="true" />
        <span>Balance carried forward: {tasks.length - settledCount} open</span>
      </footer>
    </div>
  );
}
