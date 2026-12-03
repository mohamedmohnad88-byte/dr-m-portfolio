// main.js - Application Entry Point
import '@fontsource/syne/700.css';
import '@fontsource/syne/800.css';
import '@fontsource/cairo/400.css';
import '@fontsource/cairo/500.css';
import '@fontsource/cairo/700.css';
import '@fontsource/tajawal/700.css';
import '@fontsource/tajawal/800.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import { CONFIG } from '../config.js';
import { initLenis } from './js/ui/lenis.js';
import { initLangToggle } from './js/ui/lang-toggle.js';
import { initMarquee } from './js/ui/marquee.js';
import { initCounters } from './js/ui/counters.js';
import { initGlitch } from './js/ui/glitch.js';
import { initHero } from './js/hero/hero.js';
import { initScrollReveal } from './js/scroll/reveal.js';
import { applyConfig } from './js/utils/config-loader.js';
import { generateWhatsAppLink } from './js/utils/whatsapp.js';

// Apply config to DOM
applyConfig(CONFIG);

// Initialize core systems
let lenis;

async function init() {
  // Initialize Lenis smooth scroll first
  lenis = initLenis();

  // Initialize language toggle
  initLangToggle();

  // Initialize hero (Three.js + Canvas + GSAP)
  try { initHero(lenis); } catch (e) { console.warn(e); }

  // Initialize UI components
  try { initMarquee(CONFIG.skills); } catch (e) { console.warn(e); }
  try { initCounters(); } catch (e) { console.warn(e); }
  try { initGlitch(); } catch (e) { console.warn(e); }

  // Initialize scroll-triggered animations
  try { initScrollReveal(lenis); } catch (e) { console.warn(e); }

  // Initialize WhatsApp buttons
  try { initWhatsAppButtons(); } catch (e) { console.warn(e); }

  // Mark page as loaded
  document.body.classList.add('loaded');

  // Dispatch custom event for other modules
  window.dispatchEvent(new CustomEvent('app:ready', { detail: { lenis, CONFIG } }));
}

// WhatsApp button initialization
function initWhatsAppButtons() {
  const message = document.getElementById('whatsapp-template')?.textContent?.trim() || '';

  const ctaButtons = document.querySelectorAll('[data-whatsapp]');
  ctaButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const url = generateWhatsAppLink(CONFIG.whatsapp, message);
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  });

  // Hero CTA
  const heroCta = document.getElementById('whatsapp-cta');
  if (heroCta) {
    heroCta.addEventListener('click', () => {
      const url = generateWhatsAppLink(CONFIG.whatsapp, message);
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  // Contact CTA
  const contactCta = document.getElementById('contact-whatsapp');
  if (contactCta) {
    contactCta.addEventListener('click', () => {
      const url = generateWhatsAppLink(CONFIG.whatsapp, message);
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }
}

// Wait for DOM
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Export for debugging
window.__APP__ = { CONFIG, getLenis: () => lenis };