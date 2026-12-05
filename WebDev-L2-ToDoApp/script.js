/**
 * script.js — To-Do App
 *
 * Features:
 *   - Add, Edit, Delete tasks
 *   - Mark tasks as complete / incomplete
 *   - Filter: All / Pending / Completed
 *   - Task status counter
 *   - localStorage persistence
 *   - No inline event handlers (all via addEventListener)
 */

'use strict';

/* ── Storage key ──────────────────────────────────────────
   Previously 'oibsip_tasks'. Migrated to 'todo_tasks' below.
   Existing saved tasks are carried over automatically.
───────────────────────────────────────────────────────── */
const STORAGE_KEY = 'todo_tasks';

/* ── LocalStorage migration ───────────────────────────────
   If the old key exists and the new key does not, copy the
   data across before anything else runs. The old key is
   removed only after the new one is confirmed written.
───────────────────────────────────────────────────────── */
(function migrateStorage() {
  const OLD_KEY = 'oibsip_tasks';
  if (localStorage.getItem(OLD_KEY) !== null &&
      localStorage.getItem(STORAGE_KEY) === null) {
    localStorage.setItem(STORAGE_KEY, localStorage.getItem(OLD_KEY));
    localStorage.removeItem(OLD_KEY);
  }
}());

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
let editingId     = null; // id of the task currently being edited

/* ── Persistence ──────────────────────────────────────── */
function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

/* ── Current date display ─────────────────────────────── */
document.getElementById('current-date').textContent =
  new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

/* ── XSS safety ───────────────────────────────────────── */
function escapeHtml(str) {
  const node = document.createElement('span');
  node.textContent = str;      // textContent assignment escapes HTML entities
  return node.innerHTML;       // read back as safely-escaped string
}

/* ── Add Task ─────────────────────────────────────────── */
function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.focus();
    taskInput.classList.add('shake');
    taskInput.addEventListener('animationend', () => {
      taskInput.classList.remove('shake');
    }, { once: true });
    return;
  }

  tasks.push({ id: Date.now(), text, completed: false });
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

/* ── Edit Task ────────────────────────────────────────── */
function openEditModal(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  editingId       = id;
  editInput.value = task.text;
  modalOverlay.removeAttribute('hidden');
  editInput.focus();
  editInput.select();
}

function closeEditModal() {
  modalOverlay.setAttribute('hidden', '');
  editingId       = null;
  editInput.value = '';
}

function saveEdit() {
  const newText = editInput.value.trim();
  if (!newText) { editInput.focus(); return; }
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

/* ── Status bar ───────────────────────────────────────── */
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

  emptyMsg.classList.toggle('visible', visible.length === 0);

  visible.forEach(task => {
    const li = document.createElement('li');
    li.className  = 'task-item' + (task.completed ? ' completed' : '');
    li.dataset.id = task.id;

    // Custom checkbox
    const checkWrap  = document.createElement('label');
    checkWrap.className = 'task-checkbox-wrap';

    const checkbox = document.createElement('input');
    checkbox.type    = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label',
      `Mark "${escapeHtml(task.text)}" as ${task.completed ? 'incomplete' : 'complete'}`);
    checkbox.addEventListener('change', () => toggleComplete(task.id));

    const customBox = document.createElement('span');
    customBox.className   = 'custom-checkbox';
    customBox.innerHTML   = `<svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden="true">
      <path d="M1.5 5l3 3 6-6" stroke="#001a0d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

    checkWrap.appendChild(checkbox);
    checkWrap.appendChild(customBox);

    // Task text
    const span       = document.createElement('span');
    span.className   = 'task-text';
    span.textContent = task.text;

    // Status badge
    const badge       = document.createElement('span');
    badge.className   = task.completed
      ? 'task-badge task-badge--completed'
      : 'task-badge task-badge--pending';
    badge.textContent = task.completed ? 'Completed' : 'Pending';

    // Action buttons
    const actions     = document.createElement('div');
    actions.className = 'task-actions';

    const editBtn       = document.createElement('button');
    editBtn.className   = 'edit-btn';
    editBtn.textContent = 'Edit';
    editBtn.setAttribute('aria-label', `Edit task: ${task.text}`);
    editBtn.addEventListener('click', () => openEditModal(task.id));

    const deleteBtn       = document.createElement('button');
    deleteBtn.className   = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.setAttribute('aria-label', `Delete task: ${task.text}`);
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

/* ── Event listeners ──────────────────────────────────── */
addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => setFilter(btn.dataset.filter));
});

modalSaveBtn.addEventListener('click', saveEdit);
modalCancelBtn.addEventListener('click', closeEditModal);

editInput.addEventListener('keydown', e => {
  if (e.key === 'Enter')  saveEdit();
  if (e.key === 'Escape') closeEditModal();
});

modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) closeEditModal();
});

/* ── Initial render ───────────────────────────────────── */
render();
