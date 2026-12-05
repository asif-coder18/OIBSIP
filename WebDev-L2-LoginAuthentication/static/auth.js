/**
 * auth.js — Login Authentication
 *
 * Handles UI interactions on the login and register pages.
 * Uses addEventListener — no inline onclick handlers.
 */

'use strict';

/**
 * Toggle a password field between hidden and visible.
 * Updates the eye icon inside the toggle button accordingly.
 * @param {string} fieldId - The id of the <input type="password"> element.
 * @param {HTMLButtonElement} btn - The toggle button element.
 */
function togglePassword(fieldId, btn) {
  const input     = document.getElementById(fieldId);
  const isHidden  = input.type === 'password';
  input.type      = isHidden ? 'text' : 'password';

  const eyeOpen   = btn.querySelector('.eye-open');
  const eyeClosed = btn.querySelector('.eye-closed');

  if (eyeOpen)   eyeOpen.style.display   = isHidden ? 'none' : '';
  if (eyeClosed) eyeClosed.style.display = isHidden ? ''     : 'none';
}

/* Attach toggle handlers to all password toggle buttons on the page */
document.querySelectorAll('.toggle-pw').forEach(btn => {
  btn.addEventListener('click', function () {
    // The button's data-field attribute names the input it controls
    const fieldId = this.dataset.field;
    if (fieldId) togglePassword(fieldId, this);
  });
});
