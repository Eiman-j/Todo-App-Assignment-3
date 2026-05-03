import React, { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoCounter from './components/TodoCounter';
import './App.css';

function App() {
  //State
  const [todos, setTodos] = useState([]);

  //useEffect(Load)
  useEffect(() => {
    const stored = localStorage.getItem('react-todos');
    if (stored) {
      setTodos(JSON.parse(stored));
      console.log('[TodoApp] Loaded todos from localStorage.');
    }
  }, []); 

  //useEffect(Save)
  useEffect(() => {
    localStorage.setItem('react-todos', JSON.stringify(todos));
    console.log('[TodoApp] Saved todos to localStorage:', todos.length);
  }, [todos]); // runs whenever todos changes

  //Callback: Add new todo
  const handleAdd = (text) => {
    const newTodo = { id: Date.now(), text, completed: false };
    setTodos(prev => [...prev, newTodo]);
  };

  //Callback: Delete todo
  const handleDelete = (id) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  //Callback: Toggle complete
  const handleToggle = (id) => {
    setTodos(prev =>
      prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    );
  };

  //Callback: Edit todo text
  const handleEdit = (id, newText) => {
    if (!newText.trim()) {
      handleDelete(id);
      return;
    }
    setTodos(prev =>
      prev.map(t => t.id === id ? { ...t, text: newText.trim() } : t)
    );
  };

  //Callback: Clear all
  const handleClearAll = () => {
    if (todos.length === 0) return;
    if (window.confirm('Remove all tasks?')) {
      setTodos([]);
      localStorage.removeItem('react-todos');
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>My Tasks</h1>
        <TodoCounter todos={todos} />
      </header>

      <TodoForm onAdd={handleAdd} />

      <TodoList
        todos={todos}
        onDelete={handleDelete}
        onToggle={handleToggle}
        onEdit={handleEdit}
      />

      <button className="clear-all-btn" onClick={handleClearAll}>
        🗑 Clear All
      </button>
    </div>
  );
}

export default App;
