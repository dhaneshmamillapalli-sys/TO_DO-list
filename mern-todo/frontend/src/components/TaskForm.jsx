import React, { useState } from 'react';

const PRIORITIES = ['low', 'medium', 'high'];

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [expanded, setExpanded] = useState(false);
  const [notes, setNotes] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    onAdd({ title: trimmed, priority, notes: notes.trim() });
    setTitle('');
    setNotes('');
    setPriority('medium');
    setExpanded(false);
  }

  return (
    <form className="entry-form" onSubmit={handleSubmit}>
      <div className="entry-form__row">
        <input
          className="entry-form__input"
          type="text"
          placeholder="Add a new entry…"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setExpanded(true)}
          aria-label="Task title"
        />
        <div className="entry-form__priority" role="radiogroup" aria-label="Priority">
          {PRIORITIES.map((p) => (
            <button
              type="button"
              key={p}
              className={`entry-form__priority-dot entry-form__priority-dot--${p} ${
                priority === p ? 'is-selected' : ''
              }`}
              aria-checked={priority === p}
              role="radio"
              title={`Priority: ${p}`}
              onClick={() => setPriority(p)}
            />
          ))}
        </div>
        <button className="entry-form__submit" type="submit">
          Record
        </button>
      </div>

      {expanded && (
        <textarea
          className="entry-form__notes"
          placeholder="Add a note (optional)…"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={2}
        />
      )}
    </form>
  );
}
