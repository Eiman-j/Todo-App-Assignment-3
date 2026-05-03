import React from 'react';

// TodoCounter: Displays total and completed task counts
function TodoCounter({ todos }) {
  const total = todos.length;
  const completed = todos.filter(t => t.completed).length;

  return (
    <p className="counter">
      {total} task{total !== 1 ? 's' : ''} · {completed} completed
    </p>
  );
}

export default TodoCounter;
