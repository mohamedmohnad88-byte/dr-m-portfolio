import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// reveal.js - ScrollTrigger Animations
export function initScrollReveal(lenis) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    // Show all immediately
    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale, .stagger-children > *, .service-card, .work-card, .process-step, .why-item, .contact-card').forEach(el => {
      el.classList.add('visible');
    });
    document.querySelectorAll('.step-marker').forEach(el => {
      el.classList.add('visible');
    });
    return { destroy: () => {} };
  }

  // Load GSAP and ScrollTrigger
  const init = async () => {
    if (!window.gsap || !window.ScrollTrigger) {
      await loadGSAP();
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Sync with Lenis
    if (lenis) {
      lenis.on('scroll', () => ScrollTrigger.update());

      gsap.ticker.lagSmoothing(0);
    }

    // Reveal up animation
    gsap.utils.toArray('.reveal-up, .service-card, .work-card, .why-item, .contact-card').forEach((el, index) => {
      gsap.fromTo(el,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
            onEnter: () => el.classList.add('visible')
          }
        }
      );
    });

    // Reveal left (process steps)
    gsap.utils.toArray('.reveal-left, .process-step').forEach((el, index) => {
      gsap.fromTo(el,
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
            onEnter: () => {
              el.classList.add('visible');
              // Animate step marker
              const marker = el.querySelector('.step-marker');
              if (marker) {
                setTimeout(() => marker.classList.add('visible'), 200);
              }
            }
          }
        }
      );
    });

    // Stagger children (section headers, etc.)
    gsap.utils.toArray('.stagger-children').forEach(container => {
      const children = container.children;
      gsap.fromTo(children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: container,
            start: 'top 85%',
            once: true,
            onEnter: () => container.classList.add('visible')
          }
        }
      );
    });

    // Section headers
    gsap.utils.toArray('.section-header').forEach(header => {
      const tag = header.querySelector('.section-tag');
      const title = header.querySelector('.section-title');

      if (tag) {
        gsap.fromTo(tag,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: header, start: 'top 90%', once: true } }
        );
      }

      if (title) {
        gsap.fromTo(title,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.1, scrollTrigger: { trigger: header, start: 'top 90%', once: true } }
        );
      }
    });

    // Parallax on hero elements
    if (lenis) {
      // This is handled in hero.js via lenis.on('scroll')
    }

    // Refresh ScrollTrigger
    ScrollTrigger.refresh();
  };

  init();

  return { destroy: () => {} };
}

function loadGSAP() {
  window.gsap = gsap;
  window.ScrollTrigger = ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);
  return Promise.resolve();
}
