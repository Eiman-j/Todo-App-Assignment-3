# Assignment 3: Interactive Todo List App

## Project Structure

```
assignment-3/
├── vanilla-todo/         ← Part A: Vanilla JS
│   ├── index.html
│   ├── style.css
│   └── app.js
└── react-todo/           ← Part B: React
    └── src/
        ├── App.js
        ├── App.css
        └── components/
            ├── TodoForm.js
            ├── TodoList.js
            ├── TodoItem.js
            └── TodoCounter.js
```

---

## Part A: Vanilla JS Todo App

### Features Implemented

| Feature       | Details                                                     |
| ------------- | ----------------------------------------------------------- |
| Add Task      | Form with `submit` event listener                           |
| Display Tasks | `createElement()` + `appendChild()`                         |
| Delete Task   | Delete button on each task item                             |
| Mark Complete | Click task text → toggles `completed` class (strikethrough) |
| Task Counter  | Updates dynamically (total + completed)                     |
| Local Storage | Saves on every change, loads on page reload                 |
| Clear All     | Confirmation dialog before clearing                         |

### Technical Requirements Met

- `document.getElementById()` and `querySelector()` used for DOM selection
- `createElement()` and `appendChild()` for dynamic task rendering
- `classList.add()` / `classList.remove()` for complete toggle
- `localStorage.setItem()`, `getItem()`, `removeItem()`
- `console.log()` debugging throughout (load, add, delete, edit, clear)
- Event listeners: `submit` (form) and `click` (buttons, task text)

---

## Part B: React Todo App

### Components

| Component     | Purpose                                                  |
| ------------- | -------------------------------------------------------- |
| `App.js`      | Root — owns all state, passes callbacks as props         |
| `TodoForm`    | Input field + Add button, handles `onSubmit`             |
| `TodoList`    | Renders list of `TodoItem` components                    |
| `TodoItem`    | Individual task with toggle, delete, edit (double-click) |
| `TodoCounter` | Displays total and completed task counts                 |

### Hooks Used

- `useState` — manages the `todos` array in `App`
- `useEffect` (empty `[]`) — loads todos from localStorage on mount
- `useEffect` (`[todos]`) — saves todos to localStorage on every change

### Props & Callbacks (Child → Parent)

- `onAdd(text)` — `TodoForm` → `App`
- `onDelete(id)` — `TodoItem` → `App` (via `TodoList`)
- `onToggle(id)` — `TodoItem` → `App`
- `onEdit(id, newText)` — `TodoItem` → `App`
