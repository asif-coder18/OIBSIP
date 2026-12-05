# 🔐 Login Authentication System

**Oasis Infobyte Internship Program**
Track: Web Development & Designing | Level 2 | Task 4

---

## 📌 Project Overview

A complete user authentication web application built with Python, Flask, and SQLite. The system allows users to register an account, log in securely, access a protected dashboard, and log out. Passwords are never stored in plain text — Werkzeug's Scrypt-based hashing is used for all password storage and verification.

---

## 🏢 Internship Information

| Field        | Detail                           |
|--------------|----------------------------------|
| Organisation | Oasis Infobyte                   |
| Track        | Web Development & Designing      |
| Level        | Level 2                          |
| Task         | Task 4 – Login Authentication    |
| Folder       | `WebDev-L2-LoginAuthentication/` |

---

## ✨ Features

### User Registration
- Username, email, and password fields
- Email format validation on the server side
- Password must be at least **8 characters** long and contain **at least 1 number**
- Duplicate username and duplicate email are detected separately with clear error messages
- Passwords are hashed using **Werkzeug (Scrypt)** before being stored — plain-text passwords are never saved

### User Login
- Login with either **username or email** combined with password
- A single generic error message is shown for incorrect credentials — the response does not reveal whether the username or the password was wrong
- Server-side validation rejects empty submissions

### Protected Dashboard
- The dashboard route is protected by **Flask session**
- Unauthenticated users are redirected to the login page automatically
- The logged-in username is displayed on the dashboard

### Logout
- Logging out clears the entire Flask session
- The user is redirected to the login page after logout

### Form Validation
- All form fields are validated on the server side
- Empty submissions are rejected with an appropriate error message before any database query is made

---

## 🛠 Technologies Used

| Technology | Purpose |
|---|---|
| Python 3 | Application language |
| Flask 3.1.3 | Web framework, routing, session management, templating |
| SQLite | Lightweight relational database for user storage |
| Werkzeug ≥ 3.1.0 | Password hashing (Scrypt) and verification |
| Jinja2 | HTML templating (included with Flask) |
| HTML5 | Page structure and forms |
| CSS3 | Styling and responsive layout |

> No JavaScript frameworks, no Bootstrap, no external CSS libraries.

---

## 📁 Project Structure

```
WebDev-L2-LoginAuthentication/
│
├── app.py                  – Flask application, routes, database, validation
├── requirements.txt        – Python dependencies
├── users.db                – SQLite database (auto-generated on first run)
├── README.md               – Project documentation
│
├── templates/
│   ├── login.html          – Login page
│   ├── register.html       – Registration page
│   └── dashboard.html      – Protected dashboard page
│
└── static/
    └── style.css           – Stylesheet for all pages
```

> `users.db` is **not** committed to the repository. It is created automatically the first time the application handles a request.

---

## ⚙️ Installation and Setup

### Prerequisites
- Python 3.9 or higher installed
- `pip` available in your terminal

### Step 1 — Clone or download the repository

```powershell
git clone https://github.com/asif-coder18/OIBSIP.git
cd OIBSIP\WebDev-L2-LoginAuthentication
```

### Step 2 — Create a virtual environment (recommended)

```powershell
python -m venv venv
venv\Scripts\Activate.ps1
```

### Step 3 — Install dependencies

```powershell
pip install -r requirements.txt
```

---

## 🚀 How to Run the Application

```powershell
python app.py
```

Then open your browser and go to:

```
http://127.0.0.1:5000
```

The application redirects the root URL to the login page automatically.

### Optional — Set environment variables before running

```powershell
# Use a strong secret key (required for production)
$env:SECRET_KEY = "your-strong-random-secret-key"

# Disable debug mode for production
$env:FLASK_DEBUG = "0"

python app.py
```

> If `SECRET_KEY` is not set, the application uses a development fallback key. **Always set a real secret key before deploying.**

---

## 🗺 Application Routes

| Method | Route | Description | Access |
|--------|-------|-------------|--------|
| GET | `/` | Redirects to `/login` | Public |
| GET | `/register` | Show registration form | Public |
| POST | `/register` | Process registration | Public |
| GET | `/login` | Show login form | Public |
| POST | `/login` | Process login, start session | Public |
| GET | `/dashboard` | Protected user dashboard | Authenticated only |
| GET | `/logout` | Clear session, redirect to login | Public |

---

## 🔒 Security Implementation

| Measure | Detail |
|---|---|
| Password hashing | `werkzeug.security.generate_password_hash` (Scrypt algorithm) |
| Password verification | `werkzeug.security.check_password_hash` |
| Plain-text passwords | Never stored — only the hash is saved in the database |
| SQL injection prevention | All database queries use parameterised statements (`?` placeholders) |
| Session protection | Flask session stores only `user_id` and `username` — never the password |
| Session clearing | `session.clear()` on logout removes all session data |
| Secret key | Loaded from `SECRET_KEY` environment variable; hardcoded fallback is for development only |
| Generic login error | A single message is shown for wrong credentials — does not reveal which field failed |
| Database initialisation | `CREATE TABLE IF NOT EXISTS` runs before the first request; safe to restart repeatedly |

---

## 🧪 Testing Checklist

| # | Test | Expected Result |
|---|---|---|
| 1 | Register with valid data | Account created, redirected to login |
| 2 | Register with empty fields | Error: all fields required |
| 3 | Register with invalid email | Error: valid email required |
| 4 | Register with password < 8 chars | Error: minimum 8 characters |
| 5 | Register with no digit in password | Error: at least one number required |
| 6 | Register with duplicate username | Error: username already taken |
| 7 | Register with duplicate email | Error: email already exists |
| 8 | Login with correct credentials | Session started, redirected to dashboard |
| 9 | Login with wrong password | Error: incorrect credentials (generic) |
| 10 | Login with unknown username | Error: incorrect credentials (generic) |
| 11 | Login with empty fields | Error: fields required |
| 12 | Access `/dashboard` without login | Redirected to login |
| 13 | Logout | Session cleared, redirected to login |

---

## 👤 Author

**Asiful Maula Abir**
Oasis Infobyte Web Development Intern

- GitHub: [github.com/asif-coder18/OIBSIP](https://github.com/asif-coder18/OIBSIP/tree/main/WebDev-L2-LoginAuthentication)
- LinkedIn: [Asiful Maula Abir](https://www.linkedin.com/in/asiful-maula-abir-9b1638346/)
