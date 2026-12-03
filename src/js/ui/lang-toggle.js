// lang-toggle.js - Language Toggle (RTL/LTR)
export function initLangToggle() {
  const toggle = document.getElementById('lang-toggle');
  const html = document.documentElement;
  const currentLang = document.querySelector('.lang-current');

  if (!toggle || !currentLang) return;

  // Get saved language or default to Arabic
  const savedLang = localStorage.getItem('lang') || 'ar';
  setLanguage(savedLang);

  toggle.addEventListener('click', () => {
    const newLang = html.getAttribute('dir') === 'rtl' ? 'en' : 'ar';
    setLanguage(newLang);
  });

  function setLanguage(lang) {
    const isRTL = lang === 'ar';
    html.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
    html.setAttribute('lang', lang);
    toggle.setAttribute('aria-pressed', isRTL ? 'false' : 'true');
    currentLang.textContent = isRTL ? 'عربي' : 'EN';
    currentLang.setAttribute('data-ar', 'عربي');
    currentLang.setAttribute('data-en', 'EN');
    localStorage.setItem('lang', lang);

    // Update all elements with data-ar/data-en attributes
    document.querySelectorAll('[data-ar][data-en]').forEach(el => {
      const text = isRTL ? el.getAttribute('data-ar') : el.getAttribute('data-en');
      if (text) {
        // Preserve child elements (like icons in buttons)
        if (el.hasAttribute('data-preserve-children')) {
          const textNode = Array.from(el.childNodes).find(node => node.nodeType === Node.TEXT_NODE);
          if (textNode) textNode.textContent = text;
        } else {
          el.textContent = text;
        }
      }
    });

    // Dispatch event for other modules
    window.dispatchEvent(new CustomEvent('lang:change', { detail: { lang, dir: isRTL ? 'rtl' : 'ltr' } }));
  }

  // Listen for external language changes
  window.addEventListener('lang:change', (e) => {
    if (e.detail.lang !== (html.getAttribute('dir') === 'rtl' ? 'ar' : 'en')) {
      setLanguage(e.detail.lang);
    }
  });

  // Keyboard support
  toggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle.click();
    }
  });
}