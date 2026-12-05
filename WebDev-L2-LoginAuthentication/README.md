# Login Authentication

A client-side login and registration system built with HTML, CSS, and JavaScript.

## Pages

| Page | Description |
|---|---|
| `index.html` | Login page |
| `register.html` | Registration page |
| `dashboard.html` | Protected dashboard (redirects to login if not authenticated) |

## Features

- User registration with validation (password match, duplicate email check)
- Login with credential verification
- Session management via `sessionStorage`
- User data persisted in `localStorage`
- Protected dashboard route
- Logout functionality

## How to Run

Open `index.html` in any modern browser.

> ⚠️ **Note:** This is a front-end only demo. Passwords are stored in `localStorage` in plain text, which is not safe for production. A real app should use a backend with hashed passwords and secure sessions.
