// config-loader.js - Apply CONFIG to DOM elements
export function applyConfig(CONFIG) {
  // Page title
  document.title = CONFIG.title;
  const pageTitle = document.getElementById('page-title');
  if (pageTitle) pageTitle.textContent = CONFIG.title;

  // Meta description
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', CONFIG.meta.description);

  // OG tags
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', CONFIG.title);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', CONFIG.meta.description);

  const ogImage = document.querySelector('meta[property="og:image"]');
  if (ogImage) ogImage.setAttribute('content', CONFIG.meta.ogImage);

  // Twitter tags
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  if (twitterTitle) twitterTitle.setAttribute('content', CONFIG.title);

  const twitterDesc = document.querySelector('meta[name="twitter:description"]');
  if (twitterDesc) twitterDesc.setAttribute('content', CONFIG.meta.description);

  const twitterImage = document.querySelector('meta[name="twitter:image"]');
  if (twitterImage) twitterImage.setAttribute('content', CONFIG.meta.ogImage);

  // Hero headline
  const headlineMain = document.querySelector('.headline-main');
  if (headlineMain) {
    headlineMain.setAttribute('data-text', CONFIG.name);
    headlineMain.textContent = CONFIG.name;
  }

  const headlineSub = document.querySelector('.headline-sub');
  if (headlineSub) {
    headlineSub.setAttribute('data-ar', CONFIG.tagline);
    headlineSub.textContent = CONFIG.tagline;
  }

  // Scroll indicator text
  const scrollText = document.querySelector('.scroll-text');
  if (scrollText) {
    scrollText.setAttribute('data-ar', 'استكشف');
    scrollText.setAttribute('data-en', 'Explore');
  }

  // Section tags and titles (handled by lang-toggle)
  // Services
  renderServices(CONFIG.services);
  // Work
  renderWork(CONFIG.work);
  // Process
  renderProcess(CONFIG.process);
  // Why Me
  renderWhyMe(CONFIG.whyMe);
  // Contact
  renderContact(CONFIG);
  // Footer
  renderFooter(CONFIG);
}

// Render Services
function renderServices(services) {
  const grid = document.getElementById('services-grid');
  if (!grid) return;

  const icons = {
    globe: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    store: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>`,
    'message-square': `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`
  };

  grid.innerHTML = services.map((service, index) => `
    <article class="service-card glass-panel reveal-up" style="transition-delay: ${index * 100}ms" data-ar-title="${service.title}" data-ar-desc="${service.desc}">
      <div class="service-icon" aria-hidden="true">${icons[service.icon] || icons.globe}</div>
      <h3 class="service-title" data-ar="${service.title}" data-en="${service.title}">${service.title}</h3>
      <p class="service-desc" data-ar="${service.desc}" data-en="${service.desc}">${service.desc}</p>
    </article>
  `).join('');
}

// Render Work
function renderWork(work) {
  const grid = document.getElementById('work-grid');
  if (!grid) return;

  grid.innerHTML = work.map((project, index) => `
    <article class="work-card card reveal-up" style="transition-delay: ${index * 150}ms" data-ar-title="${project.title}" data-ar-category="${project.category}" data-ar-desc="${project.description}">
      <div class="card-media">
        <img src="${project.image}" alt="${project.title}" loading="lazy" decoding="async">
      </div>
      <div class="card-content">
        <span class="card-category" data-ar="${project.category}" data-en="${project.category}">${project.category}</span>
        <h3 class="card-title" data-ar="${project.title}" data-en="${project.title}">${project.title}</h3>
        <p class="card-desc" data-ar="${project.description}" data-en="${project.description}">${project.description}</p>
        <div class="card-tags">
          ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <a href="${project.liveUrl}" class="work-link" target="_blank" rel="noopener noreferrer" data-ar="مشاهدة المشروع" data-en="View Project">
          <span data-ar="مشاهدة المشروع" data-en="View Project">مشاهدة المشروع</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
      </div>
    </article>
  `).join('');
}

// Render Process
function renderProcess(process) {
  const timeline = document.getElementById('process-timeline');
  if (!timeline) return;

  timeline.innerHTML = process.map((step, index) => `
    <div class="process-step reveal-left" style="transition-delay: ${index * 150}ms">
      <div class="step-marker" aria-hidden="true">${step.step}</div>
      <div class="step-content">
        <div class="step-header">
          <span class="step-number">${step.step}</span>
          <h3 class="step-title" data-ar="${step.title}" data-en="${step.title}">${step.title}</h3>
        </div>
        <p class="step-desc" data-ar="${step.desc}" data-en="${step.desc}">${step.desc}</p>
      </div>
    </div>
  `).join('');
}

// Render Why Me
function renderWhyMe(whyMe) {
  const grid = document.getElementById('why-grid');
  if (!grid) return;

  const icons = [
    `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>`,
    `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10V6a2 2 0 0 0-2-2h-6"/><path d="M3 14v4a2 2 0 0 0 2 2h6"/><path d="M14 6v12"/><path d="M3 10h18"/></svg>`,
    `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`
  ];

  grid.innerHTML = whyMe.map((item, index) => `
    <div class="why-item reveal-up" style="transition-delay: ${index * 100}ms" data-ar="${item}" data-en="${item}">
      <div class="why-icon" aria-hidden="true">${icons[index] || icons[0]}</div>
      <p class="why-text" data-ar="${item}" data-en="${item}">${item}</p>
    </div>
  `).join('');
}

// Render Contact
function renderContact(CONFIG) {
  const contactTitle = document.getElementById('contact-title');
  if (contactTitle) {
    contactTitle.setAttribute('data-ar', 'مستعد نبدأ مشروعك؟');
    contactTitle.setAttribute('data-en', 'Ready to start your project?');
  }

  const contactDesc = document.querySelector('.contact-desc');
  if (contactDesc) {
    contactDesc.setAttribute('data-ar', 'أخبرني عن براندك وهدفك، وأرد عليك خلال 24 ساعة بخطة أولية وتكلفة تقديرية.');
    contactDesc.setAttribute('data-en', 'Tell me about your brand and goal, I\'ll reply within 24h with an initial plan and estimate.');
  }

  const contactBtn = document.getElementById('contact-whatsapp');
  if (contactBtn) {
    const btnText = contactBtn.querySelector('.btn-text');
    if (btnText) {
      btnText.setAttribute('data-ar', 'ابدأ مشروعك على واتساب');
      btnText.setAttribute('data-en', 'Start Project on WhatsApp');
    }
  }

  const contactMeta = document.querySelector('.contact-meta');
  if (contactMeta) {
    contactMeta.setAttribute('data-ar', `عمر: ${CONFIG.age} سنة | موقع: القاهرة، مصر`);
    contactMeta.setAttribute('data-en', `Age: ${CONFIG.age} | Location: Cairo, Egypt`);
  }
}

// Render Footer
function renderFooter(CONFIG) {
  const footerName = document.querySelector('.footer-name');
  if (footerName) footerName.textContent = CONFIG.name;

  const footerTagline = document.querySelector('.footer-tagline');
  if (footerTagline) {
    footerTagline.setAttribute('data-ar', CONFIG.tagline);
    footerTagline.setAttribute('data-en', 'Programming & Design Student | Building Premium Brand Websites');
  }

  const copyright = document.querySelector('.copyright');
  if (copyright) {
    copyright.setAttribute('data-ar', '© 2025 Dr_M. مبني بشغف، كود نظيف، ومصادر مفتوحة.');
    copyright.setAttribute('data-en', '© 2025 Dr_M. Built with passion, clean code, and open source.');
  }

  // Footer nav
  const footerNav = document.querySelector('.footer-nav');
  if (footerNav) {
    const links = footerNav.querySelectorAll('a');
    const texts = {
      ar: ['ما أفعله', 'أعمالي', 'كيف أعمل', 'تواصل'],
      en: ['Services', 'Work', 'Process', 'Contact']
    };
    links.forEach((link, index) => {
      link.setAttribute('data-ar', texts.ar[index]);
      link.setAttribute('data-en', texts.en[index]);
    });
  }
}