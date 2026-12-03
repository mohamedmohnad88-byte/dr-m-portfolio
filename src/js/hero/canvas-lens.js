// canvas-lens.js - Binary Reveal Lens Canvas
export function initBinaryLens() {
  const canvas = document.getElementById('binary-lens');
  if (!canvas) return null;

  const ctx = canvas.getContext('2d');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Lens properties
  const lens = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    targetX: window.innerWidth / 2,
    targetY: window.innerHeight / 2,
    radius: Math.min(window.innerWidth, window.innerHeight) * 0.25,
    minRadius: 120,
    maxRadius: 300,
    easing: 0.15,
    active: false,
    isTouch: false,
    autoMove: true,
    autoAngle: 0,
    autoSpeed: 0.0003
  };

  // Binary stream particles
  const streams = [];
  const maxStreams = 120;
  const chars = '01';

  // Resize handler
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';

    lens.radius = Math.min(window.innerWidth, window.innerHeight) * 0.25;
    lens.radius = Math.max(lens.minRadius, Math.min(lens.maxRadius, lens.radius));
  }

  window.addEventListener('resize', resize);
  resize();

  // Mouse/Touch tracking
  function onPointerMove(e) {
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    lens.targetX = clientX;
    lens.targetY = clientY;
    lens.isTouch = !!e.touches;
    lens.autoMove = false;
    lens.active = true;

    canvas.classList.add('active');
  }

  function onPointerLeave() {
    lens.active = false;
    lens.autoMove = true;
    canvas.classList.remove('active');
  }

  window.addEventListener('mousemove', onPointerMove);
  window.addEventListener('touchmove', onPointerMove, { passive: true });
  window.addEventListener('mouseleave', onPointerLeave);
  window.addEventListener('touchend', onPointerLeave);

  // Create binary stream
  function createStream() {
    const angle = Math.random() * Math.PI * 2;
    const distance = lens.radius * (0.3 + Math.random() * 0.7);
    const startX = lens.x + Math.cos(angle) * distance;
    const startY = lens.y + Math.sin(angle) * distance;

    return {
      x: startX,
      y: startY,
      angle: angle + Math.PI, // Flow toward center
      speed: 0.5 + Math.random() * 1.5,
      length: 10 + Math.random() * 30,
      chars: Array.from({ length: 10 + Math.random() * 30 }, () => chars[Math.floor(Math.random() * 2)]),
      life: 1,
      decay: 0.005 + Math.random() * 0.01,
      fontSize: 10 + Math.random() * 6,
      color: Math.random() > 0.5 ? '#00ffff' : '#ffd700'
    };
  }

  // Initialize streams
  for (let i = 0; i < maxStreams; i++) {
    streams.push(createStream());
  }

  // Animation loop
  let animationId;
  let lastTime = 0;

  function animate(time) {
    if (prefersReducedMotion) return;

    animationId = requestAnimationFrame(animate);
    const dt = Math.min(time - lastTime, 50);
    lastTime = time;

    // Smooth follow
    lens.x += (lens.targetX - lens.x) * lens.easing;
    lens.y += (lens.targetY - lens.y) * lens.easing;

    // Auto move when idle
    if (lens.autoMove && !lens.isTouch) {
      lens.autoAngle += lens.autoSpeed * dt;
      const autoRadius = Math.min(window.innerWidth, window.innerHeight) * 0.3;
      lens.targetX = window.innerWidth / 2 + Math.cos(lens.autoAngle) * autoRadius;
      lens.targetY = window.innerHeight / 2 + Math.sin(lens.autoAngle) * autoRadius * 0.5;
    }

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw streams
    ctx.font = `${lens.radius * 0.07}px 'JetBrains Mono', monospace`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';

    for (let i = streams.length - 1; i >= 0; i--) {
      const stream = streams[i];

      // Update position - flow around lens center
      const dx = lens.x - stream.x;
      const dy = lens.y - stream.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > 5) {
        stream.x += (dx / dist) * stream.speed;
        stream.y += (dy / dist) * stream.speed;
      }

      // Draw characters along the stream
      for (let j = 0; j < stream.chars.length; j++) {
        const charX = stream.x - Math.cos(stream.angle) * j * (stream.fontSize * 0.9);
        const charY = stream.y - Math.sin(stream.angle) * j * (stream.fontSize * 0.9);

        // Calculate distance from lens center
        const lensDx = charX - lens.x;
        const lensDy = charY - lens.y;
        const lensDist = Math.sqrt(lensDx * lensDx + lensDy * lensDy);

        // Fade out at lens edge
        const fade = Math.max(0, 1 - lensDist / lens.radius);
        const alpha = fade * stream.life * 0.8;

        if (alpha > 0.02) {
          ctx.globalAlpha = alpha;
          ctx.fillStyle = stream.color;
          ctx.fillText(stream.chars[j], charX, charY);
        }
      }

      // Decay life
      stream.life -= stream.decay;

      // Respawn if dead or too far
      if (stream.life <= 0 || dist > lens.radius * 2) {
        streams[i] = createStream();
      }
    }

    ctx.globalAlpha = 1;
  }

  animate(0);

  // Public API
  function setPosition(x, y) {
    lens.targetX = x;
    lens.targetY = y;
  }

  function setActive(active) {
    lens.active = active;
    if (active) canvas.classList.add('active');
    else canvas.classList.remove('active');
  }

  function destroy() {
    cancelAnimationFrame(animationId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('mousemove', onPointerMove);
    window.removeEventListener('touchmove', onPointerMove);
    window.removeEventListener('mouseleave', onPointerLeave);
    window.removeEventListener('touchend', onPointerLeave);
  }

  return {
    setPosition,
    setActive,
    destroy,
    getLens: () => ({ ...lens })
  };
}