/**
 * script.js
 * To-Do Web App – Oasis Infobyte Internship | Web Dev Level 2 | Task 3
 *
 * Features:
 *   ✔  Add Task
 *   ✔  Edit Task
 *   ✔  Delete Task
 *   ✔  Mark Task as Complete / Incomplete
 *   ✔  Filter: All / Pending / Completed
 *   ✔  Pending and completed task status display
 *   ✔  Persists data in localStorage
 *   ✔  No inline event handlers — all via addEventListener()
 */

'use strict';

/* ── DOM References ───────────────────────────────────── */
const taskInput      = document.getElementById('task-input');
const addBtn         = document.getElementById('add-btn');
const taskList       = document.getElementById('task-list');
const statusText     = document.getElementById('status-text');
const emptyMsg       = document.getElementById('empty-msg');
const filterBtns     = document.querySelectorAll('.filter-btn');

const modalOverlay   = document.getElementById('modal-overlay');
const editInput      = document.getElementById('edit-input');
const modalSaveBtn   = document.getElementById('modal-save-btn');
const modalCancelBtn = document.getElementById('modal-cancel-btn');

/* ── State ────────────────────────────────────────────── */
let tasks         = loadTasks();
let currentFilter = 'all';
let editingId     = null;       // id of the task currently being edited

/* ── Persistence ──────────────────────────────────────── */
function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem('oibsip_tasks')) || [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem('oibsip_tasks', JSON.stringify(tasks));
}

/* ── Date Display ─────────────────────────────────────── */
document.getElementById('current-date').textContent =
  new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

/* ── XSS Safety ───────────────────────────────────────── */
function escapeHtml(str) {
  const el = document.createElement('span');
  el.appendChild(document.createTextNode(str));
  return el.innerHTML;
}

/* ── Add Task ─────────────────────────────────────────── */
function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.focus();
    taskInput.classList.add('shake');
    setTimeout(() => taskInput.classList.remove('shake'), 400);
    return;
  }

  tasks.push({
    id:        Date.now(),
    text,
    completed: false,
  });

  taskInput.value = '';
  taskInput.focus();
  saveTasks();
  render();
}

/* ── Delete Task ──────────────────────────────────────── */
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  render();
}

/* ── Toggle Complete ──────────────────────────────────── */
function toggleComplete(id) {
  const task = tasks.find(t => t.id === id);
  if (task) task.completed = !task.completed;
  saveTasks();
  render();
}

/* ── Edit Task – open modal ───────────────────────────── */
function openEditModal(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;

  editingId        = id;
  editInput.value  = task.text;
  modalOverlay.removeAttribute('hidden');
  editInput.focus();
  editInput.select();
}

function closeEditModal() {
  modalOverlay.setAttribute('hidden', '');
  editingId = null;
  editInput.value = '';
}

function saveEdit() {
  const newText = editInput.value.trim();
  if (!newText) {
    editInput.focus();
    return;
  }

  const task = tasks.find(t => t.id === editingId);
  if (task) task.text = newText;

  saveTasks();
  closeEditModal();
  render();
}

/* ── Filter ───────────────────────────────────────────── */
function setFilter(filter) {
  currentFilter = filter;
  filterBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  render();
}

/* ── Status Bar ───────────────────────────────────────── */
function updateStatus() {
  const total     = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending   = total - completed;

  statusText.innerHTML =
    `<span class="stat-num">${total}</span> total &nbsp;·&nbsp; ` +
    `<span class="stat-num">${pending}</span> pending &nbsp;·&nbsp; ` +
    `<span class="stat-num">${completed}</span> completed`;
}

/* ── Render ───────────────────────────────────────────── */
function render() {
  taskList.innerHTML = '';

  const visible = tasks.filter(t => {
    if (currentFilter === 'pending')   return !t.completed;
    if (currentFilter === 'completed') return  t.completed;
    return true;
  });

  if (visible.length === 0) {
    emptyMsg.classList.add('visible');
  } else {
    emptyMsg.classList.remove('visible');
  }

  visible.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' completed' : '');
    li.dataset.id = task.id;

    // Custom Checkbox wrapper
    const checkWrap = document.createElement('label');
    checkWrap.className = 'task-checkbox-wrap';

    const checkbox = document.createElement('input');
    checkbox.type    = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', `Mark "${escapeHtml(task.text)}" as ${task.completed ? 'incomplete' : 'complete'}`);
    checkbox.addEventListener('change', () => toggleComplete(task.id));

    const customBox = document.createElement('span');
    customBox.className = 'custom-checkbox';
    customBox.innerHTML = `<svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden="true">
      <path d="M1.5 5l3 3 6-6" stroke="#001a0d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

    checkWrap.appendChild(checkbox);
    checkWrap.appendChild(customBox);

    // Text
    const span = document.createElement('span');
    span.className   = 'task-text';
    span.textContent = task.text;

    // Status badge
    const badge = document.createElement('span');
    badge.className = task.completed
      ? 'task-badge task-badge--completed'
      : 'task-badge task-badge--pending';
    badge.textContent = task.completed ? 'Completed' : 'Pending';

    // Actions wrapper
    const actions = document.createElement('div');
    actions.className = 'task-actions';

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.className  = 'edit-btn';
    editBtn.textContent = 'Edit';
    editBtn.setAttribute('aria-label', `Edit task: ${task.text}`);
    editBtn.title      = 'Edit';
    editBtn.addEventListener('click', () => openEditModal(task.id));

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className  = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.setAttribute('aria-label', `Delete task: ${task.text}`);
    deleteBtn.title      = 'Delete';
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(checkWrap);
    li.appendChild(span);
    li.appendChild(badge);
    li.appendChild(actions);
    taskList.appendChild(li);
  });

  updateStatus();
}

/* ── Event Listeners ──────────────────────────────────── */

// Add button click
addBtn.addEventListener('click', addTask);

// Add on Enter key
taskInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') addTask();
});

// Filter buttons
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => setFilter(btn.dataset.filter));
});

// Modal – Save
modalSaveBtn.addEventListener('click', saveEdit);

// Modal – Cancel
modalCancelBtn.addEventListener('click', closeEditModal);

// Modal – Save on Enter, close on Escape
editInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter')  saveEdit();
  if (e.key === 'Escape') closeEditModal();
});

// Close modal when clicking the overlay backdrop
modalOverlay.addEventListener('click', function (e) {
  if (e.target === modalOverlay) closeEditModal();
});

/* ── Shake animation (empty input feedback) ───────────── */
(function injectShake() {
  const s = document.createElement('style');
  s.textContent = `
    @keyframes shake {
      0%,100% { transform: translateX(0); }
      20%,60%  { transform: translateX(-5px); }
      40%,80%  { transform: translateX(5px); }
    }
    .shake { animation: shake 0.35s ease; border-color: #e74c3c !important; }
  `;
  document.head.appendChild(s);
}());

/* ── Initial Render ───────────────────────────────────── */
render();
