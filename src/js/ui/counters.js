import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// counters.js - Animated Counters
export function initCounters() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) return;

  // Wait for GSAP
  const init = () => {
    if (!window.gsap || !window.ScrollTrigger) {
      setTimeout(init, 100);
      return;
    }

    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    counters.forEach(counter => {
      const target = parseFloat(counter.getAttribute('data-counter')) || 0;
      const duration = parseFloat(counter.getAttribute('data-duration')) || 2;
      const decimals = counter.hasAttribute('data-decimals');
      const suffix = counter.getAttribute('data-suffix') || '';

      gsap.fromTo(counter, {
        innerHTML: 0
      }, {
        innerHTML: target,
        duration: duration,
        ease: 'power2.out',
        snap: { innerHTML: decimals ? 0.1 : 1 },
        scrollTrigger: {
          trigger: counter,
          start: 'top 85%',
          once: true,
          onUpdate: self => {
            counter.textContent = Math.round(counter.innerHTML) + suffix;
          },
          onComplete: () => {
            counter.textContent = target + suffix;
          }
        }
      });
    });
  };

  // Load GSAP if not present
  if (!window.gsap) {
    loadGSAP().then(init);
  } else {
    init();
  }
}

function loadGSAP() {
  window.gsap = gsap;
  window.ScrollTrigger = ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);
  return Promise.resolve();
}
