import './styles.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { CONFIG } from '../config.js';

gsap.registerPlugin(ScrollTrigger);

const I18N = {
  ar: {
    'topbar.meta': 'القاهرة — ٢٠٢٦',
    'hero.kicker': 'طالب برمجة وتصميم — ١٨ سنة',
    'hero.h1a': 'مواقع تخلّي',
    'hero.h1b': 'براندك',
    'hero.h1c': 'شكله غالي.',
    'hero.sub': 'بصمّم وأبني مواقع بالعربي الأول — سريعة، نظيفة، وتستلمها تتحكم فيها بنفسك.',
    'hero.cta': 'واتساب',
    'hero.ctanote': 'متاح لمشاريع براندات',
    'stage.caption': 'الصورة — قريبًا',
    'hero.scroll': 'اسكرول',
    'hero.foot': 'موقع شخصي — مجلد ٠٣',
    'marquee': 'هوية بصرية ◦ مواقع براند ◦ متاجر إلكترونية ◦ طلبات واتساب ◦ عربي أولاً ◦ أداء سريع ◦ ',
    'work.label': '٠١ — شغل مختار',
    'work.live': 'شوف لايف',
    'manifesto': 'الناس بتحكم على البراند بتاعك في أول تلات ثواني. أنا بخلي التلات ثواني دول يشتغلوا ليك.',
    'services.label': '٠٢ — اللي بقدمه',
    'process.label': '٠٣ — الخطوات',
    'contact.label': '٠٤ — تواصل',
    'contact.h2a': 'عندك براند؟',
    'contact.h2b': 'خلّينا نتكلم.',
    'contact.cta': 'واتساب',
    'footer.left': '© ٢٠٢٦ Dr_M',
    'footer.right': 'صُنع بالعربي الأول',
    'title': 'Dr_M — مواقع تخلي براندك شكله غالي',
    'toggle': 'EN'
  },
  en: {
    'topbar.meta': 'CAIRO — 2026',
    'hero.kicker': 'PROGRAMMING & DESIGN STUDENT — 18',
    'hero.h1a': 'Websites that make',
    'hero.h1b': 'your brand',
    'hero.h1c': 'look expensive.',
    'hero.sub': 'I design and build Arabic-first websites — fast, clean, and handed over for you to run yourself.',
    'hero.cta': 'WhatsApp',
    'hero.ctanote': 'Available for brand projects',
    'stage.caption': 'SOON',
    'hero.scroll': 'SCROLL',
    'hero.foot': 'PERSONAL SITE — VOL. 03',
    'marquee': 'VISUAL IDENTITY ◦ BRAND WEBSITES ◦ ONLINE STORES ◦ WHATSAPP ORDERS ◦ ARABIC FIRST ◦ FAST PERFORMANCE ◦ ',
    'work.label': '01 — SELECTED WORK',
    'work.live': 'VIEW LIVE',
    'manifesto': 'People judge your brand in the first three seconds. I make those three seconds work for you.',
    'services.label': '02 — WHAT I DO',
    'process.label': '03 — THE PROCESS',
    'contact.label': '04 — CONTACT',
    'contact.h2a': 'Got a brand?',
    'contact.h2b': "Let's talk.",
    'contact.cta': 'WhatsApp',
    'footer.left': '© 2026 Dr_M',
    'footer.right': 'MADE ARABIC-FIRST',
    'title': 'Dr_M — Websites that make your brand look expensive',
    'toggle': 'عربي'
  }
};

let lang = localStorage.getItem('drm-lang') || 'ar';
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- i18n ---------- */
let manifestoST = null;

function applyLang() {
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('en', lang === 'en');
  document.getElementById('page-title').textContent = dict['title'];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.getElementById('lang-toggle').textContent = dict['toggle'];
  renderLists();
  buildManifesto();
}

function renderLists() {
  const wl = document.getElementById('work-list');
  wl.innerHTML = '';
  CONFIG.work.forEach(item => {
    const a = document.createElement('a');
    a.className = 'work-row';
    a.href = item.liveUrl;
    a.target = '_blank';
    a.rel = 'noopener';
    a.innerHTML = `
      <span class="work-index">${item.index}</span>
      <span>
        <span class="work-title">${item.title[lang]}</span>
        <span class="work-live">${I18N[lang]['work.live']} ↗</span>
      </span>
      <span class="work-meta">
        <span class="work-cat">${item.category[lang]}</span><br>
        <span class="work-year">${item.year}</span>
      </span>
      <span class="work-arrow"><svg viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M17 7H8M17 7v9" stroke="currentColor" stroke-width="1.2"/></svg></span>`;
    wl.appendChild(a);
  });

  const sl = document.getElementById('services-list');
  sl.innerHTML = '';
  CONFIG.services.forEach(s => {
    const row = document.createElement('div');
    row.className = 'service-row';
    row.innerHTML = `
      <span class="service-index">${s.index}</span>
      <span class="service-title">${s.title[lang]}</span>
      <span class="service-desc">${s.desc[lang]}</span>`;
    sl.appendChild(row);
  });

  const pg = document.getElementById('process-grid');
  pg.innerHTML = '';
  CONFIG.process.forEach(p => {
    const cell = document.createElement('div');
    cell.className = 'process-cell';
    cell.innerHTML = `
      <span class="process-index">${p.index}</span>
      <h3 class="process-title">${p.title[lang]}</h3>
      <p class="process-desc">${p.desc[lang]}</p>`;
    pg.appendChild(cell);
  });
}

function buildManifesto() {
  const el = document.getElementById('manifesto-line');
  const text = I18N[lang]['manifesto'];
  el.innerHTML = text.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
  if (manifestoST) { manifestoST.scrollTrigger.kill(); manifestoST.kill(); manifestoST = null; }
  if (!reduced) {
    manifestoST = gsap.to(el.querySelectorAll('.w'), {
      opacity: 1,
      stagger: 0.08,
      ease: 'none',
      scrollTrigger: {
        trigger: '#manifesto',
        start: 'top 70%',
        end: 'bottom 65%',
        scrub: 0.6
      }
    });
  } else {
    el.querySelectorAll('.w').forEach(w => w.style.opacity = 1);
  }
}

/* ---------- WhatsApp ---------- */
function initWhatsApp() {
  const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.whatsappMessage[lang])}`;
  document.getElementById('cta-hero').href = url;
  document.getElementById('cta-contact').href = url;
}

/* ---------- binary lens ---------- */
function initLens() {
  const canvas = document.getElementById('lens');
  const hero = document.getElementById('hero');
  const ctx = canvas.getContext('2d');
  const CELL = 26;
  const RADIUS = 150;
  let cells = [];
  let w = 0, h = 0, dpr = 1;
  let px = -9999, py = -9999;
  let hasPointer = false;
  let t = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = hero.clientWidth;
    h = hero.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cells = [];
    for (let y = CELL / 2; y < h; y += CELL) {
      for (let x = CELL / 2; x < w; x += CELL) {
        cells.push({ x, y, ch: Math.random() > 0.5 ? '1' : '0', flip: Math.random() * 4000 });
      }
    }
  }

  function frame(now) {
    ctx.clearRect(0, 0, w, h);
    ctx.font = '12px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (!hasPointer) {
      // autonomous drift for touch devices
      t = now * 0.00035;
      px = w * 0.5 + Math.cos(t * 1.3) * w * 0.22;
      py = h * 0.45 + Math.sin(t) * h * 0.2;
    }

    for (const c of cells) {
      if (now > c.flip) {
        c.ch = Math.random() > 0.5 ? '1' : '0';
        c.flip = now + 2500 + Math.random() * 6000;
      }
      const dx = c.x - px, dy = c.y - py;
      const d = Math.sqrt(dx * dx + dy * dy);
      let alpha = 0.045;
      if (d < RADIUS) {
        const f = 1 - d / RADIUS;
        alpha = 0.045 + f * f * 0.85;
      }
      ctx.fillStyle = `rgba(242,238,227,${alpha.toFixed(3)})`;
      ctx.fillText(c.ch, c.x, c.y);
    }
    requestAnimationFrame(frame);
  }

  hero.addEventListener('pointermove', e => {
    const rect = hero.getBoundingClientRect();
    px = e.clientX - rect.left;
    py = e.clientY - rect.top;
    hasPointer = true;
  });
  hero.addEventListener('pointerleave', () => { hasPointer = false; });
  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(frame);
}

/* ---------- motion ---------- */
function initMotion() {
  const lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  if (reduced) {
    document.querySelectorAll('.reveal-line, .line-inner').forEach(el => {
      el.style.opacity = 1; el.style.transform = 'none';
    });
    gsap.set(['.beam', '.orb-wrap', '.floor-shadow'], { opacity: 1 });
    return;
  }

  // hero intro
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  tl.to('.headline .line-inner', { y: 0, duration: 1.3, stagger: 0.12, delay: 0.2 })
    .to('.reveal-line', { opacity: 1, y: 0, duration: 1, stagger: 0.1 }, '-=0.9')
    .to('.beam', { opacity: 1, duration: 1.6, ease: 'power2.inOut' }, '-=1.1')
    .to('.orb-wrap', { opacity: 1, duration: 1.2 }, '-=1.2')
    .to('.floor-shadow', { opacity: 0.9, duration: 1.2 }, '-=1.0');

  // orb levitation
  gsap.to('#orb', { y: -16, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  gsap.to('#floor-shadow', { scaleX: 0.88, opacity: 0.7, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });

  // subtle pointer parallax on the stage
  const stage = document.getElementById('stage');
  const orbWrap = document.getElementById('orb');
  window.addEventListener('pointermove', e => {
    const nx = (e.clientX / window.innerWidth - 0.5);
    const ny = (e.clientY / window.innerHeight - 0.5);
    gsap.to(orbWrap, { x: nx * 18, duration: 1.2, ease: 'power3.out', overwrite: 'auto' });
    gsap.to('.beam', { xPercent: nx * 6, duration: 1.4, ease: 'power3.out', overwrite: 'auto' });
  });

  // scroll parallax on stage
  gsap.to('#stage', {
    yPercent: 12,
    ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  // section reveals
  gsap.utils.toArray('.sec-label, .work-row, .service-row, .process-cell').forEach(el => {
    gsap.from(el, {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%' }
    });
  });

  gsap.from('.contact-headline .line-inner', {
    yPercent: 110,
    duration: 1.2,
    stagger: 0.12,
    ease: 'power4.out',
    scrollTrigger: { trigger: '#contact', start: 'top 70%' }
  });

  // marquee
  const track = document.getElementById('marquee-track');
  const items = track.querySelector('.marquee-items');
  for (let i = 0; i < 5; i++) track.appendChild(items.cloneNode(true));
  gsap.to(track, { xPercent: -16.66, duration: 22, ease: 'none', repeat: -1 });
}

/* ---------- boot ---------- */
document.getElementById('lang-toggle').addEventListener('click', () => {
  lang = lang === 'ar' ? 'en' : 'ar';
  localStorage.setItem('drm-lang', lang);
  applyLang();
  initWhatsApp();
});

applyLang();
initWhatsApp();
initLens();
initMotion();
