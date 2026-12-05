/**
 * script.js — Dr. A. P. J. Abdul Kalam Biography Flipbook
 *
 * Handles:
 *  - Two-page spread navigation (forward / backward)
 *  - 3D CSS page-flip animation
 *  - Keyboard arrow key support
 *  - Touch swipe support
 *  - Table of Contents navigation
 *  - Page indicator updates
 */

'use strict';

/* ── DOM References ───────────────────────────────────── */
const book          = document.getElementById('book');
const prevBtn       = document.getElementById('prevBtn');
const nextBtn       = document.getElementById('nextBtn');
const pageIndicator = document.getElementById('pageIndicator');
const flipLayer     = document.getElementById('flipLayer');
const flipPage      = document.getElementById('flipPage');
const tocBtn        = document.getElementById('tocBtn');
const tocPanel      = document.getElementById('tocPanel');
const tocClose      = document.getElementById('tocClose');
const tocBackdrop   = document.getElementById('tocBackdrop');

/* ── State ────────────────────────────────────────────── */
const spreads     = Array.from(book.querySelectorAll('.spread'));
const totalSpreads = spreads.length;   // 0 = cover, 1-6 = content
let   current     = 0;                 // current spread index
let   isAnimating = false;

/* ── Spread labels ────────────────────────────────────── */
const spreadLabels = [
  'Cover',
  'Spread 1 of 6 — Introduction',
  'Spread 2 of 6 — Early Life',
  'Spread 3 of 6 — Scientific Career',
  'Spread 4 of 6 — Achievements',
  'Spread 5 of 6 — Presidency',
  'Spread 6 of 6 — Legacy',
];

/* ── Show a specific spread instantly (no animation) ──── */
function showSpread(index) {
  spreads.forEach((s, i) => {
    if (i === index) {
      s.removeAttribute('hidden');
      s.classList.add('active');
    } else {
      s.setAttribute('hidden', '');
      s.classList.remove('active');
    }
  });
  current = index;
  updateControls();
}

/* ── Update nav buttons + indicator ──────────────────── */
function updateControls() {
  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === totalSpreads - 1;
  pageIndicator.textContent = spreadLabels[current] || `Page ${current}`;
}

/* ── Page-flip animation ──────────────────────────────── */
function flipTo(targetIndex, direction) {
  if (isAnimating) return;
  if (targetIndex < 0 || targetIndex >= totalSpreads) return;

  isAnimating = true;

  /* Style the flip page to look like the page being turned */
  flipPage.style.display = 'block';
  flipPage.style.background = getComputedStyle(document.documentElement)
    .getPropertyValue('--ivory').trim() || '#F5F0E6';
  flipPage.style.boxShadow = direction === 'forward'
    ? '4px 0 12px rgba(0,0,0,0.25)'
    : '-4px 0 12px rgba(0,0,0,0.25)';

  /* Pick animation class */
  flipPage.className = 'flip-page';
  flipPage.classList.add(direction === 'forward' ? 'flip-forward' : 'flip-backward');

  /* Halfway through, swap the spreads so the destination is revealed */
  const half = parseFloat(
    getComputedStyle(document.documentElement)
      .getPropertyValue('--flip-dur') || '700ms'
  ) / 2;

  setTimeout(() => {
    showSpread(targetIndex);
  }, half);

  /* Clean up after animation */
  flipPage.addEventListener('animationend', () => {
    flipPage.className  = 'flip-page';
    flipPage.style.display = 'none';
    isAnimating = false;
  }, { once: true });
}

/* ── Navigation actions ───────────────────────────────── */
function goNext() { flipTo(current + 1, 'forward'); }
function goPrev() { flipTo(current - 1, 'backward'); }

nextBtn.addEventListener('click', goNext);
prevBtn.addEventListener('click', goPrev);

/* ── Keyboard support ─────────────────────────────────── */
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); goNext(); }
  if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   { e.preventDefault(); goPrev(); }
});

/* ── Touch swipe support ──────────────────────────────── */
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;

  /* Require a horizontal swipe larger than 50px and more horizontal than vertical */
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
    if (dx < 0) goNext(); else goPrev();
  }
}, { passive: true });

/* ── Page corner click areas ──────────────────────────── */
/* Add invisible corner-click zones to both pages */
spreads.forEach(spread => {
  const rightPage = spread.querySelector('.page--right');
  const leftPage  = spread.querySelector('.page--left');

  if (rightPage) {
    const zone = document.createElement('button');
    zone.className = 'corner-zone corner-zone--right';
    zone.setAttribute('aria-label', 'Next page');
    zone.addEventListener('click', goNext);
    rightPage.appendChild(zone);
  }

  if (leftPage) {
    const zone = document.createElement('button');
    zone.className = 'corner-zone corner-zone--left';
    zone.setAttribute('aria-label', 'Previous page');
    zone.addEventListener('click', goPrev);
    leftPage.appendChild(zone);
  }
});

/* Inject corner zone styles */
(function () {
  const s = document.createElement('style');
  s.textContent = `
    .corner-zone {
      position: absolute;
      bottom: 0;
      width: 60px; height: 60px;
      background: transparent;
      border: none;
      cursor: pointer;
      z-index: 5;
    }
    .corner-zone--right { right: 0; border-radius: 0 0 4px 0; }
    .corner-zone--left  { left:  0; border-radius: 0 0 0 4px; }
    .corner-zone:hover::after {
      content: '';
      position: absolute;
      inset: 0;
      background: rgba(214,168,75,0.08);
      border-radius: inherit;
    }
  `;
  document.head.appendChild(s);
}());

/* ── Table of Contents ────────────────────────────────── */
function openToc() {
  tocPanel.removeAttribute('hidden');
  tocBackdrop.removeAttribute('hidden');
  tocClose.focus();
}
function closeToc() {
  tocPanel.setAttribute('hidden', '');
  tocBackdrop.setAttribute('hidden', '');
  tocBtn.focus();
}

tocBtn.addEventListener('click', openToc);
tocClose.addEventListener('click', closeToc);
tocBackdrop.addEventListener('click', closeToc);

document.querySelectorAll('.toc-item').forEach(item => {
  item.addEventListener('click', () => {
    const target = parseInt(item.dataset.spread, 10);
    closeToc();
    showSpread(target);   // jump directly, no flip animation for ToC
  });
});

/* Close ToC on Escape */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !tocPanel.hasAttribute('hidden')) closeToc();
});

/* ── Initialise ───────────────────────────────────────── */
showSpread(0);
