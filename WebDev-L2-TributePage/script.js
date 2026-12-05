/**
 * script.js — Tribute Page · Dr. A. P. J. Abdul Kalam
 *
 * Handles:
 *   - Scroll-triggered section reveals (.reveal → .visible)
 *   - Staggered timeline item entrance (.tl-item → .visible)
 */
'use strict';

/* Section reveal — fires once when a section enters the viewport */
const sectionObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      sectionObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.10 });

document.querySelectorAll('.reveal').forEach(el => sectionObs.observe(el));

/* Timeline stagger — adds .visible to each item 75ms apart */
const tlObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.tl-item').forEach((item, i) => {
        setTimeout(() => item.classList.add('visible'), i * 75);
      });
      tlObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.06 });

const tlCard = document.querySelector('.card--purple');
if (tlCard) tlObs.observe(tlCard);
