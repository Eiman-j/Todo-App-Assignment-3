import React, { useState } from 'react';

// TodoForm: Input field + Add button (handles form submission)
function TodoForm({ onAdd }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text.trim());
    setText('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
        autoComplete="off"
      />
      <button type="submit" className="add-btn">Add</button>
    </form>
  );
}

export default TodoForm;
