import { gsap } from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';
// headline.js - Scramble + Typewriter Effect
export async function initHeadline() {
  const headlineEl = document.querySelector('.headline-main');
  const subEl = document.querySelector('.headline-sub');

  if (!headlineEl) return null;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const text = headlineEl.getAttribute('data-text') || 'Dr_M';

  if (prefersReducedMotion) {
    headlineEl.textContent = text;
    headlineEl.classList.add('visible');
    return { destroy: () => {} };
  }

  // Load GSAP and TextPlugin
  gsap.registerPlugin(TextPlugin);

  // Scramble characters
  const scrambleChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
  const targetChars = text.split('');

  // Phase 1: Scramble
  function scramblePhase() {
    return new Promise(resolve => {
      let scrambleCount = 0;
      const maxScrambles = 8;

      const interval = setInterval(() => {
        let display = '';
        for (let i = 0; i < targetChars.length; i++) {
          if (i < scrambleCount) {
            display += targetChars[i];
          } else {
            display += scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
          }
        }
        headlineEl.textContent = display;
        scrambleCount++;

        if (scrambleCount > maxScrambles) {
          clearInterval(interval);
          resolve();
        }
      }, 80);
    });
  }

  // Phase 2: Typewriter
  function typewriterPhase() {
    return new Promise(resolve => {
      gsap.to(headlineEl, {
        duration: 1.2,
        text: {
          value: text,
          delimiter: '',
          speed: 0.05
        },
        ease: 'power2.out',
        onComplete: resolve
      });
    });
  }

  // Phase 3: Glow pulse
  function glowPhase() {
    return new Promise(resolve => {
      gsap.to(headlineEl, {
        duration: 1.5,
        textShadow: '0 0 30px #00ffff, 0 0 60px #ffd700',
        ease: 'power2.inOut',
        yoyo: true,
        repeat: 1,
        onComplete: resolve
      });
    });
  }

  // Run sequence
  headlineEl.style.opacity = '1';
  headlineEl.style.transform = 'translateY(0)';
  headlineEl.classList.add('visible');

  await scramblePhase();
  await typewriterPhase();
  await glowPhase();

  // Subtitle fade in
  if (subEl) {
    gsap.to(subEl, {
      duration: 1,
      opacity: 1,
      y: 0,
      ease: 'power2.out'
    });
  }

  return { destroy: () => {} };
}