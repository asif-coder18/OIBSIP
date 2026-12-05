# 🧮 Calculator

**Oasis Infobyte Internship Program**
Track: Web Development & Designing | Level 2 | Task 1

---

## 📌 Project Overview

A professional, fully responsive Basic Arithmetic Calculator built with pure HTML5, CSS3, and Vanilla JavaScript. Features a modern dark-theme UI, smooth animations, keyboard support, and a hand-written safe expression parser — no `eval()` or `new Function()` used anywhere.

The calculator stores the full expression and evaluates it only when `=` is pressed, ensuring correct operator precedence (`×` and `÷` before `+` and `−`).

---

## 🏢 Internship Information

| Field        | Detail                      |
|--------------|-----------------------------|
| Organisation | Oasis Infobyte              |
| Track        | Web Development & Designing |
| Level        | Level 2                     |
| Task         | Task 1 – Calculator         |
| Folder       | `WebDev-L2-Calculator/`     |

---

## ✨ Features

### Core Arithmetic
- Addition `+`, Subtraction `−`, Multiplication `×`, Division `÷`
- **Correct operator precedence** — `5 + 3 × 2 = 11` (not 16)
- Full expression accumulated and evaluated only on `=` press
- **Decimal** support — prevents duplicate decimal points
- **Percentage** — divides current input by 100
- **Division by zero** — shows `Cannot ÷ 0`
- **Consecutive operators** — pressing a new operator replaces the previous one

### Buttons
- Digits `0–9` and decimal `.`
- Operators: `+`, `−`, `×`, `÷`
- **Equals `=`** — evaluates full expression with correct precedence
- **Clear `C`** — resets everything to `0`
- **Backspace `⌫`** — removes the last typed character or operator

### UI / UX
- Modern **dark theme** with purple accent colour
- **CSS Grid** keypad layout — 4 equal columns
- Dynamic font scaling on the display for long numbers
- Operator **selected-state highlight** while an operator is active
- Smooth hover, click, and active animations on all buttons
- Fully **responsive** — mobile, tablet, and desktop
- ARIA labels on all interactive elements; keyboard focus ring

### Keyboard Support

| Key | Action |
|-----|--------|
| `0–9` | Enter digit |
| `.` `,` | Decimal point |
| `+` `-` `*` `/` | Operator |
| `x` `X` | Multiply |
| `Enter` `=` | Calculate |
| `Backspace` | Delete last character |
| `Escape` `Delete` | Clear all |
| `%` | Percent |

---

## 🛠 Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic markup, ARIA accessibility |
| CSS3 | Custom properties, Grid layout, transitions, responsive |
| Vanilla JavaScript | Shunting-yard parser, state management, event listeners |

> **Constraints met:** No React, no frameworks, no external libraries, no `eval()`, no `new Function()`, no inline `onclick`.

---

## 📁 Project Structure

```
WebDev-L2-Calculator/
│
├── index.html        – Semantic HTML, calculator layout, data-action attributes
├── style.css         – CSS custom properties, Grid, button variants, responsive
├── script.js         – Token-array state, shunting-yard evaluator, keyboard support
├── README.md         – Project documentation
└── screenshots/
    ├── desktop.png   – Desktop view screenshot
    └── mobile.png    – Mobile view screenshot
```

---

## 🚀 How to Run Locally

1. Clone or download the repository.
2. Open the `WebDev-L2-Calculator/` folder.
3. Double-click `index.html` or open it in any modern browser (Chrome, Firefox, Edge, Safari).

No build step, no server, no installation required.

---

## 🧪 Testing Checklist

| # | Test | Input | Expected Output |
|---|------|-------|-----------------|
| 1 | Addition | `10 + 4 =` | `14` |
| 2 | Subtraction | `10 - 4 =` | `6` |
| 3 | Multiplication | `5 × 3 =` | `15` |
| 4 | Division | `20 ÷ 4 =` | `5` |
| 5 | **Precedence** | `5 + 3 × 2 =` | **`11`** |
| 6 | **Precedence** | `10 - 2 × 3 =` | **`4`** |
| 7 | **Left-to-right** | `100 ÷ 5 × 2 =` | **`40`** |
| 8 | Chaining | `10 - 4 + 2 =` | `8` |
| 9 | Decimal | `1.5 + 2.5 =` | `4` |
| 10 | Floating point | `0.1 + 0.2 =` | `0.3` |
| 11 | Percentage | `50 %` | `0.5` |
| 12 | Division by zero | `5 ÷ 0 =` | `Cannot ÷ 0` |
| 13 | Backspace | `123 ⌫` | `12` |
| 14 | Clear | `123 C` | `0` |
| 15 | Operator replace | `5 + × 3 =` | `15` |
| 16 | Duplicate decimal blocked | Type `1 . .` | `1.` only |
| 17 | No `eval()` | Code review | Confirmed absent |
| 18 | No inline `onclick` | Code review | Confirmed absent |
| 19 | CSS Grid layout | Visual check | 4-column grid |
| 20 | Mobile responsive | 375 px viewport | No overflow |

---

## 📸 Screenshots

### Desktop View
![Calculator – Desktop View](./screenshots/desktop.png)

### Mobile View
![Calculator – Mobile View](./screenshots/mobile.png)

---

## 👤 Author

**Asiful Maula Abir**
Oasis Infobyte Web Development Intern

- GitHub: [OIBSIP – Calculator Project](https://github.com/asif-coder18/OIBSIP/tree/main/WebDev-L2-Calculator)
- LinkedIn: [Asiful Maula Abir](https://www.linkedin.com/in/asiful-maula-abir-9b1638346/)
