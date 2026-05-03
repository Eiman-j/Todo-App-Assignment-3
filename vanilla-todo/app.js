// ── Selectors ──────────────────────────────────────────────
const form        = document.getElementById('todo-form');
const taskInput   = document.getElementById('task-input');
const taskList    = document.getElementById('task-list');
const counter     = document.getElementById('counter');
const clearAllBtn = document.getElementById('clear-all-btn');

// ── Load from localStorage on startup ──────────────────────
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
console.log(`[TodoApp] Loaded ${tasks.length} task(s) from localStorage.`);
renderAll();

// ── Save helper ────────────────────────────────────────────
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// ── Render all tasks ───────────────────────────────────────
function renderAll() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => renderTask(task, index));
  updateCounter();
}

// ── Render a single task element ───────────────────────────
function renderTask(task, index) {
  const li = document.createElement('li');
  li.classList.add('task-item');
  if (task.completed) li.classList.add('completed');

  // Complete toggle button
  const completeBtn = document.createElement('button');
  completeBtn.classList.add('complete-btn');
  completeBtn.textContent = task.completed ? '✓' : '';
  completeBtn.setAttribute('aria-label', 'Toggle complete');
  completeBtn.addEventListener('click', () => toggleComplete(index));

  // Task text (contenteditable for bonus edit feature)
  const span = document.createElement('span');
  span.classList.add('task-text');
  span.textContent = task.text;
  span.setAttribute('contenteditable', 'false');

  // Click to toggle complete
  span.addEventListener('click', () => toggleComplete(index));

  // Bonus: double-click to edit
  span.addEventListener('dblclick', () => {
    span.setAttribute('contenteditable', 'true');
    span.focus();
    // Place cursor at end
    const range = document.createRange();
    range.selectNodeContents(span);
    range.collapse(false);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  });

  span.addEventListener('blur', () => {
    const newText = span.textContent.trim();
    if (newText === '') {
      // Remove task if emptied
      tasks.splice(index, 1);
      saveTasks();
      renderAll();
      console.log('[TodoApp] Task removed via empty edit.');
    } else {
      tasks[index].text = newText;
      saveTasks();
      span.setAttribute('contenteditable', 'false');
      console.log(`[TodoApp] Task ${index} edited to: "${newText}"`);
    }
  });

  // Prevent toggling complete while editing
  span.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      span.blur();
    }
  });

  // Delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.classList.add('delete-btn');
  deleteBtn.textContent = '✕';
  deleteBtn.setAttribute('aria-label', 'Delete task');
  deleteBtn.addEventListener('click', () => deleteTask(index));

  li.appendChild(completeBtn);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);
}

// ── Update task counter ────────────────────────────────────
function updateCounter() {
  const total     = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  counter.textContent = `${total} task${total !== 1 ? 's' : ''} · ${completed} completed`;
}

// ── Add task (form submit) ─────────────────────────────────
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;

  const newTask = { id: Date.now(), text, completed: false };
  tasks.push(newTask);
  saveTasks();
  renderAll();

  console.log(`[TodoApp] Added task: "${text}"`);
  taskInput.value = '';
  taskInput.focus();
});

// ── Toggle complete ────────────────────────────────────────
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderAll();
  console.log(`[TodoApp] Toggled task ${index}: completed=${tasks[index].completed}`);
}

// ── Delete task ────────────────────────────────────────────
function deleteTask(index) {
  const removed = tasks.splice(index, 1);
  saveTasks();
  renderAll();
  console.log(`[TodoApp] Deleted task: "${removed[0].text}"`);
}

// ── Clear All ─────────────────────────────────────────────
clearAllBtn.addEventListener('click', () => {
  if (tasks.length === 0) return;
  const confirmed = confirm('Are you sure you want to remove ALL tasks?');
  if (confirmed) {
    tasks = [];
    localStorage.removeItem('tasks');
    renderAll();
    console.log('[TodoApp] All tasks cleared.');
  }
});
