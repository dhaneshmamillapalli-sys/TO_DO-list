import React from 'react';
import TaskItem from './TaskItem.jsx';

export default function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return (
      <div className="ledger__empty">
        <p>No entries here. The page is blank — write the first line above.</p>
      </div>
    );
  }

  return (
    <ol className="ledger__list">
      {tasks.map((task, index) => (
        <TaskItem
          key={task._id}
          task={task}
          index={index + 1}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ol>
  );
}
