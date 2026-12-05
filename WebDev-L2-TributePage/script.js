/**
 * script.js — Tribute Page · Dr. A. P. J. Abdul Kalam
 * Oasis Infobyte Internship | Web Dev Level 2 | Task 2
 */
'use strict';

/* Section reveal */
const sectionObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      sectionObs.unobserve(e.target);
    }
  });
}, { threshold: 0.10 });

document.querySelectorAll('.reveal').forEach(el => sectionObs.observe(el));

/* Staggered timeline items */
const tlObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.tl-item').forEach((item, i) => {
        setTimeout(() => item.classList.add('visible'), i * 75);
      });
      tlObs.unobserve(e.target);
    }
  });
}, { threshold: 0.06 });

const tlCard = document.querySelector('.card--purple');
if (tlCard) tlObs.observe(tlCard);
