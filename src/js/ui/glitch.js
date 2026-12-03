// glitch.js - Glitch Text Effect on Hover
export function initGlitch() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) return;

  const glitchElements = document.querySelectorAll('.glitch-text');

  glitchElements.forEach(el => {
    // Ensure data-text attribute is set
    if (!el.hasAttribute('data-text')) {
      el.setAttribute('data-text', el.textContent.trim());
    }

    // Add hover listener for more intense glitch
    el.addEventListener('mouseenter', () => {
      el.style.setProperty('--glitch-intensity', '1');
    });

    el.addEventListener('mouseleave', () => {
      el.style.setProperty('--glitch-intensity', '0.3');
    });
  });

  // Periodic random glitch on section titles
  const sectionTitles = document.querySelectorAll('.section-title.glitch-text');
  sectionTitles.forEach((title, index) => {
    setInterval(() => {
      if (Math.random() < 0.02) { // 2% chance per interval
        title.classList.add('glitching');
        setTimeout(() => title.classList.remove('glitching'), 200);
      }
    }, 3000 + index * 500);
  });
}

// CSS for glitching class (injected)
const style = document.createElement('style');
style.textContent = `
  .glitch-text.glitching::before,
  .glitch-text.glitching::after {
    opacity: 1 !important;
    animation-duration: 0.1s !important;
  }
`;
document.head.appendChild(style);