# ✅ To-Do Web App

**Oasis Infobyte Internship Program**
Track: Web Development & Designing | Level 2 | Task 3

---

## 📌 Project Overview

A clean, responsive To-Do Web App built with pure HTML5, CSS3, and Vanilla JavaScript. Supports adding, editing, deleting, and completing tasks, with filter views for pending and completed items. All data persists in `localStorage` so tasks survive page refreshes.

---

## 🏢 Internship Information

| Field        | Detail                      |
|--------------|-----------------------------|
| Organisation | Oasis Infobyte              |
| Track        | Web Development & Designing |
| Level        | Level 2                     |
| Task         | Task 3 – To-Do Web App      |
| Folder       | `WebDev-L2-ToDoApp/`        |

---

## ✨ Required Features

| Feature | Status |
|---|---|
| Add Task | ✅ |
| Edit Task | ✅ |
| Delete Task | ✅ |
| Mark Task as Complete | ✅ |
| Show Pending and Completed Status | ✅ |

---

## 🛠 Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic structure, ARIA accessibility |
| CSS3 | Custom properties, Flexbox, responsive layout |
| Vanilla JavaScript | DOM manipulation, localStorage, event listeners |

> No React, no Vue, no Bootstrap, no Tailwind, no external libraries.

---

## 📁 Project Structure

```
WebDev-L2-ToDoApp/
│
├── index.html   – Semantic HTML, task list UI, edit modal
├── style.css    – CSS custom properties, responsive layout, modal styles
├── script.js    – Task logic, event listeners, localStorage, render engine
├── README.md    – Project documentation
└── screenshots/
    ├── desktop.png   – Desktop view screenshot
    └── mobile.png    – Mobile view screenshot
```

---

## 📸 Screenshots

### Desktop View
![To-Do App – Desktop View](./screenshots/desktop.png)

### Mobile View
![To-Do App – Mobile View](./screenshots/mobile.png)

---

## 🚀 How to Run Locally

1. Clone or download the repository.
2. Open the `WebDev-L2-ToDoApp/` folder.
3. Double-click `index.html` or open it in any modern browser (Chrome, Firefox, Edge, Safari).

No build step, no server, no installation required.

---

## 🧑‍💻 How to Use

| Action | How |
|---|---|
| **Add a task** | Type in the input field → press **Add** or hit **Enter** |
| **Complete a task** | Click the **checkbox** next to the task |
| **Edit a task** | Click the **Edit** button → edit in modal → click **Save** |
| **Delete a task** | Click the **Delete** button |
| **Filter tasks** | Click **All**, **Pending**, or **Completed** |

---

## 🧪 Testing Checklist

| # | Action | How to Test | Expected Result |
|---|---|---|---|
| 1 | Add task | Type text → click Add | Task appears in list |
| 2 | Add empty task | Click Add with empty input | Input shakes, no task added |
| 3 | Complete task | Click checkbox | Task gets strikethrough |
| 4 | Uncomplete task | Click checkbox again | Strikethrough removed |
| 5 | Edit task | Click **Edit** → change text → Save | Task text updates |
| 6 | Cancel edit | Click **Edit** → click Cancel | No changes made |
| 7 | Delete task | Click **Delete** | Task removed from list |
| 8 | Filter Pending | Click Pending | Only incomplete tasks shown |
| 9 | Filter Completed | Click Completed | Only completed tasks shown |
| 10 | Filter All | Click All | All tasks shown |
| 11 | Status bar | Add and complete tasks | Counts update correctly |
| 12 | Persistence | Refresh page | Tasks still present |

---

## 👤 Author

**Asiful Maula Abir**
Oasis Infobyte Web Development Intern

- GitHub: [OIBSIP – To-Do App](https://github.com/asif-coder18/OIBSIP/tree/main/WebDev-L2-ToDoApp)
- LinkedIn: [Asiful Maula Abir](https://www.linkedin.com/in/asiful-maula-abir-9b1638346/)
