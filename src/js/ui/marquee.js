// marquee.js - Infinite Skills Marquee
export function initMarquee(skills) {
  const track = document.getElementById('marquee-track');
  if (!track) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Icons for skills
  const skillIcons = {
    HTML: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7v10l10 5 10-5V7L12 2z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
    CSS: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7v10l10 5 10-5V7L12 2z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
    JavaScript: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7v10l10 5 10-5V7L12 2z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
    default: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6v6H9z"/></svg>`
  };

  // Create items (duplicate for seamless loop)
  const items = [...skills, ...skills];
  track.innerHTML = items.map(skill => {
    const icon = skillIcons[skill] || skillIcons.default;
    return `
      <div class="marquee-item" aria-hidden="true">
        ${icon}
        <span>${skill}</span>
      </div>
    `;
  }).join('');

  // Pause on hover
  const marquee = track.closest('.marquee');
  if (marquee && !prefersReducedMotion) {
    marquee.addEventListener('mouseenter', () => {
      track.style.animationPlayState = 'paused';
    });
    marquee.addEventListener('mouseleave', () => {
      track.style.animationPlayState = 'running';
    });

    // Touch support
    marquee.addEventListener('touchstart', () => {
      track.style.animationPlayState = 'paused';
    }, { passive: true });
    marquee.addEventListener('touchend', () => {
      track.style.animationPlayState = 'running';
    });
  }

  // Hero marquee (separate)
  const heroTrack = document.querySelector('.hero-marquee .marquee-track');
  if (heroTrack) {
    heroTrack.innerHTML = items.map(skill => {
      const icon = skillIcons[skill] || skillIcons.default;
      return `
        <div class="marquee-item" aria-hidden="true">
          ${icon}
          <span>${skill}</span>
        </div>
      `;
    }).join('');

    const heroMarquee = heroTrack.closest('.marquee');
    if (heroMarquee && !prefersReducedMotion) {
      heroMarquee.addEventListener('mouseenter', () => {
        heroTrack.style.animationPlayState = 'paused';
      });
      heroMarquee.addEventListener('mouseleave', () => {
        heroTrack.style.animationPlayState = 'running';
      });
    }
  }
}