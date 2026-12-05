// ── Helpers ──────────────────────────────────────────────
function showError(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
}

function hideMsg(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('hidden');
}

function showSuccess(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
}

// ── Register ──────────────────────────────────────────────
function handleRegister(event) {
  event.preventDefault();
  hideMsg('error-msg');
  hideMsg('success-msg');

  const name     = document.getElementById('reg-name').value.trim();
  const email    = document.getElementById('reg-email').value.trim().toLowerCase();
  const password = document.getElementById('reg-password').value;
  const confirm  = document.getElementById('reg-confirm').value;

  if (password !== confirm) {
    showError('error-msg', 'Passwords do not match.');
    return;
  }

  const users = JSON.parse(localStorage.getItem('users') || '[]');
  if (users.find(u => u.email === email)) {
    showError('error-msg', 'An account with this email already exists.');
    return;
  }

  users.push({
    name,
    email,
    password, // Note: plain-text storage is for demo only — never do this in production
    joined: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  });

  localStorage.setItem('users', JSON.stringify(users));
  showSuccess('success-msg', '✅ Account created! Redirecting to login…');

  setTimeout(() => { window.location.href = 'index.html'; }, 1500);
}

// ── Login ─────────────────────────────────────────────────
function handleLogin(event) {
  event.preventDefault();
  hideMsg('error-msg');

  const email    = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;

  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const user  = users.find(u => u.email === email && u.password === password);

  if (!user) {
    showError('error-msg', 'Invalid email or password.');
    return;
  }

  // Store session
  sessionStorage.setItem('currentUser', JSON.stringify({
    name:      user.name,
    email:     user.email,
    joined:    user.joined,
    lastLogin: new Date().toLocaleString()
  }));

  window.location.href = 'dashboard.html';
}

// ── Dashboard ─────────────────────────────────────────────
function initDashboard() {
  const user = JSON.parse(sessionStorage.getItem('currentUser'));

  if (!user) {
    window.location.href = 'index.html';
    return;
  }

  document.getElementById('nav-username').textContent   = user.name;
  document.getElementById('display-name').textContent   = user.name;
  document.getElementById('display-email').textContent  = user.email;
  document.getElementById('display-joined').textContent = user.joined || '—';
  document.getElementById('display-last-login').textContent = user.lastLogin || '—';
}

function handleLogout() {
  sessionStorage.removeItem('currentUser');
  window.location.href = 'index.html';
}

// ── Auto-init ─────────────────────────────────────────────
if (document.querySelector('.dashboard-container')) {
  initDashboard();
}
