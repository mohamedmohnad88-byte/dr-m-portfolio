// hero.js - Hero Section Orchestrator
import { initThreeBackground as initThreeBackgroundAsync } from './three-background.js';
import { initBinaryLens } from './canvas-lens.js';
import { createHoodedFigure } from './hooded-figure.js';
import { initHeadline } from './headline.js';
import { initMagneticCursor } from './magnetic-cursor.js';

// three.js init is async; start it in the background so the page never waits on WebGL
let _threeRef = null;
function initThreeBackgroundSync() {
  const proxy = { setScrollProgress: (p) => _threeRef?.setScrollProgress?.(p), destroy: () => _threeRef?.destroy?.() };
  Promise.resolve(initThreeBackgroundAsync()).then(r => { _threeRef = r; }).catch(e => console.warn('WebGL unavailable', e));
  return proxy;
}

export function initHero(lenis) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Initialize all hero components
  const safe = (fn) => { try { return fn(); } catch (e) { console.warn(e); return null; } };
  const threeBg = safe(() => initThreeBackgroundSync());
  const binaryLens = safe(() => initBinaryLens());
  const hoodedFigure = safe(() => createHoodedFigure()) || {};
  const headline = null;
  safe(() => initHeadline());
  const magneticCursor = safe(() => initMagneticCursor(lenis));

  // Elements
  const hero = document.getElementById('hero');
  const heroHeadline = document.querySelector('.hero-headline');
  const heroMarquee = document.querySelector('.hero-marquee');
  const heroCta = document.querySelector('.hero-cta');
  const scrollIndicator = document.querySelector('.scroll-indicator');

  // Show elements with staggered animation
  if (!prefersReducedMotion) {
    // Hooded figure appears first
    setTimeout(() => {
      hoodedFigure.svg?.classList.add('visible');
      document.getElementById('hooded-figure')?.classList.add('visible');
    }, 200);

    // Binary lens activates
    setTimeout(() => {
      document.getElementById('binary-lens')?.classList.add('active');
    }, 600);

    // Headline
    setTimeout(() => {
      heroHeadline?.classList.add('visible');
    }, 1000);

    // Marquee
    setTimeout(() => {
      heroMarquee?.classList.add('visible');
    }, 1600);

    // CTA
    setTimeout(() => {
      heroCta?.classList.add('visible');
    }, 2000);

    // Scroll indicator
    setTimeout(() => {
      scrollIndicator?.classList.add('visible');
    }, 2500);
  } else {
    // Immediate show for reduced motion
    document.getElementById('hooded-figure')?.classList.add('visible');
    document.getElementById('binary-lens')?.classList.add('active');
    heroHeadline?.classList.add('visible');
    heroMarquee?.classList.add('visible');
    heroCta?.classList.add('visible');
    scrollIndicator?.classList.add('visible');
  }

  // Parallax on scroll (sync with Lenis)
  if (lenis && lenis.on && threeBg) {
    lenis.on('scroll', ({ scroll, limit }) => {
      const progress = Math.min(scroll / limit, 1);
      threeBg.setScrollProgress(progress);
    });
  }

  // Cleanup function
  function destroy() {
    threeBg?.destroy();
    binaryLens?.destroy();
    hoodedFigure?.destroy();
    headline?.destroy();
    magneticCursor?.destroy();
  }

  // Return API
  return {
    threeBg,
    binaryLens,
    hoodedFigure,
    headline,
    magneticCursor,
    destroy
  };
}