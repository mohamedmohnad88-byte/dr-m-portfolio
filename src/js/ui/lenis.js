// lenis.js - Smooth Scroll (bundled, synchronous)
import Lenis from 'lenis';

function fallback() {
  return {
    on: () => {}, off: () => {}, raf: () => {},
    scrollTo: (t, o) => {
      if (typeof t === 'string') document.querySelector(t)?.scrollIntoView(o);
      else if (t instanceof Element) t.scrollIntoView(o);
      else window.scrollTo({ top: t, behavior: 'auto' });
    },
    stop: () => {}, start: () => {}, destroy: () => {}
  };
}

export function initLenis() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return fallback();
  try {
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9, smoothWheel: true });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    return lenis;
  } catch (e) {
    return fallback();
  }
}
