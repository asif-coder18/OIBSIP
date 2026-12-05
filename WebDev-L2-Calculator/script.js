/**
 * script.js
 * Calculator – Oasis Infobyte Internship | Web Dev Level 2 | Task 1
 *
 * Constraints:
 *   ✔  addEventListener() for every interaction — no inline onclick
 *   ✔  No eval() / no new Function()
 *   ✔  Correct operator precedence: × ÷ before + −
 *   ✔  Full expression accumulated; evaluated only when = is pressed
 *   ✔  Keyboard support (0–9, operators, Enter, Backspace, Escape, %)
 */

'use strict';

/* ─────────────────────────────────────────────────────────
   DOM REFERENCES
───────────────────────────────────────────────────────── */
const expressionEl = document.getElementById('expression');
const resultEl     = document.getElementById('result');
const keypad       = document.querySelector('.keypad');

/* ─────────────────────────────────────────────────────────
   STATE
   
   tokens  : Array of alternating values and operators,
             e.g. ['5', '+', '3', '*', '2']
             Always ends either with a value-token or an operator-token.
   
   current : The number string being typed right now.
             '' means the user has not started typing an operand yet.
   
   justCalc: true right after = was pressed.
   hasError: true when an error is on screen.
───────────────────────────────────────────────────────── */
const state = {
  tokens:       [],     // completed number+operator tokens
  current:      '',     // number currently being typed
  lastResult:   null,   // numeric result of last calculation
  justCalc:     false,
  hasError:     false,
};

/* ─────────────────────────────────────────────────────────
   SAFE EXPRESSION EVALUATOR  (Shunting-Yard)
   Input : array of string tokens, e.g. ['5','+','3','*','2']
   Output: number (11, not 16)
   No eval(), no new Function().
───────────────────────────────────────────────────────── */
const PRECEDENCE = { '+': 1, '-': 1, '*': 2, '/': 2 };

function applyOp(nums, ops) {
  if (nums.length < 2 || ops.length === 0) throw new Error('Invalid expression');
  const b  = nums.pop();
  const a  = nums.pop();
  const op = ops.pop();
  switch (op) {
    case '+': nums.push(a + b); break;
    case '-': nums.push(a - b); break;
    case '*': nums.push(a * b); break;
    case '/':
      if (b === 0) throw new Error('Division by zero');
      nums.push(a / b);
      break;
    default:
      throw new Error('Unknown operator: ' + op);
  }
}

/**
 * Evaluate an array of tokens with correct operator precedence.
 * Tokens alternate: number, operator, number, operator … number
 * Operators must be '+', '-', '*', '/'.
 * @param {string[]} tokens
 * @returns {number}
 */
function evaluateTokens(tokens) {
  if (tokens.length === 0) throw new Error('Empty expression');

  const nums = [];
  const ops  = [];

  for (const token of tokens) {
    if (PRECEDENCE[token] !== undefined) {
      // It's an operator — pop higher/equal precedence first
      while (ops.length && PRECEDENCE[ops[ops.length - 1]] >= PRECEDENCE[token]) {
        applyOp(nums, ops);
      }
      ops.push(token);
    } else {
      // It's a number string
      const n = Number(token);
      if (token === '' || isNaN(n)) throw new Error('Invalid number: ' + token);
      nums.push(n);
    }
  }

  while (ops.length) applyOp(nums, ops);

  if (nums.length !== 1) throw new Error('Invalid expression');
  return nums[0];
}

/**
 * Safe wrapper around evaluateTokens.
 * @param {string[]} tokens
 * @returns {{ result: number|null, error: string|null }}
 */
function safeEvaluate(tokens) {
  try {
    const result = evaluateTokens(tokens);
    if (!isFinite(result)) return { result: null, error: 'Result is undefined' };
    return { result, error: null };
  } catch (err) {
    return { result: null, error: err.message };
  }
}

/* ─────────────────────────────────────────────────────────
   NUMBER FORMATTER
   Removes floating-point rounding noise.
   0.1 + 0.2 → '0.3'  (not '0.30000000000000004')
───────────────────────────────────────────────────────── */
function fmt(n) {
  return parseFloat(n.toPrecision(12)).toString();
}

/* ─────────────────────────────────────────────────────────
   DISPLAY HELPERS
───────────────────────────────────────────────────────── */

/**
 * Convert an operator symbol used internally (+,-,*,/) to its
 * display equivalent (+, −, ×, ÷).
 */
function opSymbol(op) {
  if (op === '*') return '×';
  if (op === '/') return '÷';
  if (op === '-') return '−';
  return op; // '+'
}

/**
 * Build the human-readable expression string from the token array
 * plus whatever is currently being typed.
 * @param {string[]} tokens
 * @param {string}   current  number being typed, may be ''
 * @returns {string}
 */
function buildExprDisplay(tokens, current) {
  const parts = tokens.map(t => PRECEDENCE[t] !== undefined ? opSymbol(t) : t);
  if (current !== '') parts.push(current);
  return parts.join(' ').trim();
}

/** Adjust font size class on the result element. */
function scaleResult(text) {
  resultEl.classList.remove('medium', 'small', 'error');
  if (text === 'Cannot ÷ 0' || text === 'Error' || text.toLowerCase().includes('error')) {
    resultEl.classList.add('error');
  } else if (text.length > 12) {
    resultEl.classList.add('small');
  } else if (text.length > 8) {
    resultEl.classList.add('medium');
  }
}

/** Update both display rows atomically. */
function updateDisplay(exprText, resultText) {
  expressionEl.textContent = exprText || '\u00a0';
  resultEl.textContent     = resultText;
  scaleResult(resultText);
}

/** Highlight the button for operator op; clear all others. */
function highlightOperator(op) {
  document.querySelectorAll('.btn--op').forEach(btn => {
    btn.classList.toggle('is-selected', btn.dataset.value === op);
  });
}
function clearHighlight() {
  document.querySelectorAll('.btn--op').forEach(btn => btn.classList.remove('is-selected'));
}

/* ─────────────────────────────────────────────────────────
   HELPER: last token in state.tokens
───────────────────────────────────────────────────────── */
function lastToken() {
  return state.tokens[state.tokens.length - 1];
}
function lastIsOperator() {
  const t = lastToken();
  return t !== undefined && PRECEDENCE[t] !== undefined;
}

/* ─────────────────────────────────────────────────────────
   ACTION HANDLERS
───────────────────────────────────────────────────────── */

function handleNumber(digit) {
  state.hasError = false;

  if (state.justCalc) {
    // After =, start a completely fresh expression
    state.tokens   = [];
    state.current  = digit;
    state.justCalc = false;
    clearHighlight();
    updateDisplay('', state.current);
    return;
  }

  // Replace a lone '0' with the new digit (no leading zeros)
  if (state.current === '0' && digit !== '.') {
    state.current = digit;
  } else {
    state.current += digit;
  }

  updateDisplay(buildExprDisplay(state.tokens, state.current), state.current);
}

function handleDecimal() {
  if (state.hasError) return;

  if (state.justCalc) {
    state.tokens   = [];
    state.current  = '0.';
    state.justCalc = false;
    updateDisplay('', '0.');
    return;
  }

  // After an operator (current is empty), start a new operand with '0.'
  if (state.current === '') {
    state.current = '0.';
    updateDisplay(buildExprDisplay(state.tokens, state.current), state.current);
    return;
  }

  // Block duplicate decimal point
  if (state.current.includes('.')) return;

  state.current += '.';
  updateDisplay(buildExprDisplay(state.tokens, state.current), state.current);
}

/**
 * handleOperator
 *
 * KEY DESIGN: we do NOT evaluate intermediate results here.
 * We accumulate the full expression so that precedence is preserved
 * and only evaluated when = is pressed.
 *
 * Token array structure:
 *   [ num, op, num, op, num ]   ← always ends with a number after typing
 *   [ num, op, num, op ]        ← ends with operator (waiting for next number)
 */
function handleOperator(op) {
  if (state.hasError) return;

  state.justCalc = false;

  // ── Case 1: operator pressed right after another operator ──
  // Replace the last operator in the token array.
  if (lastIsOperator() && state.current === '') {
    state.tokens[state.tokens.length - 1] = op;
    clearHighlight();
    highlightOperator(op);
    // Result display: show last committed number
    const lastNum = state.tokens[state.tokens.length - 2] ?? '0';
    updateDisplay(buildExprDisplay(state.tokens, ''), lastNum);
    return;
  }

  // ── Case 2: after '=' was pressed, continue from result ──
  // (justCalc is already false here but tokens is empty and current holds result)
  // This is handled naturally by Case 3 below.

  // ── Case 3: commit current number into tokens, then append operator ──
  const numToCommit = state.current !== ''
    ? state.current
    : (state.tokens.length > 0 ? lastToken() : '0');

  // If tokens is empty or last token is an operator, push the number first
  if (state.tokens.length === 0 || lastIsOperator()) {
    state.tokens.push(numToCommit);
  } else {
    // Last token is a number — this means we pressed operator after a number
    // which is the normal case; last token is already that number, so don't push again.
    // But if current was typed, we need to update the last number token.
    if (state.current !== '') {
      // Replace the last number token with the newly typed current
      state.tokens[state.tokens.length - 1] = state.current;
    }
  }

  state.tokens.push(op);
  state.current = '';

  clearHighlight();
  highlightOperator(op);

  // Show the number that was just committed on the result row
  const displayNum = state.tokens[state.tokens.length - 2] ?? '0';
  updateDisplay(buildExprDisplay(state.tokens, ''), displayNum);
}

function handleEquals() {
  if (state.hasError) { handleClear(); return; }

  // Nothing entered at all
  if (state.tokens.length === 0 && state.current === '') return;

  // Only a number was typed, no operator — just display it
  if (state.tokens.length === 0 && state.current !== '') {
    const exprDisp = state.current + ' =';
    updateDisplay(exprDisp, state.current);
    state.lastResult = parseFloat(state.current);
    state.justCalc   = true;
    return;
  }

  // Build final token list: existing tokens + current operand (or '0' if missing)
  const finalTokens = [...state.tokens];
  if (state.current !== '') {
    // If last token is an operator, push current as the right-hand operand
    // If last token is a number, replace it with current (user retyped it)
    if (lastIsOperator()) {
      finalTokens.push(state.current);
    } else {
      finalTokens[finalTokens.length - 1] = state.current;
    }
  } else {
    // current is empty — if expression ends with an operator, append '0'
    if (lastIsOperator()) {
      finalTokens.push('0');
    }
  }

  clearHighlight();

  const { result, error } = safeEvaluate(finalTokens);

  if (error) { showError(error); return; }

  const resultStr = fmt(result);
  const exprDisp  = buildExprDisplay(finalTokens, '') + ' =';

  state.lastResult = result;
  state.tokens     = [];
  state.current    = resultStr;
  state.justCalc   = true;

  updateDisplay(exprDisp, resultStr);
}

function handleBackspace() {
  if (state.hasError)  { handleClear(); return; }
  if (state.justCalc)  { handleClear(); return; }

  if (state.current.length > 1) {
    // Remove last digit of current operand
    state.current = state.current.slice(0, -1);
  } else if (state.current.length === 1) {
    // Current operand becomes empty
    state.current = '';
  } else {
    // current is already empty — remove the last token (operator or number)
    state.tokens.pop();
    clearHighlight();
    // If a new last token is an operator, re-highlight it
    if (lastIsOperator()) highlightOperator(lastToken());
  }

  // Result row: show current if available, else last committed number, else '0'
  let displayNum;
  if (state.current !== '') {
    displayNum = state.current;
  } else if (state.tokens.length > 0 && !lastIsOperator()) {
    displayNum = lastToken();
  } else if (state.lastResult !== null && state.tokens.length > 0) {
    displayNum = fmt(state.lastResult);
  } else {
    displayNum = '0';
  }

  updateDisplay(buildExprDisplay(state.tokens, state.current), displayNum);
}

function handlePercent() {
  if (state.hasError)  return;
  if (state.current === '') return;

  const val = parseFloat(state.current);
  if (isNaN(val)) return;

  state.current = fmt(val / 100);
  updateDisplay(buildExprDisplay(state.tokens, state.current), state.current);
}

function handleClear() {
  state.tokens     = [];
  state.current    = '';
  state.lastResult = null;
  state.justCalc   = false;
  state.hasError   = false;
  clearHighlight();
  updateDisplay('', '0');
}

function showError(msg) {
  state.tokens     = [];
  state.current    = '';
  state.justCalc   = false;
  state.hasError   = true;
  clearHighlight();
  updateDisplay('', msg === 'Division by zero' ? 'Cannot ÷ 0' : 'Error');
}

/* ─────────────────────────────────────────────────────────
   EVENT LISTENERS  –  Keypad (event delegation, no onclick)
───────────────────────────────────────────────────────── */
keypad.addEventListener('click', function (e) {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;

  const { action, value } = btn.dataset;

  switch (action) {
    case 'number':    handleNumber(value);    break;
    case 'decimal':   handleDecimal();        break;
    case 'operator':  handleOperator(value);  break;
    case 'equals':    handleEquals();         break;
    case 'backspace': handleBackspace();      break;
    case 'percent':   handlePercent();        break;
    case 'clear':     handleClear();          break;
  }
});

/* ─────────────────────────────────────────────────────────
   EVENT LISTENERS  –  Keyboard
───────────────────────────────────────────────────────── */
const KEY_MAP = {
  '0': () => handleNumber('0'),
  '1': () => handleNumber('1'),
  '2': () => handleNumber('2'),
  '3': () => handleNumber('3'),
  '4': () => handleNumber('4'),
  '5': () => handleNumber('5'),
  '6': () => handleNumber('6'),
  '7': () => handleNumber('7'),
  '8': () => handleNumber('8'),
  '9': () => handleNumber('9'),
  '.': () => handleDecimal(),
  ',': () => handleDecimal(),
  '+': () => handleOperator('+'),
  '-': () => handleOperator('-'),
  '*': () => handleOperator('*'),
  'x': () => handleOperator('*'),
  'X': () => handleOperator('*'),
  '/': () => handleOperator('/'),
  'Enter':     () => handleEquals(),
  '=':         () => handleEquals(),
  'Backspace': () => handleBackspace(),
  'Delete':    () => handleClear(),
  'Escape':    () => handleClear(),
  '%':         () => handlePercent(),
};

document.addEventListener('keydown', function (e) {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const handler = KEY_MAP[e.key];
  if (handler) {
    e.preventDefault();
    handler();
    flashButton(e.key);
  }
});

/* ─────────────────────────────────────────────────────────
   KEYBOARD VISUAL FLASH
───────────────────────────────────────────────────────── */
function flashButton(key) {
  let selector = null;
  if      (/^\d$/.test(key))             selector = `[data-action="number"][data-value="${key}"]`;
  else if (key === '.' || key === ',')    selector = '[data-action="decimal"]';
  else if (['+','-','*','/'].includes(key)) selector = `[data-action="operator"][data-value="${key}"]`;
  else if (key === 'Enter' || key === '=') selector = '[data-action="equals"]';
  else if (key === 'Backspace')           selector = '[data-action="backspace"]';
  else if (key === 'Escape' || key === 'Delete') selector = '[data-action="clear"]';
  else if (key === '%')                   selector = '[data-action="percent"]';

  if (!selector) return;
  const btn = keypad.querySelector(selector);
  if (!btn) return;
  btn.classList.add('kb-active');
  setTimeout(() => btn.classList.remove('kb-active'), 120);
}

/* Inject kb-active flash style once */
(function () {
  const s = document.createElement('style');
  s.textContent = `.kb-active{filter:brightness(1.4)!important;transform:translateY(1px)!important;}`;
  document.head.appendChild(s);
}());

/* ─────────────────────────────────────────────────────────
   INIT
───────────────────────────────────────────────────────── */
updateDisplay('', '0');
