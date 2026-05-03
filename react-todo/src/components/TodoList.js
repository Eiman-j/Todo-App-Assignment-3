import React from 'react';
import TodoItem from './TodoItem';

// TodoList: Renders the list of todos
function TodoList({ todos, onDelete, onToggle, onEdit }) {
  if (todos.length === 0) {
    return <p className="empty-msg">No tasks yet. Add one above!</p>;
  }

  return (
    <ul className="task-list">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

export default TodoList;
