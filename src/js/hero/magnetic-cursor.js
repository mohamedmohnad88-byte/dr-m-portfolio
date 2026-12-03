// magnetic-cursor.js - Custom Magnetic Cursor
export function initMagneticCursor(lenis) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  if (prefersReducedMotion || isTouch) {
    // Hide cursor on touch devices or reduced motion
    const cursor = document.getElementById('custom-cursor');
    if (cursor) cursor.style.display = 'none';
    return { destroy: () => {} };
  }

  const cursor = document.getElementById('custom-cursor');
  const ring = cursor?.querySelector('.cursor-ring');
  const dot = cursor?.querySelector('.cursor-dot');

  if (!cursor || !ring || !dot) return { destroy: () => {} };

  // Magnetic elements
  const magneticElements = document.querySelectorAll('[data-magnetic]');
  let currentMagnetic = null;
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let cursorX = mouseX;
  let cursorY = mouseY;
  let isVisible = false;

  // Show cursor on mouse move
  function onMouseMove(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!isVisible) {
      isVisible = true;
      cursor.classList.add('visible');
    }
  }

  // Hide cursor on mouse leave
  function onMouseLeave() {
    isVisible = false;
    cursor.classList.remove('visible');
  }

  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('mouseleave', onMouseLeave);

  // Magnetic elements hover
  magneticElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      currentMagnetic = el;
      cursor.classList.add('hover');
    });

    el.addEventListener('mouseleave', () => {
      currentMagnetic = null;
      cursor.classList.remove('hover');
    });

    // Magnetic pull effect
    el.addEventListener('mousemove', (e) => {
      if (!currentMagnetic || currentMagnetic !== el) return;

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) * 0.3;
      const deltaY = (e.clientY - centerY) * 0.3;

      // Apply magnetic pull to element (subtle)
      el.style.transform = `translate(${deltaX * 0.15}px, ${deltaY * 0.15}px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });

  // Click animation
  window.addEventListener('mousedown', () => {
    cursor.classList.add('click');
  });

  window.addEventListener('mouseup', () => {
    cursor.classList.remove('click');
  });

  // Animation loop
  let animationId;

  function animate() {
    // Smooth follow with lerp
    const lerp = 0.2;
    cursorX += (mouseX - cursorX) * lerp;
    cursorY += (mouseY - cursorY) * lerp;

    // Apply transform
    cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%, -50%)`;

    animationId = requestAnimationFrame(animate);
  }

  animate();

  // Sync with Lenis scroll
  let scrollY = 0;
  if (lenis) {
    lenis.on('scroll', ({ scroll }) => {
      scrollY = scroll;
    });
  }

  // Cleanup
  function destroy() {
    cancelAnimationFrame(animationId);
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('mouseleave', onMouseLeave);
    window.removeEventListener('mousedown', () => cursor.classList.add('click'));
    window.removeEventListener('mouseup', () => cursor.classList.remove('click'));

    magneticElements.forEach(el => {
      el.style.transform = '';
    });

    cursor.classList.remove('visible', 'hover', 'click');
  }

  return { destroy };
}