import React, { useState } from 'react';

// TodoItem: Individual todo with text, delete, and complete toggle
function TodoItem({ todo, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleDoubleClick = () => {
    setIsEditing(true);
    setEditText(todo.text);
  };

  const handleBlur = () => {
    setIsEditing(false);
    onEdit(todo.id, editText);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      setIsEditing(false);
      onEdit(todo.id, editText);
    }
    if (e.key === 'Escape') {
      setIsEditing(false);
      setEditText(todo.text);
    }
  };

  return (
    <li className={`task-item${todo.completed ? ' completed' : ''}`}>
      {/* Complete toggle button */}
      <button
        className="complete-btn"
        onClick={() => onToggle(todo.id)}
        aria-label="Toggle complete"
      >
        {todo.completed ? '✓' : ''}
      </button>

      {/* Task text or edit input */}
      {isEditing ? (
        <input
          className="edit-input"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <span
          className="task-text"
          onClick={() => onToggle(todo.id)}
          onDoubleClick={handleDoubleClick}
          title="Click to toggle · Double-click to edit"
        >
          {todo.text}
        </span>
      )}

      {/* Delete button */}
      <button
        className="delete-btn"
        onClick={() => onDelete(todo.id)}
        aria-label="Delete task"
      >
        ✕
      </button>
    </li>
  );
}

export default TodoItem;
