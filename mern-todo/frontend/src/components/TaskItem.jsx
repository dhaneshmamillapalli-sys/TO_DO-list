import React from 'react';

export default function TaskItem({ task, index, onToggle, onDelete }) {
  const entryNumber = String(index).padStart(2, '0');
  const created = new Date(task.createdAt);
  const dateLabel = isNaN(created) ? '' : created.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

  return (
    <li className={`entry ${task.completed ? 'is-settled' : ''}`}>
      <span className="entry__number">{entryNumber}</span>

      <button
        className="entry__stamp"
        onClick={() => onToggle(task._id)}
        aria-pressed={task.completed}
        aria-label={task.completed ? 'Mark as open' : 'Mark as settled'}
      >
        {task.completed ? '✓' : ''}
      </button>

      <div className="entry__body">
        <span className="entry__title">{task.title}</span>
        {task.notes && <span className="entry__notes">{task.notes}</span>}
      </div>

      <span className={`entry__priority entry__priority--${task.priority}`}>{task.priority}</span>
      <span className="entry__date">{dateLabel}</span>

      <button
        className="entry__void"
        onClick={() => onDelete(task._id)}
        aria-label="Delete entry"
        title="Void this entry"
      >
        void
      </button>
    </li>
  );
}
