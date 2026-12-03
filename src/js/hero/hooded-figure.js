// hooded-figure.js - Original faceless man in a suit: head and shoulders, deep shadow, faint rim light.
// (Export name kept for compatibility with hero.js.)
const SVG = `
<svg viewBox="0 0 400 560" preserveAspectRatio="xMidYMax meet" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="lightX" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="0">
      <stop offset="0" stop-color="#050507"/>
      <stop offset="0.55" stop-color="#0a0b0f"/>
      <stop offset="1" stop-color="#171a21"/>
    </linearGradient>
    <linearGradient id="jacket" gradientUnits="userSpaceOnUse" x1="0" y1="330" x2="400" y2="560">
      <stop offset="0" stop-color="#050608"/>
      <stop offset="0.6" stop-color="#0b0d11"/>
      <stop offset="1" stop-color="#14171d"/>
    </linearGradient>
    <linearGradient id="shirt" gradientUnits="userSpaceOnUse" x1="150" y1="300" x2="250" y2="380">
      <stop offset="0" stop-color="#4a4d55"/>
      <stop offset="1" stop-color="#b9bcc4"/>
    </linearGradient>
    <linearGradient id="tie" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#050506"/>
      <stop offset="0.7" stop-color="#101216"/>
      <stop offset="1" stop-color="#1d2026"/>
    </linearGradient>
    <linearGradient id="rim" gradientUnits="userSpaceOnUse" x1="240" y1="60" x2="300" y2="360">
      <stop offset="0" stop-color="#ffd27a" stop-opacity="0.85"/>
      <stop offset="0.5" stop-color="#6fe8ff" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#ffd27a" stop-opacity="0.25"/>
    </linearGradient>
    <radialGradient id="headShade" cx="0.62" cy="0.3" r="0.75">
      <stop offset="0" stop-color="#14161b"/>
      <stop offset="0.55" stop-color="#07080a"/>
      <stop offset="1" stop-color="#020203"/>
    </radialGradient>
    <radialGradient id="backGlow" cx="0.5" cy="0.38" r="0.55">
      <stop offset="0" stop-color="#ffcf70" stop-opacity="0.16"/>
      <stop offset="0.5" stop-color="#4fd8ff" stop-opacity="0.05"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="fadeMask" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff"/>
      <stop offset="0.72" stop-color="#fff"/>
      <stop offset="1" stop-color="#000"/>
    </linearGradient>
    <linearGradient id="fadeXg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000"/><stop offset="0.12" stop-color="#fff"/><stop offset="0.88" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
    <mask id="fade"><rect width="400" height="560" fill="url(#fadeMask)"/></mask>
    <mask id="fadeX"><rect width="400" height="560" fill="url(#fadeXg)"/></mask>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.4"/></filter>
    <filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
    <filter id="fog" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="22"/></filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0"/>
    </filter>
    <clipPath id="body">
      <path d="M0 560 L0 450 C6 400 55 372 112 350 L162 322 L200 346 L238 322 L288 350 C345 372 394 400 400 450 L400 560 Z"/>
      <path d="M169 222 C172 262 168 285 158 312 L242 312 C232 285 228 262 231 222 Z"/>
      <path d="M200 60 C150 60 137 98 137 140 C137 172 147 205 167 226 C181 240 219 240 233 226 C253 205 263 172 263 140 C263 98 250 60 200 60 Z"/>
    </clipPath>
  </defs>

  <ellipse cx="200" cy="230" rx="230" ry="250" fill="url(#backGlow)"/>

  <g mask="url(#fadeX)"><g mask="url(#fade)">
    <!-- jacket -->
    <path d="M0 560 L0 450 C6 400 55 372 112 350 L162 322 L200 346 L238 322 L288 350 C345 372 394 400 400 450 L400 560 Z" fill="url(#jacket)"/>
    <!-- neck -->
    <path d="M169 222 C172 262 168 285 158 312 L242 312 C232 285 228 262 231 222 Z" fill="url(#lightX)"/>
    <path d="M172 262 C186 282 214 282 228 262 L230 232 C214 252 186 252 170 232 Z" fill="#000" opacity="0.55" filter="url(#soft)"/>
    <!-- shirt V -->
    <path d="M158 310 L200 346 L242 310 L222 450 L200 470 L178 450 Z" fill="url(#shirt)" opacity="0.85"/>
    <!-- collar wings -->
    <path d="M160 296 L200 344 L180 372 L146 326 Z" fill="url(#shirt)" opacity="0.8"/>
    <path d="M240 296 L254 326 L220 372 L200 344 Z" fill="url(#shirt)"/>
    <path d="M200 344 L220 372" stroke="#e8eaee" stroke-opacity="0.35" stroke-width="1" filter="url(#soft)"/>
    <!-- lapels -->
    <path d="M112 350 L160 322 L200 440 L176 560 L100 560 Z" fill="#000" opacity="0.28"/>
    <path d="M288 350 L240 322 L200 440 L224 560 L300 560 Z" fill="#1a1d24" opacity="0.35"/>
    <path d="M160 322 L192 430 L176 560" fill="none" stroke="#fff" stroke-opacity="0.05" stroke-width="1.2"/>
    <path d="M240 322 L208 430 L224 560" fill="none" stroke="#fff" stroke-opacity="0.12" stroke-width="1.2"/>
    <!-- tie -->
    <path d="M188 346 L212 346 L216 364 L200 372 L184 364 Z" fill="url(#tie)"/>
    <path d="M185 368 L215 368 L226 510 L200 535 L174 510 Z" fill="url(#tie)"/>
    <path d="M214 370 L224 508" stroke="#fff" stroke-opacity="0.12" stroke-width="1"/>
    <g transform="translate(-16 0) scale(1.08 1)"><!-- ears -->
    <ellipse cx="136" cy="160" rx="9" ry="19" fill="#07080a"/>
    <ellipse cx="264" cy="160" rx="9" ry="19" fill="#11131a"/>
    <!-- head -->
    <path d="M200 60 C150 60 137 98 137 140 C137 172 147 205 167 226 C181 240 219 240 233 226 C253 205 263 172 263 140 C263 98 250 60 200 60 Z" fill="url(#headShade)"/>
    <!-- hair mass (darker top) -->
    <path d="M140 118 C138 78 160 58 200 58 C242 58 262 80 260 118 C250 92 228 82 200 82 C172 82 150 92 140 118 Z" fill="#020203"/>
    </g><!-- rim light -->
    <g fill="none" stroke="url(#rim)" stroke-linecap="round">
      <g transform="translate(-16 0) scale(1.08 1)"><path d="M232 64 C255 76 265 108 263 146 C262 178 252 208 234 226" stroke-width="2.4" filter="url(#glow)" opacity="0.7"/>
      <path d="M232 64 C255 76 265 108 263 146 C262 178 252 208 234 226" stroke-width="1" opacity="0.8"/></g>
      <path d="M288 350 C345 372 394 400 400 450" stroke-width="2" filter="url(#glow)" opacity="0.55"/>
      <path d="M288 350 C345 372 394 400 400 450" stroke-width="0.9" opacity="0.6"/>
      <path d="M231 232 C231 262 234 285 242 312" stroke-width="1" opacity="0.35"/>
    </g>
    <path transform="translate(-16 0) scale(1.08 1)" d="M137 120 C136 150 140 190 160 220" fill="none" stroke="#6fe8ff" stroke-opacity="0.18" stroke-width="1"/>
    <!-- grain -->
    <g clip-path="url(#body)" style="mix-blend-mode:overlay" opacity="0.22">
      <rect width="400" height="560" filter="url(#grain)"/>
    </g>
  </g></g>

  <!-- fog -->
  <g filter="url(#fog)" opacity="0.5">
    <ellipse cx="90" cy="470" rx="140" ry="40" fill="#8a96ad" opacity="0.18"/>
    <ellipse cx="320" cy="500" rx="150" ry="45" fill="#8a96ad" opacity="0.16"/>
    <ellipse cx="200" cy="380" rx="190" ry="34" fill="#9aa6bd" opacity="0.1"/>
  </g>
</svg>`;

export function createHoodedFigure() {
  const container = document.getElementById('hooded-figure');
  if (!container) return null;
  container.innerHTML = SVG;
  const svg = container.querySelector('svg');

  let cx = 0, cy = 0, tx = 0, ty = 0, raf = 0;
  function onMove(e) {
    tx = (e.clientX / window.innerWidth - 0.5) * 10;
    ty = (e.clientY / window.innerHeight - 0.5) * 6;
  }
  function tick() {
    cx += (tx - cx) * 0.05; cy += (ty - cy) * 0.05;
    svg.style.transform = `translate(${cx}px, ${cy}px)`;
    raf = requestAnimationFrame(tick);
  }
  window.addEventListener('mousemove', onMove);
  tick();

  return {
    svg,
    destroy() { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf); container.innerHTML = ''; }
  };
}
