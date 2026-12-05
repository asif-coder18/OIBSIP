"""
app.py
Login Authentication System
Oasis Infobyte Internship | Web Dev Level 2 | Task 4

Official checklist (9 items):
  1. User registration with username/email and password
  2. Password validation: min 8 characters, at least 1 number
  3. Prevent duplicate username/email registration with error message
  4. User login with username/email and password
  5. Generic error message for incorrect credentials
  6. Protect the dashboard with Flask session
  7. Logout clears session and redirects to login
  8. Hash passwords with Werkzeug — never store plain text
  9. Server-side empty field validation

Routes:
  GET  /           → redirect to /login
  GET  /register   → show registration form
  POST /register   → validate and create account
  GET  /login      → show login form
  POST /login      → validate credentials and start session
  GET  /dashboard  → protected dashboard
  GET  /logout     → clear session and redirect to login
"""

import os
import re
import sqlite3

from flask import (
    Flask, render_template, request,
    redirect, url_for, session, flash, g
)
from werkzeug.security import generate_password_hash, check_password_hash

# ── App setup ──────────────────────────────────────────────
app = Flask(__name__)

# Secret key loaded from environment variable.
# Set SECRET_KEY in your environment before deploying.
# Falls back to a development-only key when not set.
app.secret_key = os.environ.get('SECRET_KEY', 'dev-only-do-not-use-in-production')

# ── Database config ────────────────────────────────────────
DATABASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'users.db')


def get_db():
    """Return a request-scoped database connection."""
    db = getattr(g, '_database', None)
    if db is None:
        db = g._database = sqlite3.connect(DATABASE)
        db.row_factory = sqlite3.Row
    return db


@app.teardown_appcontext
def close_db(exception):
    """Close the database connection after each request."""
    db = getattr(g, '_database', None)
    if db is not None:
        db.close()


def init_db():
    """
    Create the users table if it does not already exist.
    Safe to call multiple times — uses CREATE TABLE IF NOT EXISTS.
    """
    with app.app_context():
        db = get_db()
        db.execute('''
            CREATE TABLE IF NOT EXISTS users (
                id            INTEGER  PRIMARY KEY AUTOINCREMENT,
                username      TEXT     NOT NULL UNIQUE,
                email         TEXT     NOT NULL UNIQUE,
                password_hash TEXT     NOT NULL,
                created_at    DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        ''')
        db.commit()


# ── Ensure DB is initialised before the first request ─────
# This covers both `python app.py` and `flask run`.
_db_initialised = False

@app.before_request
def ensure_db():
    global _db_initialised
    if not _db_initialised:
        init_db()
        _db_initialised = True


# ── Validation helpers ─────────────────────────────────────

def is_valid_email(email: str) -> bool:
    """Basic e-mail format check."""
    return bool(re.match(r'^[^@\s]+@[^@\s]+\.[^@\s]+$', email))


def validate_password(password: str):
    """
    Return an error string if the password fails requirements,
    otherwise return None.
    Official rules: at least 8 characters AND at least 1 digit.
    """
    if len(password) < 8:
        return 'Password must be at least 8 characters long.'
    if not re.search(r'\d', password):
        return 'Password must contain at least one number.'
    return None


# ── Routes ─────────────────────────────────────────────────

@app.route('/')
def index():
    return redirect(url_for('login'))


# ── Register ───────────────────────────────────────────────
@app.route('/register', methods=['GET', 'POST'])
def register():
    if 'user_id' in session:
        return redirect(url_for('dashboard'))

    if request.method == 'POST':
        username = request.form.get('username', '').strip()
        email    = request.form.get('email', '').strip().lower()
        password = request.form.get('password', '')

        # 9. Empty field validation
        if not username or not email or not password:
            flash('All fields are required.', 'error')
            return render_template('register.html')

        # Email format check
        if not is_valid_email(email):
            flash('Please enter a valid email address.', 'error')
            return render_template('register.html')

        # 2. Password validation
        pwd_error = validate_password(password)
        if pwd_error:
            flash(pwd_error, 'error')
            return render_template('register.html')

        # 3. Prevent duplicate username or email
        db = get_db()

        if db.execute(
            'SELECT id FROM users WHERE username = ?', (username,)
        ).fetchone():
            flash('That username is already taken. Please choose another.', 'error')
            return render_template('register.html')

        if db.execute(
            'SELECT id FROM users WHERE email = ?', (email,)
        ).fetchone():
            flash('An account with that email address already exists.', 'error')
            return render_template('register.html')

        # 8. Hash password — never store plain text
        password_hash = generate_password_hash(password)

        # 1. Create the account (parameterized query)
        db.execute(
            'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
            (username, email, password_hash)
        )
        db.commit()

        flash('Account created successfully. You can now log in.', 'success')
        return redirect(url_for('login'))

    return render_template('register.html')


# ── Login ──────────────────────────────────────────────────
@app.route('/login', methods=['GET', 'POST'])
def login():
    if 'user_id' in session:
        return redirect(url_for('dashboard'))

    if request.method == 'POST':
        identifier = request.form.get('identifier', '').strip()
        password   = request.form.get('password', '')

        # 9. Empty field validation
        if not identifier or not password:
            flash('Please enter your username or email and password.', 'error')
            return render_template('login.html')

        # 4. Login with username OR email (parameterized query)
        db   = get_db()
        user = db.execute(
            'SELECT * FROM users WHERE username = ? OR email = ?',
            (identifier, identifier.lower())
        ).fetchone()

        # 5. Generic error — does not reveal which field is wrong
        if user is None or not check_password_hash(user['password_hash'], password):
            flash('Incorrect credentials. Please try again.', 'error')
            return render_template('login.html')

        # 6. Start Flask session
        session.clear()
        session['user_id']  = user['id']
        session['username'] = user['username']

        return redirect(url_for('dashboard'))

    return render_template('login.html')


# ── Dashboard (protected) ──────────────────────────────────
@app.route('/dashboard')
def dashboard():
    # 6. Redirect unauthenticated users to login
    if 'user_id' not in session:
        flash('Please log in to access the dashboard.', 'error')
        return redirect(url_for('login'))

    return render_template('dashboard.html', username=session['username'])


# ── Logout ─────────────────────────────────────────────────
@app.route('/logout')
def logout():
    # 7. Clear session and redirect to login
    session.clear()
    flash('You have been logged out.', 'success')
    return redirect(url_for('login'))


# ── Entry point ────────────────────────────────────────────
if __name__ == '__main__':
    # debug mode is controlled by the FLASK_DEBUG environment variable.
    # Set FLASK_DEBUG=1 for local development; leave unset in production.
    debug = os.environ.get('FLASK_DEBUG', '1') == '1'
    app.run(debug=debug)
