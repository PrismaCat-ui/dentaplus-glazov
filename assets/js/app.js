(function () {
  'use strict';

  document.documentElement.classList.add('js');

  const ICONS = {
    tooth: '<path d="M12 5.6C10.1 4.1 7.4 3.7 5.8 5.4 4.1 7.2 4.4 10 5.1 12.5c.6 2.1 1 5.3 2.7 5.3 1.6 0 1.4-3 2-4.6.4-.9 1-1.3 2.2-1.3s1.8.4 2.2 1.3c.6 1.6.4 4.6 2 4.6 1.7 0 2.1-3.2 2.7-5.3.7-2.5 1-5.3-.7-7.1-1.6-1.7-4.3-1.3-6.2.2Z"/>',
    plus: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><path d="M12 8v8M8 12h8"/>',
    shield: '<path d="M12 3 5 6v5.5c0 4.3 2.9 7.3 7 9 4.1-1.7 7-4.7 7-9V6l-7-3Z"/><path d="m9 12 2.1 2.1L15.2 10"/>',
    implant: '<path d="M12 3v5M8.5 5.5h7M9 8h6l-.8 4h-4.4L9 8ZM10 12h4l-.7 3.5h-2.6L10 12ZM11 15.5h2L12 20l-1-4.5Z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    sparkles: '<path d="m12 3 1.9 4.9L18.8 9.8l-4.9 1.9L12 16.6l-1.9-4.9L5.2 9.8l4.9-1.9L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15ZM5 14l.6 1.6L7.2 16l-1.6.6L5 18.2l-.6-1.6L2.8 16l1.6-.4L5 14Z"/>',
    crown: '<path d="m3.5 17-1.2-9 5.2 3.8L12 5l4.5 6.8 5.2-3.8-1.2 9H3.5Z"/><path d="M5 20h14"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/>',
    link: '<path d="M10 13.5a4 4 0 0 0 5.7 0l2.8-2.8a4 4 0 0 0-5.7-5.7L11.5 6.3"/><path d="M14 10.5a4 4 0 0 0-5.7 0l-2.8 2.8a4 4 0 0 0 5.7 5.7l1.3-1.3"/>',
    drop: '<path d="M12 3s6 6.2 6 10a6 6 0 0 1-12 0c0-3.8 6-10 6-10Z"/><path d="M9.5 14.5a2.6 2.6 0 0 0 2.5 2.1"/>',
    gem: '<path d="M7 4h10l4 5.5-9 10.5L3 9.5 7 4Z"/><path d="M3 9.5h18M9 4l3 16 3-16"/>',
    brush: '<path d="M14.5 4.5 19.5 9.5 11 18l-5-5 8.5-8.5Z"/><path d="m6 13-2.5 5.5L9 16M16.5 6.5l1.8-1.8M19 9l1.8-1.8"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.2h.01M12 17.2h.01"/>',
    award: '<circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-1.5 7 5-2.7 5 2.7-1.5-7"/><path d="m10 9 1.4 1.4L14.2 7.6"/>',
    family: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17.2" cy="10" r="2.4"/><path d="M16 14.5c2.8.2 5 2.5 5 5.5"/>',
    heart: '<path d="M12 20s-7.5-4.4-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.6 12 20 12 20Z"/>',
    phone: '<path d="M6.6 3.5h2.7l1.4 4-2 1.4a12.3 12.3 0 0 0 6.4 6.4l1.4-2 4 1.4v2.7a2.1 2.1 0 0 1-2.3 2.1C10.8 18.7 5.3 13.2 4.5 5.8a2.1 2.1 0 0 1 2.1-2.3Z"/>',
    pin: '<path d="M12 21s7-5.7 7-11.5a7 7 0 1 0-14 0C5 15.3 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.6"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
    check: '<path d="m5 12.5 4.3 4.3L19 7"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8.2 12.2 2.6 2.6 5-5.2"/>',
    arrowRight: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
    doc: '<path d="M7 3h7l4 4v14H7V3Z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
    download: '<path d="M12 4v11M7.5 11.5 12 16l4.5-4.5M5 20h14"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    plusSimple: '<path d="M12 5v14M5 12h14"/>',
    gift: '<rect x="3.5" y="8" width="17" height="4" rx="1.2"/><path d="M5 12v8h14v-8M12 8v12"/><path d="M12 8c-1.5-4-5.5-3.5-5 .2.3 1.6 2.6 1.8 5 1.8Zm0 0c1.5-4 5.5-3.5 5 .2-.3 1.6-2.6 1.8-5 1.8Z"/>',
    quote: '<path d="M10.5 6.5H6.5A2.5 2.5 0 0 0 4 9v2.5A2.5 2.5 0 0 0 6.5 14H8v1a2.5 2.5 0 0 1-2.5 2.5H5v2h.5A4.5 4.5 0 0 0 10 15V7a.5.5 0 0 0-.5-.5Z" fill="currentColor" stroke="none"/><path d="M20 6.5h-4A2.5 2.5 0 0 0 13.5 9v2.5A2.5 2.5 0 0 0 16 14h1.5v1a2.5 2.5 0 0 1-2.5 2.5h-.5v2h.5A4.5 4.5 0 0 0 19.5 15V7a.5.5 0 0 0-.5-.5Z" fill="currentColor" stroke="none"/>',
    play: '<path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" stroke="none"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20c0-4 3.4-6.5 7.5-6.5s7.5 2.5 7.5 6.5"/>',
    settings: '<path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h7M15 18h5"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="13" cy="18" r="2"/>'
  };

  const SERVICE_CATEGORIES = [
    { id: 'all', label: 'Все услуги' },
    { id: 'family', label: 'Взрослым и детям' },
    { id: 'treatment', label: 'Лечение' },
    { id: 'surgery', label: 'Хирургия' },
    { id: 'aesthetic', label: 'Эстетика' },
    { id: 'prevention', label: 'Профилактика' }
  ];

  const CATEGORY_LABELS = {
    family: 'Взрослым и детям',
    treatment: 'Лечение',
    surgery: 'Хирургия',
    aesthetic: 'Эстетика',
    prevention: 'Профилактика'
  };

  const state = {
    content: null,
    previewMode: false,
    activeFilter: 'all',
    activePriceTab: 'adult',
    activeMapTab: 'adult',
    activeFaq: 0,
    modal: null,
    lastBooking: null,
    lastFocus: null,
    countdownTimer: null,
    toastTimer: null,
    revealObserver: null,
    scrollTicking: false
  };

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));
  const reduceMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function safeHref(value, fallback) {
    const url = String(value == null ? '' : value).trim();
    if (!url) return fallback || '#';
    if (/^(https?:|mailto:|tel:)/i.test(url)) return url;
    if (url.startsWith('#')) return url;
    if (/^assets\//i.test(url)) return url;
    if (/^[a-z0-9._\-\/]+\.(html|pdf)(\?.*)?$/i.test(url)) return url;
    return fallback || '#';
  }

  function safeImg(value) {
    const url = String(value == null ? '' : value).trim();
    if (!url) return '';
    if (/^data:image\/(png|jpe?g|webp|gif|avif);base64,[a-z0-9+/=\s]+$/i.test(url)) return url;
    if (/^https?:\/\//i.test(url)) return url;
    if (/^assets\//i.test(url)) return url;
    if (/^[a-z0-9._\-\/]+\.(webp|png|jpe?g|gif|avif|svg)$/i.test(url)) return url;
    return '';
  }

  function safeFrameUrl(value) {
    const url = String(value == null ? '' : value).trim();
    if (/^https:\/\/(yandex\.ru|yandex\.com|www\.yandex\.ru|www\.yandex\.com)\//i.test(url)) return url;
    return '';
  }

  function safeColor(value, fallback) {
    const v = String(value || '').trim();
    return /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(v) ? v : fallback;
  }

  function icon(name, extraClass) {
    const body = ICONS[name] || ICONS.tooth;
    return '<svg class="icon' + (extraClass ? ' ' + extraClass : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  function vkBadge() {
    return '<span class="vk-badge" aria-hidden="true">VK</span>';
  }

  function paragraphs(text) {
    return String(text || '').split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean)
      .map((part) => '<p>' + esc(part).replace(/\n/g, '<br>') + '</p>').join('');
  }

  function initials(name) {
    const words = String(name || '').replace(/[«»"']/g, '').trim().split(/\s+/).filter(Boolean);
    if (!words.length) return 'Д';
    if (words.length === 1) return words[0].slice(0, 1).toUpperCase();
    return (words[0].slice(0, 1) + words[1].slice(0, 1)).toUpperCase();
  }

  function shortAddress(address) {
    return String(address || '').replace(/^\s*г\.\s*Глазов\s*,?\s*/i, '').trim() || String(address || '');
  }

  function pad2(n) {
    return String(Math.max(0, n)).padStart(2, '0');
  }

  function formatDateRu(value) {
    const parts = String(value || '').split('-');
    if (parts.length !== 3) return value || '';
    return parts[2] + '.' + parts[1] + '.' + parts[0];
  }

  function formatPhoneInput(value) {
    let digits = String(value || '').replace(/\D/g, '');
    if (!digits) return '';
    if (digits[0] === '8') digits = '7' + digits.slice(1);
    if (digits[0] !== '7') digits = '7' + digits;
    digits = digits.slice(0, 11);
    const rest = digits.slice(1);
    let out = '+7';
    if (rest.length > 0) out += ' (' + rest.slice(0, 3);
    if (rest.length >= 3) out += ')';
    if (rest.length > 3) out += ' ' + rest.slice(3, 6);
    if (rest.length > 6) out += '-' + rest.slice(6, 8);
    if (rest.length > 8) out += '-' + rest.slice(8, 10);
    return out;
  }

  /* ======================================================================
     RENDER: HEADER / FOOTER
     ====================================================================== */

  function renderHeader(c) {
    const contacts = c.contacts;
    const nav = (c.nav || []).map((item) =>
      '<a class="nav__link" href="' + esc(safeHref(item.href)) + '" data-nav="' + esc(item.href) + '">' + esc(item.label) + '</a>'
    ).join('');

    const topbar =
      '<div class="topbar"><div class="container topbar__inner">' +
        '<div class="topbar__group">' +
          '<span class="topbar__item">' + icon('pin') + esc(contacts.adultAddress) + '</span>' +
          '<span class="topbar__item">' + icon('clock') + esc(contacts.hours) + '</span>' +
        '</div>' +
        '<div class="topbar__group topbar__group--right">' +
          '<a class="topbar__item" href="' + esc(safeHref(contacts.phoneAdultHref)) + '">' + icon('phone') + esc(contacts.phoneAdult) + '</a>' +
          '<a class="topbar__vk" href="' + esc(safeHref(contacts.vk)) + '" target="_blank" rel="noopener">' + vkBadge() + esc(contacts.vkLabel) + '</a>' +
        '</div>' +
      '</div></div>';

    const header =
      '<header class="site-header" id="site-header-bar">' +
        '<div class="container header__inner">' +
          '<a class="logo" href="#top" aria-label="' + esc(c.brand.name) + ' — на главную">' +
            '<img src="' + esc(safeImg(c.brand.logo) || 'assets/img/logo.webp') + '" alt="' + esc(c.brand.name) + ' — ' + esc(c.brand.tagline) + '" width="249" height="100">' +
          '</a>' +
          '<nav class="nav" aria-label="Основная навигация">' + nav + '</nav>' +
          '<div class="header__actions">' +
            '<a class="header__phone" href="' + esc(safeHref(contacts.phoneAdultHref)) + '">' +
              '<small>' + esc(c.hero.adultCardLabel || 'Взрослый приём') + '</small>' +
              '<strong>' + esc(contacts.phoneAdult) + '</strong>' +
            '</a>' +
            '<a class="btn btn--primary btn--sm" href="#booking">' + esc(c.hero.primaryCta) + '</a>' +
            '<button class="burger" type="button" data-action="open-mobile-menu" aria-label="Открыть меню" aria-expanded="false" aria-controls="mobile-menu">' +
              '<span></span><span></span><span></span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</header>';

    const menuNav = (c.nav || []).map((item, index) =>
      '<a href="' + esc(safeHref(item.href)) + '">' + esc(item.label) + '<span>' + pad2(index + 1) + '</span></a>'
    ).join('');

    const mobileMenu =
      '<div class="mobile-menu" id="mobile-menu" aria-hidden="true">' +
        '<div class="mobile-menu__top">' +
          '<a class="logo" href="#top" aria-label="' + esc(c.brand.name) + ' — на главную"><img src="' + esc(safeImg(c.brand.logo) || 'assets/img/logo.webp') + '" alt="' + esc(c.brand.name) + '" width="249" height="100"></a>' +
          '<button class="mobile-menu__close" type="button" data-action="close-mobile-menu" aria-label="Закрыть меню">' + icon('x') + '</button>' +
        '</div>' +
        '<nav class="mobile-menu__nav" aria-label="Мобильная навигация">' + menuNav + '</nav>' +
        '<div class="mobile-menu__footer">' +
          '<div class="mobile-menu__contacts">' +
            '<a class="mobile-menu__contact" href="' + esc(safeHref(contacts.phoneAdultHref)) + '"><small>' + esc(c.hero.adultCardLabel || 'Взрослый приём') + '</small><strong>' + esc(contacts.phoneAdult) + '</strong></a>' +
            '<a class="mobile-menu__contact" href="' + esc(safeHref(contacts.phoneChildHref)) + '"><small>' + esc(c.hero.childCardLabel || 'Детский приём') + '</small><strong>' + esc(contacts.phoneChild) + '</strong></a>' +
          '</div>' +
          '<a class="btn btn--primary btn--lg btn--block" href="#booking">' + esc(c.hero.primaryCta) + icon('arrowRight', 'icon-arrow') + '</a>' +
        '</div>' +
      '</div>';

    return topbar + header + mobileMenu;
  }

  function renderFooter(c) {
    const contacts = c.contacts;
    const footer = c.footer;
    const navLinks = (c.nav || []).map((item) =>
      '<a href="' + esc(safeHref(item.href)) + '">' + esc(item.label) + '</a>'
    ).join('');
    const docs = (footer.docs || []).map((doc) =>
      '<a href="' + esc(safeHref(doc.href)) + '" target="_blank" rel="noopener">' + esc(doc.label) + '</a>'
    ).join('');

    const cta =
      '<div class="footer__cta">' +
        '<div class="footer__cta-main">' +
          '<span class="eyebrow eyebrow--light">' + esc(footer.ctaEyebrow) + '</span>' +
          '<h2 class="h2">' + esc(footer.ctaTitle) + '</h2>' +
          '<p class="footer__cta-text">' + esc(footer.ctaText) + '</p>' +
        '</div>' +
        '<a class="btn btn--light btn--lg" href="#booking">' + esc(footer.ctaButton) + icon('arrowRight', 'icon-arrow') + '</a>' +
      '</div>';

    const grid =
      '<div class="footer__grid">' +
        '<div class="footer__col footer__col--brand">' +
          '<a class="footer__logo" href="#top" aria-label="' + esc(c.brand.name) + ' — на главную"><img src="' + esc(safeImg(c.brand.logo) || 'assets/img/logo.webp') + '" alt="' + esc(c.brand.name) + '" width="249" height="100" loading="lazy"></a>' +
          '<p class="footer__about">' + esc(footer.about) + '</p>' +
          '<a class="footer__vk" href="' + esc(safeHref(contacts.vk)) + '" target="_blank" rel="noopener">' + vkBadge() + '<span>' + esc(contacts.vkLabel) + '</span></a>' +
        '</div>' +
        '<div class="footer__col">' +
          '<div class="footer__col-title">' + esc(footer.navTitle) + '</div>' +
          '<div class="footer__links">' + navLinks + '</div>' +
        '</div>' +
        '<div class="footer__col">' +
          '<div class="footer__col-title">' + esc(footer.docsTitle) + '</div>' +
          '<div class="footer__links">' + docs + '</div>' +
        '</div>' +
        '<div class="footer__col">' +
          '<div class="footer__col-title">' + esc(footer.contactsTitle) + '</div>' +
          '<div class="footer__contact"><small>' + esc(contacts.adultTitle) + '</small><a href="' + esc(safeHref(contacts.phoneAdultHref)) + '">' + esc(contacts.phoneAdult) + '</a><span>' + esc(contacts.adultAddress) + '</span></div>' +
          '<div class="footer__contact"><small>' + esc(contacts.childTitle) + '</small><a href="' + esc(safeHref(contacts.phoneChildHref)) + '">' + esc(contacts.phoneChild) + '</a><span>' + esc(contacts.childAddress) + '</span></div>' +
          '<div class="footer__contact"><small>' + esc(contacts.hours) + ' · ' + esc(contacts.weekend) + '</small><a href="mailto:' + esc(contacts.email) + '">' + esc(contacts.email) + '</a></div>' +
        '</div>' +
      '</div>';

    const legal =
      '<div class="footer__legal">' +
        '<p><strong>' + esc(c.brand.legalName) + '</strong> · Юридический адрес: ' + esc(contacts.legalAddress) + ' · Фактический адрес: ' + esc(contacts.factAddress) + '</p>' +
        '<p>ИНН ' + esc(contacts.inn) + ' · КПП ' + esc(contacts.kpp) + ' · ОГРН ' + esc(contacts.ogrn) + ' · Лицензия ' + esc(contacts.license) + '</p>' +
      '</div>';

    const bottom =
      '<div class="footer__bottom">' +
        '<div class="footer__bottom-left">' +
          '<span>' + esc(footer.copyright) + '</span>' +
          '<span class="footer__disclaimer">' + esc(footer.disclaimer) + '</span>' +
        '</div>' +
        '<a class="footer__admin" href="' + esc(safeHref(footer.adminHref, 'admin.html')) + '">' + icon('settings') + esc(footer.adminLabel) + '</a>' +
      '</div>';

    const mobileBar =
      '<div class="mobile-bar" aria-label="Быстрые действия">' +
        '<a class="btn btn--outline" href="' + esc(safeHref(contacts.phoneAdultHref)) + '">' + icon('phone') + 'Позвонить</a>' +
        '<a class="btn btn--primary" href="#booking">Записаться</a>' +
      '</div>';

    return '<footer class="site-footer" aria-label="Подвал сайта"><div class="container">' + cta + grid + legal + bottom + '</div>' + mobileBar + '</footer>';
  }

  /* ======================================================================
     RENDER: SECTIONS
     ====================================================================== */

  function renderHero(c) {
    const h = c.hero;
    const contacts = c.contacts;
    const stats = (c.stats || []).map((stat, index) =>
      '<div class="stat reveal" style="--delay:' + (index * 70) + 'ms">' +
        '<div class="stat__value">' + esc(stat.value) + '</div>' +
        '<div class="stat__label">' + esc(stat.label) + '</div>' +
      '</div>'
    ).join('');

    return (
      '<section class="hero" id="hero" aria-labelledby="hero-title">' +
        '<div class="container">' +
          '<div class="hero__grid">' +
            '<div class="hero__content">' +
              '<div class="hero__eyebrow reveal"><span class="hero__eyebrow-dot"></span>' + esc(h.eyebrow) + '</div>' +
              '<h1 class="h1 reveal" id="hero-title" style="--delay:60ms">' + esc(h.titleTop) +
                '<span class="hero__accent">' + esc(h.titleAccent) + '</span>' + esc(h.titleBottom) +
              '</h1>' +
              '<p class="hero__lead reveal" style="--delay:120ms">' + esc(h.lead) + '</p>' +
              '<div class="hero__actions reveal" style="--delay:180ms">' +
                '<a class="btn btn--primary btn--lg" href="#booking">' + esc(h.primaryCta) + icon('arrowRight', 'icon-arrow') + '</a>' +
                '<a class="btn btn--outline btn--lg" href="' + esc(safeHref(h.secondaryCtaHref, contacts.phoneAdultHref)) + '">' + icon('phone') + esc(h.secondaryCta) + '</a>' +
              '</div>' +
              '<p class="hero__note reveal" style="--delay:240ms">' + icon('checkCircle') + '<span>' + esc(h.note) + '</span></p>' +
              '<div class="hero__contacts reveal" style="--delay:300ms">' +
                '<a class="hero-contact" href="' + esc(safeHref(contacts.phoneAdultHref)) + '">' +
                  '<span class="hero-contact__icon">' + icon('tooth') + '</span>' +
                  '<span class="hero-contact__body"><span class="hero-contact__label">' + esc(h.adultCardLabel) + '</span><span class="hero-contact__phone">' + esc(contacts.phoneAdult) + '</span><span class="hero-contact__addr">' + esc(contacts.adultAddress) + '</span></span>' +
                '</a>' +
                '<a class="hero-contact" href="' + esc(safeHref(contacts.phoneChildHref)) + '">' +
                  '<span class="hero-contact__icon hero-contact__icon--sage">' + icon('family') + '</span>' +
                  '<span class="hero-contact__body"><span class="hero-contact__label">' + esc(h.childCardLabel) + '</span><span class="hero-contact__phone">' + esc(contacts.phoneChild) + '</span><span class="hero-contact__addr">' + esc(contacts.childAddress) + '</span></span>' +
                '</a>' +
              '</div>' +
            '</div>' +
            '<div class="hero-visual reveal" style="--delay:160ms">' +
              '<div class="hero-arch" aria-hidden="true"></div>' +
              '<figure class="hero-photo"><img src="' + esc(safeImg(h.image) || 'assets/img/hero-doctor.webp') + '" alt="' + esc(h.imageAlt) + '" width="1024" height="770" fetchpriority="high" decoding="async"></figure>' +
              '<div class="hero-years"><span class="hero-years__num">' + esc(h.yearsValue) + '</span><span class="hero-years__label">' + esc(h.yearsLabel) + '</span></div>' +
              '<div class="hero-since">' + icon('plusSimple') + '<span>' + esc(h.sinceLabel) + '</span></div>' +
              '<div class="hero-float"><span class="hero-float__icon">' + icon('tooth') + '</span><span class="hero-float__text"><strong>' + esc(h.doctorName) + '</strong><span>' + esc(h.doctorRole) + '</span></span></div>' +
            '</div>' +
          '</div>' +
          '<div class="stats-wrap"><div class="stats" role="list">' + stats + '</div></div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderAbout(c) {
    const a = c.about;
    const bullets = (a.bullets || []).map((item) =>
      '<li>' + icon('checkCircle') + '<span>' + esc(item) + '</span></li>'
    ).join('');
    return (
      '<section class="section" id="about" aria-labelledby="about-title">' +
        '<div class="container about__grid">' +
          '<div class="about__content">' +
            '<span class="eyebrow reveal">' + esc(a.eyebrow) + '</span>' +
            '<h2 class="h2 reveal" id="about-title" style="--delay:60ms">' + esc(a.title) + '</h2>' +
            '<div class="about__text reveal" style="--delay:120ms">' + paragraphs(a.text) + '</div>' +
            '<ul class="about__bullets reveal" style="--delay:160ms">' + bullets + '</ul>' +
            '<blockquote class="about__quote reveal" style="--delay:200ms">' +
              '<p>«' + esc(a.quote) + '»</p>' +
              '<footer><strong>' + esc(a.quoteAuthor) + '</strong><span>' + esc(a.quoteRole) + '</span></footer>' +
            '</blockquote>' +
            '<a class="link-arrow reveal" href="' + esc(safeHref(a.ctaHref)) + '">' + esc(a.ctaLabel) + icon('arrowRight') + '</a>' +
          '</div>' +
          '<div class="about-visual reveal" style="--delay:120ms">' +
            '<figure class="about-photo">' +
              '<img src="' + esc(safeImg(a.image) || 'assets/img/about-doctor.webp') + '" alt="' + esc(a.imageAlt) + '" width="900" height="1125" loading="lazy" decoding="async">' +
              '<a class="about-play" href="' + esc(safeHref(a.videoUrl)) + '" target="_blank" rel="noopener"><span class="about-play__circle">' + icon('play') + '</span><span>' + esc(a.videoLabel) + '</span></a>' +
            '</figure>' +
            '<div class="about-badge"><strong>' + esc(a.badgeTitle) + '</strong><span>' + esc(a.badgeText) + '</span></div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderServices(c) {
    const section = c.servicesSection;
    const filters = SERVICE_CATEGORIES.map((cat) =>
      '<button class="filter-btn' + (state.activeFilter === cat.id ? ' is-active' : '') + '" type="button" data-action="filter-services" data-filter="' + cat.id + '" aria-pressed="' + (state.activeFilter === cat.id ? 'true' : 'false') + '">' + esc(cat.label) + '</button>'
    ).join('');

    const cards = (c.services || []).map((service, index) => {
      const hidden = state.activeFilter !== 'all' && service.category !== state.activeFilter;
      return (
        '<article class="service-card reveal' + (hidden ? ' is-hidden' : '') + '" data-action="open-service" data-id="' + esc(service.id) + '" data-category="' + esc(service.category) + '" role="button" tabindex="0" aria-label="' + esc(service.title) + ' — подробнее" style="--delay:' + ((index % 3) * 70) + 'ms">' +
          '<span class="service-card__num">' + pad2(index + 1) + '</span>' +
          '<span class="service-card__icon">' + icon(service.icon) + '</span>' +
          '<h3 class="service-card__title">' + esc(service.title) + '</h3>' +
          '<p class="service-card__short">' + esc(service.short) + '</p>' +
          '<span class="service-card__more">' + esc(section.detailsLabel) + icon('arrowRight') + '</span>' +
        '</article>'
      );
    }).join('');

    return (
      '<section class="section section--paper" id="services" aria-labelledby="services-title">' +
        '<div class="container">' +
          '<div class="section-head section-head--split">' +
            '<div class="section-head__main">' +
              '<span class="eyebrow reveal">' + esc(section.eyebrow) + '</span>' +
              '<h2 class="h2 reveal" id="services-title" style="--delay:60ms">' + esc(section.title) + '</h2>' +
              '<p class="lead reveal" style="--delay:120ms">' + esc(section.lead) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="filters reveal" role="group" aria-label="Фильтр услуг">' + filters + '</div>' +
          '<div class="services-grid" id="services-grid">' + cards + '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderPromo(c) {
    const p = c.promo;
    if (!p || p.active === false) return '';
    const contacts = c.contacts;
    const offers = (p.offers || []).map((offer) =>
      '<div class="promo-offer"><span class="promo-offer__value">' + esc(offer.value) + '</span><span class="promo-offer__label">' + esc(offer.label) + '</span></div>'
    ).join('');
    const image = safeImg(p.image);
    const schedule = p.scheduleText
      ? '<div class="promo-schedule"><span class="promo-schedule__icon">' + icon('calendar') + '</span><span><small>' + esc(p.scheduleLabel) + '</small><p>' + esc(p.scheduleText) + '</p></span></div>'
      : '';
    const hasEnd = p.endDate && !isNaN(new Date(p.endDate).getTime());

    return (
      '<section class="section promo-section" id="promo" aria-labelledby="promo-title">' +
        '<div class="container">' +
          '<div class="promo reveal">' +
            '<div class="promo__content">' +
              '<span class="promo__badge">' + icon('gift') + esc(p.badge) + '</span>' +
              '<h2 class="promo__title" id="promo-title">' + esc(p.title) + '</h2>' +
              '<p class="promo__text">' + esc(p.text) + '</p>' +
              '<div class="promo__offers">' + offers + '</div>' +
              (hasEnd
                ? '<div class="promo__countdown" id="promo-countdown" data-end="' + esc(p.endDate) + '">' +
                    '<span class="promo__countdown-label">' + esc(p.countdownLabel) + '</span>' +
                    '<span class="count-box"><strong data-unit="days">00</strong><span>дней</span></span>' +
                    '<span class="count-box"><strong data-unit="hours">00</strong><span>часов</span></span>' +
                    '<span class="count-box"><strong data-unit="minutes">00</strong><span>минут</span></span>' +
                    '<span class="count-box"><strong data-unit="seconds">00</strong><span>секунд</span></span>' +
                  '</div>' +
                  '<div class="promo__expired" id="promo-expired" hidden>' + esc(p.expiredText) + '</div>'
                : '') +
              (p.note ? '<p class="promo__note">' + esc(p.note) + '</p>' : '') +
              '<div class="promo__actions">' +
                '<a class="btn btn--light btn--lg" href="#booking">' + esc(p.buttonLabel) + icon('arrowRight', 'icon-arrow') + '</a>' +
                '<a class="btn btn--ghost-light btn--lg" href="' + esc(safeHref(contacts.phoneAdultHref)) + '">' + icon('phone') + esc(contacts.phoneAdult) + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="promo__visual">' +
              (image ? '<figure class="promo-photo"><img src="' + esc(image) + '" alt="' + esc(p.imageAlt) + '" width="900" height="900" loading="lazy" decoding="async"></figure>' : '') +
              schedule +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderNews(c) {
    const section = c.newsSection;
    const cards = (c.news || []).map((item, index) => {
      const image = safeImg(item.image);
      const media = image
        ? '<div class="news-card__media"><img src="' + esc(image) + '" alt="' + esc(item.title) + '" loading="lazy" decoding="async"></div>'
        : '<div class="news-card__decor"><span class="news-card__decor-icon">' + icon('calendar') + '</span><span class="news-card__decor-word" aria-hidden="true">+</span></div>';
      return (
        '<article class="news-card reveal" style="--delay:' + (index * 80) + 'ms">' +
          media +
          '<div class="news-card__body">' +
            '<div class="news-card__meta"><span class="news-tag">' + esc(item.tag) + '</span><span>' + esc(item.date) + '</span></div>' +
            '<h3 class="news-card__title">' + esc(item.title) + '</h3>' +
            '<p class="news-card__excerpt">' + esc(item.excerpt) + '</p>' +
            '<button class="news-card__more" type="button" data-action="open-news" data-index="' + index + '">' + esc(section.readLabel) + icon('arrowRight') + '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    return (
      '<section class="section" id="news" aria-labelledby="news-title">' +
        '<div class="container">' +
          '<div class="section-head section-head--split">' +
            '<div class="section-head__main">' +
              '<span class="eyebrow reveal">' + esc(section.eyebrow) + '</span>' +
              '<h2 class="h2 reveal" id="news-title" style="--delay:60ms">' + esc(section.title) + '</h2>' +
              '<p class="lead reveal" style="--delay:120ms">' + esc(section.lead) + '</p>' +
            '</div>' +
            '<a class="link-arrow reveal" href="' + esc(safeHref(section.allHref)) + '" target="_blank" rel="noopener">' + vkBadge() + esc(section.allLabel) + icon('arrowUpRight') + '</a>' +
          '</div>' +
          '<div class="news-grid">' + cards + '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderBenefits(c) {
    const section = c.benefitsSection;
    const items = (c.benefits || []).map((item, index) =>
      '<article class="benefit reveal" style="--delay:' + ((index % 3) * 70) + 'ms">' +
        '<div class="benefit__top"><span class="benefit__icon">' + icon(item.icon) + '</span><span class="benefit__num">' + pad2(index + 1) + '</span></div>' +
        '<h3>' + esc(item.title) + '</h3>' +
        '<p>' + esc(item.text) + '</p>' +
      '</article>'
    ).join('');
    return (
      '<section class="section section--paper" id="benefits" aria-labelledby="benefits-title">' +
        '<div class="container">' +
          '<div class="section-head section-head--split">' +
            '<div class="section-head__main">' +
              '<span class="eyebrow reveal">' + esc(section.eyebrow) + '</span>' +
              '<h2 class="h2 reveal" id="benefits-title" style="--delay:60ms">' + esc(section.title) + '</h2>' +
            '</div>' +
            '<p class="lead reveal" style="--delay:120ms;max-width:420px">' + esc(section.lead) + '</p>' +
          '</div>' +
          '<div class="benefits-grid">' + items + '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderTeamCard(member, index) {
    const photo = safeImg(member.photo);
    const isStaff = member.group !== 'doctors';
    return (
      '<article class="team-card' + (isStaff ? ' team-card--staff' : '') + ' reveal" style="--delay:' + ((index % 4) * 70) + 'ms">' +
        '<div class="team-card__photo">' + (photo ? '<img src="' + esc(photo) + '" alt="' + esc(member.name) + '" width="260" height="260" loading="lazy" decoding="async">' : '') + '</div>' +
        '<div class="team-card__body">' +
          '<span class="team-card__role">' + esc(member.role) + '</span>' +
          '<h3 class="team-card__name">' + esc(member.name) + '</h3>' +
          (member.experience ? '<div class="team-card__exp">' + icon('award') + '<span>' + esc(state.content.teamSection.experienceLabel) + ':</span> ' + esc(member.experience) + '</div>' : '') +
          (member.education ? '<div class="team-card__edu">' + esc(member.education) + '</div>' : '') +
        '</div>' +
      '</article>'
    );
  }

  function renderTeam(c) {
    const section = c.teamSection;
    const team = c.team || [];
    const doctors = team.filter((m) => m.group === 'doctors');
    const staff = team.filter((m) => m.group !== 'doctors');

    const ctaTile =
      '<article class="team-cta reveal" style="--delay:210ms">' +
        '<div><span class="team-cta__icon">' + icon('calendar') + '</span>' +
        '<h3 style="margin-top:18px">Хотите записаться?</h3>' +
        '<p style="margin-top:10px">Подберём врача и удобное время — просто позвоните или оставьте заявку.</p>' +
        '<ul class="team-cta__list"><li>' + icon('check') + 'Подберём врача под задачу</li><li>' + icon('check') + 'Подскажем свободное время</li><li>' + icon('check') + 'Обсудим план и стоимость заранее</li></ul></div>' +
        '<a class="btn btn--light btn--sm" href="#booking">' + esc(c.hero.primaryCta) + icon('arrowRight', 'icon-arrow') + '</a>' +
      '</article>';

    const doctorsHtml = doctors.map((m, i) => renderTeamCard(m, i)).join('') + (doctors.length % 4 !== 0 ? ctaTile : '');
    const staffHtml = staff.map((m, i) => renderTeamCard(m, i)).join('');

    return (
      '<section class="section" id="team" aria-labelledby="team-title">' +
        '<div class="container">' +
          '<div class="section-head section-head--split">' +
            '<div class="section-head__main">' +
              '<span class="eyebrow reveal">' + esc(section.eyebrow) + '</span>' +
              '<h2 class="h2 reveal" id="team-title" style="--delay:60ms">' + esc(section.title) + '</h2>' +
              '<p class="lead reveal" style="--delay:120ms">' + esc(section.lead) + '</p>' +
            '</div>' +
          '</div>' +
          (doctors.length
            ? '<div class="team-group"><div class="team-group__label">' + esc(section.doctorsLabel) + '</div><div class="team-grid">' + doctorsHtml + '</div></div>'
            : '') +
          (staff.length
            ? '<div class="team-group"><div class="team-group__label">' + esc(section.staffLabel) + '</div><div class="team-grid">' + staffHtml + '</div></div>'
            : '') +
        '</div>' +
      '</section>'
    );
  }

  function renderPricePanel(c) {
    const p = c.prices;
    const isAdult = state.activePriceTab !== 'child';
    const rows = (isAdult ? p.adult : p.child) || [];
    const list = rows.map((row) =>
      '<div class="price-row"><span class="price-row__name">' + esc(row.name) + '</span><span class="price-row__dots" aria-hidden="true"></span><span class="price-row__price">' + esc(row.price) + '</span></div>'
    ).join('');
    return '<div class="price-panel" role="tabpanel">' + list + '<p class="price-note">' + esc(isAdult ? p.adultNote : p.childNote) + '</p></div>';
  }

  function renderPrices(c) {
    const p = c.prices;
    const isAdult = state.activePriceTab !== 'child';
    return (
      '<section class="section section--paper" id="prices" aria-labelledby="prices-title">' +
        '<div class="container prices__grid">' +
          '<div class="prices__intro">' +
            '<span class="eyebrow reveal">' + esc(p.eyebrow) + '</span>' +
            '<h2 class="h2 reveal" id="prices-title" style="--delay:60ms">' + esc(p.title) + '</h2>' +
            '<p class="lead reveal" style="--delay:120ms">' + esc(p.lead) + '</p>' +
            '<div class="prices__updated reveal" style="--delay:150ms">' + icon('calendar') + esc(p.updatedLabel) + '</div>' +
            '<div class="prices__downloads reveal" style="--delay:180ms">' +
              '<a class="btn btn--outline" href="' + esc(safeHref(p.pdfAdult)) + '" target="_blank" rel="noopener">' + icon('doc') + esc(p.pdfAdultLabel) + '</a>' +
              '<a class="btn btn--outline" href="' + esc(safeHref(p.pdfChild)) + '" target="_blank" rel="noopener">' + icon('doc') + esc(p.pdfChildLabel) + '</a>' +
            '</div>' +
            '<p class="prices__disclaimer reveal" style="--delay:210ms">' + esc(p.disclaimer) + '</p>' +
          '</div>' +
          '<div class="price-card reveal" style="--delay:120ms">' +
            '<div class="price-tabs" role="tablist" aria-label="Прейскурант">' +
              '<button class="price-tab' + (isAdult ? ' is-active' : '') + '" type="button" role="tab" aria-selected="' + (isAdult ? 'true' : 'false') + '" data-action="price-tab" data-tab="adult">' + esc(p.adultTab) + '</button>' +
              '<button class="price-tab' + (!isAdult ? ' is-active' : '') + '" type="button" role="tab" aria-selected="' + (!isAdult ? 'true' : 'false') + '" data-action="price-tab" data-tab="child">' + esc(p.childTab) + '</button>' +
            '</div>' +
            '<div class="price-list" id="price-panel">' + renderPricePanel(c) + '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderReviews(c) {
    const section = c.reviewsSection;
    const cards = (c.reviews || []).map((review, index) =>
      '<article class="review-card reveal" style="--delay:' + ((index % 2) * 80) + 'ms">' +
        '<span class="review-card__icon">' + icon('quote') + '</span>' +
        '<p class="review-card__text">' + esc(review.text) + '</p>' +
        '<div class="review-card__footer">' +
          '<span class="review-card__avatar" aria-hidden="true">' + esc(initials(review.name)) + '</span>' +
          '<span class="review-card__author"><strong>' + esc(review.name) + '</strong><span>' + esc(section.sourceLabel) + '</span></span>' +
        '</div>' +
      '</article>'
    ).join('');
    return (
      '<section class="section section--tint" id="reviews" aria-labelledby="reviews-title">' +
        '<div class="container">' +
          '<div class="section-head section-head--center">' +
            '<div class="section-head__main">' +
              '<span class="eyebrow reveal">' + esc(section.eyebrow) + '</span>' +
              '<h2 class="h2 reveal" id="reviews-title" style="--delay:60ms">' + esc(section.title) + '</h2>' +
              '<p class="lead reveal" style="--delay:120ms">' + esc(section.lead) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="reviews-grid">' + cards + '</div>' +
          '<div class="reviews__more reveal"><a class="btn btn--dark" href="' + esc(safeHref(section.vkHref)) + '" target="_blank" rel="noopener">' + vkBadge() + esc(section.vkLabel) + icon('arrowUpRight', 'icon-arrow') + '</a></div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderPartners(c) {
    const section = c.partnersSection;
    const partners = c.partners || [];
    if (!partners.length) return '';
    const group = partners.map((partner) => {
      const logo = safeImg(partner.logo);
      return '<div class="partner" title="' + esc(partner.name) + '">' +
        (logo ? '<img src="' + esc(logo) + '" alt="' + esc(partner.name) + '" loading="lazy" decoding="async">' : '<span>' + esc(partner.name) + '</span>') +
      '</div>';
    }).join('');
    return (
      '<section class="partners" id="partners" aria-labelledby="partners-title">' +
        '<div class="container">' +
          '<div class="section-head section-head--center">' +
            '<div class="section-head__main">' +
              '<span class="eyebrow reveal">' + esc(section.eyebrow) + '</span>' +
              '<h2 class="h2 reveal" id="partners-title" style="--delay:60ms">' + esc(section.title) + '</h2>' +
              '<p class="lead reveal" style="--delay:120ms">' + esc(section.lead) + '</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="marquee reveal" aria-label="Страховые партнёры">' +
          '<div class="marquee__track">' +
            '<div class="marquee__group">' + group + '</div>' +
            '<div class="marquee__group" aria-hidden="true">' + group + '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderFaq(c) {
    const section = c.faqSection;
    const items = (c.faq || []).map((item, index) => {
      const open = state.activeFaq === index;
      return (
        '<div class="faq-item' + (open ? ' is-open' : '') + '">' +
          '<button class="faq-q" type="button" data-action="toggle-faq" data-index="' + index + '" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="faq-a-' + index + '">' +
            '<span>' + esc(item.q) + '</span><span class="faq-icon">' + icon('plusSimple') + '</span>' +
          '</button>' +
          '<div class="faq-a" id="faq-a-' + index + '"><div class="faq-a__inner"><p>' + esc(item.a) + '</p></div></div>' +
        '</div>'
      );
    }).join('');
    return (
      '<section class="section" id="faq" aria-labelledby="faq-title">' +
        '<div class="container faq__grid">' +
          '<div class="faq__intro">' +
            '<span class="eyebrow reveal">' + esc(section.eyebrow) + '</span>' +
            '<h2 class="h2 reveal" id="faq-title" style="--delay:60ms">' + esc(section.title) + '</h2>' +
            '<p class="lead reveal" style="--delay:120ms">' + esc(section.lead) + '</p>' +
          '</div>' +
          '<div class="faq-list reveal" style="--delay:100ms">' + items + '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderContacts(c) {
    const cs = c.contactsSection || {};
    const contacts = c.contacts;
    const adultEmbed = safeFrameUrl(contacts.adultMapEmbed);
    const childEmbed = safeFrameUrl(contacts.childMapEmbed);
    const isAdultMap = state.activeMapTab !== 'child';
    const activeEmbed = isAdultMap ? adultEmbed : childEmbed;
    const activeLink = isAdultMap ? contacts.adultMapLink : contacts.childMapLink;
    const activeAddress = isAdultMap ? contacts.adultAddress : contacts.childAddress;

    const frame = activeEmbed
      ? '<iframe id="map-frame" src="' + esc(activeEmbed) + '" title="Карта: ' + esc(activeAddress) + '" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>'
      : '<div class="map-card__fallback">' + icon('pin') + '<span>Карта временно недоступна. Откройте адрес в Яндекс.Картах по ссылке выше.</span></div>';

    return (
      '<section class="section section--paper" id="contacts" aria-labelledby="contacts-title">' +
        '<div class="container">' +
          '<div class="section-head section-head--split">' +
            '<div class="section-head__main">' +
              '<span class="eyebrow reveal">' + esc(cs.eyebrow || 'Контакты') + '</span>' +
              '<h2 class="h2 reveal" id="contacts-title" style="--delay:60ms">' + esc(cs.title || 'Приходите в гости') + '</h2>' +
              '<p class="lead reveal" style="--delay:120ms">' + esc(cs.lead || '') + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="contacts__grid">' +
            '<div class="contacts__branches">' +
              '<article class="branch-card reveal">' +
                '<div class="branch-card__head"><span class="branch-card__icon">' + icon('tooth') + '</span><div><div class="branch-card__label">' + esc(cs.adultLabel || contacts.adultTitle) + '</div><div class="branch-card__title">' + esc(shortAddress(contacts.adultAddress)) + '</div></div></div>' +
                '<div class="branch-card__address">' + icon('pin') + '<span>' + esc(contacts.adultAddress) + '</span></div>' +
                '<a class="branch-card__phone" href="' + esc(safeHref(contacts.phoneAdultHref)) + '">' + icon('phone') + esc(contacts.phoneAdult) + '</a>' +
                '<div class="branch-card__hours"><span>' + icon('clock') + esc(contacts.hours) + '</span><span>' + esc(contacts.weekend) + '</span></div>' +
              '</article>' +
              '<article class="branch-card reveal" style="--delay:80ms">' +
                '<div class="branch-card__head"><span class="branch-card__icon branch-card__icon--sage">' + icon('family') + '</span><div><div class="branch-card__label">' + esc(cs.childLabel || contacts.childTitle) + '</div><div class="branch-card__title">' + esc(shortAddress(contacts.childAddress)) + '</div></div></div>' +
                '<div class="branch-card__address">' + icon('pin') + '<span>' + esc(contacts.childAddress) + '</span></div>' +
                '<a class="branch-card__phone" href="' + esc(safeHref(contacts.phoneChildHref)) + '">' + icon('phone') + esc(contacts.phoneChild) + '</a>' +
                '<div class="branch-card__hours"><span>' + icon('clock') + esc(contacts.hours) + '</span><span>' + esc(contacts.weekend) + '</span></div>' +
              '</article>' +
              '<div class="contacts__links reveal" style="--delay:120ms">' +
                '<a class="btn btn--outline" href="mailto:' + esc(contacts.email) + '">' + icon('mail') + esc(contacts.email) + '</a>' +
                '<a class="btn btn--dark" href="' + esc(safeHref(contacts.vk)) + '" target="_blank" rel="noopener">' + vkBadge() + esc(contacts.vkLabel) + '</a>' +
              '</div>' +
              '<p class="contacts__note reveal" style="--delay:140ms">' + esc(contacts.scheduleNote) + '</p>' +
            '</div>' +
            '<div class="map-card reveal" style="--delay:120ms">' +
              '<div class="map-card__bar">' +
                '<div class="map-tabs" role="tablist" aria-label="Адрес на карте">' +
                  '<button class="map-tab' + (isAdultMap ? ' is-active' : '') + '" type="button" role="tab" aria-selected="' + (isAdultMap ? 'true' : 'false') + '" data-action="map-tab" data-map="adult">' + icon('pin') + esc(shortAddress(contacts.adultAddress)) + '</button>' +
                  '<button class="map-tab' + (!isAdultMap ? ' is-active' : '') + '" type="button" role="tab" aria-selected="' + (!isAdultMap ? 'true' : 'false') + '" data-action="map-tab" data-map="child">' + icon('pin') + esc(shortAddress(contacts.childAddress)) + '</button>' +
                '</div>' +
                '<a class="map-card__link" id="map-open-link" href="' + esc(safeHref(activeLink)) + '" target="_blank" rel="noopener">' + esc(cs.mapOpenLabel || 'Открыть в Яндекс.Картах') + icon('arrowUpRight') + '</a>' +
              '</div>' +
              '<div class="map-card__frame" id="map-frame-wrap">' + frame + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="contacts__notes">' +
            '<div class="info-note reveal"><span class="info-note__icon">' + icon('info') + '</span><div><strong>' + esc(cs.qualityTitle || 'Качество обслуживания') + '</strong><p>' + esc(contacts.qualityNote) + '</p></div></div>' +
            '<div class="info-note reveal" style="--delay:80ms"><span class="info-note__icon">' + icon('shield') + '</span><div><strong>' + esc(cs.omsTitle || 'Платные услуги и ОМС') + '</strong><p>' + esc(contacts.omsNote) + '</p></div></div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderBooking(c) {
    const b = c.booking;
    const contacts = c.contacts;
    const serviceOptions = (c.services || []).map((service) =>
      '<option value="' + esc(service.title) + '">' + esc(service.title) + '</option>'
    ).join('');
    const timeOptions = (b.timeOptions || []).map((option) =>
      '<option value="' + esc(option) + '">' + esc(option) + '</option>'
    ).join('');

    return (
      '<section class="booking" id="booking" aria-labelledby="booking-title">' +
        '<div class="container booking__grid">' +
          '<div class="booking__intro">' +
            '<span class="eyebrow eyebrow--light reveal">' + esc(b.eyebrow) + '</span>' +
            '<h2 class="h2 reveal" id="booking-title" style="--delay:60ms">' + esc(b.title) + '</h2>' +
            '<p class="lead reveal" style="--delay:120ms">' + esc(b.lead) + '</p>' +
            '<div class="booking__contacts reveal" style="--delay:160ms">' +
              '<a class="booking-contact" href="' + esc(safeHref(contacts.phoneAdultHref)) + '"><small>' + esc(contacts.adultTitle) + '</small><strong>' + esc(contacts.phoneAdult) + '</strong><span>' + esc(contacts.adultAddress) + '</span></a>' +
              '<a class="booking-contact" href="' + esc(safeHref(contacts.phoneChildHref)) + '"><small>' + esc(contacts.childTitle) + '</small><strong>' + esc(contacts.phoneChild) + '</strong><span>' + esc(contacts.childAddress) + '</span></a>' +
            '</div>' +
            '<div class="booking__direct reveal" style="--delay:200ms">' +
              '<div class="booking__direct-title">' + esc(b.contactTitle) + '</div>' +
              '<div class="booking__direct-text">' + esc(b.contactText) + '</div>' +
              '<div class="booking__direct-links">' +
                '<a class="btn btn--ghost-light btn--sm" href="' + esc(safeHref(contacts.vkChat)) + '" target="_blank" rel="noopener">' + vkBadge() + 'Написать во ВКонтакте</a>' +
                '<a class="btn btn--ghost-light btn--sm" href="mailto:' + esc(contacts.email) + '">' + icon('mail') + esc(contacts.email) + '</a>' +
              '</div>' +
            '</div>' +
            '<p class="booking__note reveal" style="--delay:240ms">' + icon('info') + '<span>' + esc(b.note) + '</span></p>' +
          '</div>' +
          '<form class="booking-form reveal" id="booking-form" style="--delay:160ms" novalidate>' +
            '<div class="booking-form__grid">' +
              '<div class="field" data-field="name">' +
                '<label for="bf-name">' + esc(b.nameLabel) + '</label>' +
                '<input id="bf-name" name="name" type="text" autocomplete="name" placeholder="' + esc(b.namePlaceholder) + '" required>' +
                '<span class="field__error" id="bf-name-error">Укажите имя</span>' +
              '</div>' +
              '<div class="field" data-field="phone">' +
                '<label for="bf-phone">' + esc(b.phoneLabel) + '</label>' +
                '<input id="bf-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="' + esc(b.phonePlaceholder) + '" required>' +
                '<span class="field__error" id="bf-phone-error">Укажите телефон для связи</span>' +
              '</div>' +
              '<div class="field field--full">' +
                '<span class="field__label">' + esc(b.patientLabel) + '</span>' +
                '<div class="segmented" role="radiogroup" aria-label="' + esc(b.patientLabel) + '">' +
                  '<label class="seg-option"><input type="radio" name="patient" value="adult" checked><span>' + icon('tooth') + esc(b.adultOption) + '</span></label>' +
                  '<label class="seg-option"><input type="radio" name="patient" value="child"><span>' + icon('family') + esc(b.childOption) + '</span></label>' +
                '</div>' +
              '</div>' +
              '<div class="field field--full">' +
                '<label for="bf-service">' + esc(b.serviceLabel) + '</label>' +
                '<select id="bf-service" name="service"><option value="">' + esc(b.servicePlaceholder) + '</option>' + serviceOptions + '</select>' +
              '</div>' +
              '<div class="field" data-field="date">' +
                '<label for="bf-date">' + esc(b.dateLabel) + '</label>' +
                '<input id="bf-date" name="date" type="date">' +
              '</div>' +
              '<div class="field">' +
                '<label for="bf-time">' + esc(b.timeLabel) + '</label>' +
                '<select id="bf-time" name="time">' + timeOptions + '</select>' +
              '</div>' +
              '<div class="field field--full">' +
                '<label for="bf-comment">' + esc(b.commentLabel) + '</label>' +
                '<textarea id="bf-comment" name="comment" rows="3" placeholder="' + esc(b.commentPlaceholder) + '"></textarea>' +
              '</div>' +
              '<div class="field field--full">' +
                '<label class="consent" for="bf-consent"><input id="bf-consent" name="consent" type="checkbox" required><span>' + esc(b.consentLabel) + '</span></label>' +
              '</div>' +
              '<div class="field--full booking-form__submit">' +
                '<button class="btn btn--primary btn--lg btn--block" type="submit">' + esc(b.submitLabel) + icon('arrowRight', 'icon-arrow') + '</button>' +
              '</div>' +
            '</div>' +
          '</form>' +
        '</div>' +
      '</section>'
    );
  }

  function renderOverlays() {
    return (
      '<div class="modal" id="modal" aria-hidden="true">' +
        '<div class="modal__backdrop" data-action="close-modal"></div>' +
        '<div class="modal__panel" id="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modal-title"></div>' +
      '</div>'
    );
  }

  function renderMain(c) {
    return renderHero(c) + renderAbout(c) + renderServices(c) + renderPromo(c) + renderNews(c) +
      renderBenefits(c) + renderTeam(c) + renderPrices(c) + renderReviews(c) + renderPartners(c) +
      renderFaq(c) + renderContacts(c) + renderBooking(c);
  }

  /* ======================================================================
     MODALS
     ====================================================================== */

  function closeButton() {
    return '<button class="modal__close" type="button" data-action="close-modal" aria-label="Закрыть окно">' + icon('x') + '</button>';
  }

  function renderModalContent() {
    const c = state.content;
    const modal = state.modal;
    if (!c || !modal) return '';

    if (modal.type === 'service') {
      const service = (c.services || []).find((item) => item.id === modal.id);
      if (!service) return '';
      return closeButton() +
        '<span class="modal__icon">' + icon(service.icon) + '</span>' +
        '<div class="modal__tag"><span class="news-tag">' + esc(CATEGORY_LABELS[service.category] || 'Услуга') + '</span></div>' +
        '<h2 class="modal__title" id="modal-title">' + esc(service.title) + '</h2>' +
        '<div class="modal__body">' + paragraphs(service.full || service.short) + '</div>' +
        '<div class="modal__actions">' +
          '<button class="btn btn--primary" type="button" data-action="book-service" data-id="' + esc(service.id) + '">' + esc(c.servicesSection.bookLabel) + icon('arrowRight', 'icon-arrow') + '</button>' +
          '<a class="btn btn--outline" href="' + esc(safeHref(c.contacts.phoneAdultHref)) + '">' + icon('phone') + esc(c.contacts.phoneAdult) + '</a>' +
        '</div>';
    }

    if (modal.type === 'news') {
      const item = (c.news || [])[modal.index];
      if (!item) return '';
      const image = safeImg(item.image);
      return closeButton() +
        '<div class="modal__tag"><span class="news-tag">' + esc(item.tag) + '</span><span style="font-size:12.5px;color:var(--muted)">' + esc(item.date) + '</span></div>' +
        '<h2 class="modal__title" id="modal-title">' + esc(item.title) + '</h2>' +
        (image ? '<img src="' + esc(image) + '" alt="' + esc(item.title) + '" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:20px;margin-top:18px">' : '') +
        '<div class="modal__body">' + paragraphs(item.text || item.excerpt) + '</div>' +
        '<div class="modal__actions">' +
          (item.link ? '<a class="btn btn--primary" href="' + esc(safeHref(item.link)) + '" target="_blank" rel="noopener">' + esc(item.linkLabel || 'Подробнее') + icon('arrowUpRight', 'icon-arrow') + '</a>' : '') +
          '<button class="btn btn--outline" type="button" data-action="close-modal">Закрыть</button>' +
        '</div>';
    }

    if (modal.type === 'booking' && state.lastBooking) {
      const b = c.booking;
      const booking = state.lastBooking;
      const callHref = booking.patient === 'child' ? c.contacts.phoneChildHref : c.contacts.phoneAdultHref;
      const mailHref = 'mailto:' + c.contacts.email + '?subject=' + encodeURIComponent('Запись на приём — ' + booking.name) + '&body=' + encodeURIComponent(booking.message);
      return closeButton() +
        '<span class="modal__icon">' + icon('checkCircle') + '</span>' +
        '<h2 class="modal__title" id="modal-title">' + esc(b.successTitle) + '</h2>' +
        '<p class="modal__body" style="display:block">' + esc(b.successText) + '</p>' +
        '<div class="modal__message" id="booking-message">' + esc(booking.message) + '</div>' +
        '<div class="modal__actions">' +
          '<a class="btn btn--primary" href="' + esc(safeHref(c.contacts.vkChat)) + '" target="_blank" rel="noopener" data-action="copy-booking">' + vkBadge() + esc(b.vkButtonLabel) + icon('arrowUpRight', 'icon-arrow') + '</a>' +
          '<a class="btn btn--outline" href="' + esc(safeHref(mailHref)) + '">' + icon('mail') + esc(b.emailButtonLabel) + '</a>' +
          '<a class="btn btn--outline" href="' + esc(safeHref(callHref)) + '">' + icon('phone') + esc(b.callButtonLabel) + '</a>' +
          '<button class="btn btn--outline" type="button" data-action="copy-booking">' + icon('copy') + esc(b.copyLabel) + '</button>' +
        '</div>' +
        '<p class="modal__hint">' + esc(c.booking.note) + '</p>';
    }

    return '';
  }

  function openModal(modal, trigger) {
    state.modal = modal;
    state.lastFocus = trigger || document.activeElement;
    const overlay = $('#modal');
    const panel = $('#modal-panel');
    if (!overlay || !panel) return;
    panel.innerHTML = renderModalContent();
    panel.scrollTop = 0;
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    window.setTimeout(() => {
      const closeBtn = $('.modal__close', panel);
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }, 60);
  }

  function closeModal() {
    const overlay = $('#modal');
    if (!overlay || !overlay.classList.contains('is-open')) return;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    state.modal = null;
    const menu = $('#mobile-menu');
    if (!menu || !menu.classList.contains('is-open')) document.body.classList.remove('no-scroll');
    const focusTarget = state.lastFocus;
    state.lastFocus = null;
    if (focusTarget && document.contains(focusTarget) && typeof focusTarget.focus === 'function') {
      focusTarget.focus({ preventScroll: true });
    }
  }

  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) { /* fallback below */ }
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch (error) {
      return false;
    }
  }

  /* ======================================================================
     INTERACTIONS
     ====================================================================== */

  function applyTheme(theme) {
    const root = document.documentElement.style;
    const t = theme || {};
    root.setProperty('--brand', safeColor(t.brand, '#A62639'));
    root.setProperty('--brand-dark', safeColor(t.brandDark, '#7C1B2B'));
    root.setProperty('--bg', safeColor(t.bg, '#F7F2EC'));
    root.setProperty('--ink', safeColor(t.ink, '#241B1D'));
    root.setProperty('--sage', safeColor(t.sage, '#3E6B5C'));
  }

  function applyMeta(c) {
    document.title = c.meta && c.meta.title ? c.meta.title : 'Стоматологическая клиника «Дента+» в Глазове';
    const desc = c.meta && c.meta.description ? c.meta.description : '';
    let metaDesc = $('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', desc);
    const ogTitle = $('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', (c.meta && c.meta.title) || document.title);
    const ogDesc = $('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', desc);
    const themeMeta = $('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', safeColor(c.theme && c.theme.bg, '#F7F2EC'));
  }

  function initReveal() {
    const elements = $$('.reveal:not(.is-visible)');
    if (!elements.length) return;
    if (reduceMotion() || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    if (!state.revealObserver) {
      state.revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            state.revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    }
    elements.forEach((el) => state.revealObserver.observe(el));
  }

  function startCountdown() {
    window.clearInterval(state.countdownTimer);
    state.countdownTimer = null;
    const wrap = $('#promo-countdown');
    if (!wrap) return;
    const end = new Date(wrap.getAttribute('data-end')).getTime();
    if (isNaN(end)) return;
    const expired = $('#promo-expired');
    const boxes = wrap.querySelectorAll('.count-box');
    const label = wrap.querySelector('.promo__countdown-label');

    function tick() {
      const diff = end - Date.now();
      if (diff <= 0) {
        boxes.forEach((box) => { box.hidden = true; });
        if (label) label.hidden = true;
        if (expired) expired.hidden = false;
        window.clearInterval(state.countdownTimer);
        state.countdownTimer = null;
        return;
      }
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);
      const values = { days: days, hours: hours, minutes: minutes, seconds: seconds };
      wrap.querySelectorAll('[data-unit]').forEach((el) => {
        el.textContent = pad2(values[el.getAttribute('data-unit')] || 0);
      });
    }
    tick();
    if (end > Date.now()) state.countdownTimer = window.setInterval(tick, 1000);
  }

  function updateHeaderState() {
    const header = $('#site-header-bar');
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 10);
    const bar = $('.mobile-bar');
    if (bar) bar.classList.toggle('is-visible', window.scrollY > 520);
  }

  function updateScrollSpy() {
    const links = $$('.nav__link');
    if (!links.length) return;
    const probe = window.scrollY + (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10) || 78) + 140;
    let current = '';
    links.forEach((link) => {
      const href = link.getAttribute('data-nav') || '';
      if (!href.startsWith('#') || href.length < 2) return;
      const target = document.getElementById(href.slice(1));
      if (target && target.offsetTop <= probe) current = href;
    });
    links.forEach((link) => link.classList.toggle('is-active', link.getAttribute('data-nav') === current));
  }

  function onScroll() {
    if (state.scrollTicking) return;
    state.scrollTicking = true;
    window.requestAnimationFrame(() => {
      updateHeaderState();
      updateScrollSpy();
      state.scrollTicking = false;
    });
  }

  function openMobileMenu() {
    const menu = $('#mobile-menu');
    const burger = $('.burger');
    if (!menu) return;
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    if (burger) burger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
    const closeBtn = $('.mobile-menu__close', menu);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closeMobileMenu() {
    const menu = $('#mobile-menu');
    const burger = $('.burger');
    if (!menu || !menu.classList.contains('is-open')) return;
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    if (burger) {
      burger.setAttribute('aria-expanded', 'false');
      burger.focus({ preventScroll: true });
    }
    const modal = $('#modal');
    if (!modal || !modal.classList.contains('is-open')) document.body.classList.remove('no-scroll');
  }

  function filterServices(filter) {
    state.activeFilter = filter;
    $$('.filter-btn').forEach((btn) => {
      const active = btn.getAttribute('data-filter') === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    $$('.service-card').forEach((card) => {
      const show = filter === 'all' || card.getAttribute('data-category') === filter;
      card.classList.toggle('is-hidden', !show);
      if (show) card.classList.add('is-visible');
    });
  }

  function switchPriceTab(tab) {
    if (tab !== 'adult' && tab !== 'child') return;
    state.activePriceTab = tab;
    $$('.price-tab').forEach((btn) => {
      const active = btn.getAttribute('data-tab') === tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    const panel = $('#price-panel');
    if (panel && state.content) panel.innerHTML = renderPricePanel(state.content);
  }

  function switchMapTab(tab) {
    if (tab !== 'adult' && tab !== 'child') return;
    state.activeMapTab = tab;
    const c = state.content;
    const contacts = c.contacts;
    const isAdult = tab === 'adult';
    $$('.map-tab').forEach((btn) => {
      const active = btn.getAttribute('data-map') === tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    const embed = safeFrameUrl(isAdult ? contacts.adultMapEmbed : contacts.childMapEmbed);
    const address = isAdult ? contacts.adultAddress : contacts.childAddress;
    const wrap = $('#map-frame-wrap');
    if (wrap) {
      wrap.innerHTML = embed
        ? '<iframe id="map-frame" src="' + esc(embed) + '" title="Карта: ' + esc(address) + '" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>'
        : '<div class="map-card__fallback">' + icon('pin') + '<span>Карта временно недоступна. Откройте адрес в Яндекс.Картах по ссылке выше.</span></div>';
    }
    const link = $('#map-open-link');
    if (link) link.setAttribute('href', safeHref(isAdult ? contacts.adultMapLink : contacts.childMapLink));
  }

  function toggleFaq(index) {
    const items = $$('.faq-item');
    if (!items.length) return;
    state.activeFaq = state.activeFaq === index ? -1 : index;
    items.forEach((item, i) => {
      const open = i === state.activeFaq;
      item.classList.toggle('is-open', open);
      const btn = $('.faq-q', item);
      if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  function setFieldError(fieldName, message) {
    const wrapper = $('[data-field="' + fieldName + '"]');
    if (!wrapper) return;
    wrapper.classList.toggle('has-error', !!message);
    const error = $('.field__error', wrapper);
    if (error && message) error.textContent = message;
  }

  function clearFormErrors(form) {
    $$('.has-error', form).forEach((el) => el.classList.remove('has-error'));
  }

  function handleBookingSubmit(form) {
    const c = state.content;
    const b = c.booking;
    const nameInput = $('#bf-name', form);
    const phoneInput = $('#bf-phone', form);
    const serviceInput = $('#bf-service', form);
    const dateInput = $('#bf-date', form);
    const timeInput = $('#bf-time', form);
    const commentInput = $('#bf-comment', form);
    const consentInput = $('#bf-consent', form);
    const patientInput = form.querySelector('input[name="patient"]:checked');

    clearFormErrors(form);
    let firstInvalid = null;
    const name = nameInput.value.trim();
    if (name.length < 2) {
      setFieldError('name', 'Пожалуйста, укажите имя');
      firstInvalid = firstInvalid || nameInput;
    }
    const phoneDigits = phoneInput.value.replace(/\D/g, '');
    if (phoneDigits.length !== 11) {
      setFieldError('phone', 'Укажите телефон в формате +7 (___) ___-__-__');
      firstInvalid = firstInvalid || phoneInput;
    }
    if (dateInput.value) {
      const chosen = new Date(dateInput.value + 'T00:00:00');
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen < today) {
        setFieldError('date', 'Выберите сегодняшнюю или будущую дату');
        firstInvalid = firstInvalid || dateInput;
      }
    }
    if (!consentInput.checked) {
      const consentLabel = consentInput.closest('.consent');
      if (consentLabel) consentLabel.classList.add('has-error');
      firstInvalid = firstInvalid || consentInput;
    }
    if (firstInvalid) {
      firstInvalid.focus({ preventScroll: false });
      return;
    }

    const patient = patientInput ? patientInput.value : 'adult';
    const lines = [
      'Здравствуйте! Хочу записаться на приём в «Дента+».',
      'Имя: ' + name,
      'Телефон: ' + phoneInput.value.trim(),
      'Пациент: ' + (patient === 'child' ? b.childOption : b.adultOption),
      'Услуга: ' + (serviceInput.value || b.servicePlaceholder),
      'Желаемая дата: ' + (dateInput.value ? formatDateRu(dateInput.value) : 'не указана'),
      'Удобное время: ' + (timeInput.value || 'любое'),
      'Комментарий: ' + (commentInput.value.trim() || '—')
    ];
    const message = lines.join('\n');
    state.lastBooking = { name: name, phone: phoneInput.value.trim(), patient: patient, message: message };
    copyText(message).then((ok) => {
      if (ok) showToast(b.copiedLabel);
    });
    openModal({ type: 'booking' }, form.querySelector('button[type="submit"]'));
  }

  function bookService(serviceId) {
    const c = state.content;
    const service = (c.services || []).find((item) => item.id === serviceId);
    closeModal();
    const select = $('#bf-service');
    if (select && service) select.value = service.title;
    const target = $('#booking');
    if (target) target.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
    window.setTimeout(() => {
      const name = $('#bf-name');
      if (name) name.focus({ preventScroll: true });
    }, reduceMotion() ? 50 : 650);
  }

  function handleClick(event) {
    const actionEl = event.target.closest('[data-action]');
    if (actionEl) {
      const action = actionEl.getAttribute('data-action');
      if (action === 'open-mobile-menu') { openMobileMenu(); return; }
      if (action === 'close-mobile-menu') { closeMobileMenu(); return; }
      if (action === 'open-service') { openModal({ type: 'service', id: actionEl.getAttribute('data-id') }, actionEl); return; }
      if (action === 'open-news') { openModal({ type: 'news', index: parseInt(actionEl.getAttribute('data-index'), 10) || 0 }, actionEl); return; }
      if (action === 'close-modal') { closeModal(); return; }
      if (action === 'filter-services') { filterServices(actionEl.getAttribute('data-filter') || 'all'); return; }
      if (action === 'price-tab') { switchPriceTab(actionEl.getAttribute('data-tab')); return; }
      if (action === 'map-tab') { switchMapTab(actionEl.getAttribute('data-map')); return; }
      if (action === 'toggle-faq') { toggleFaq(parseInt(actionEl.getAttribute('data-index'), 10) || 0); return; }
      if (action === 'book-service') { bookService(actionEl.getAttribute('data-id')); return; }
      if (action === 'copy-booking') {
        if (state.lastBooking) {
          copyText(state.lastBooking.message).then((ok) => {
            if (ok) showToast(state.content.booking.copiedLabel);
          });
        }
        return;
      }
    }
    const mobileLink = event.target.closest('.mobile-menu a[href]');
    if (mobileLink) closeMobileMenu();
  }

  function handleKeydown(event) {
    if (event.key === 'Escape') {
      const modal = $('#modal');
      if (modal && modal.classList.contains('is-open')) { closeModal(); return; }
      const menu = $('#mobile-menu');
      if (menu && menu.classList.contains('is-open')) { closeMobileMenu(); return; }
    }
    if (event.key === 'Tab') {
      const modal = $('#modal');
      if (!modal || !modal.classList.contains('is-open')) return;
      const panel = $('#modal-panel');
      const focusable = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', panel)
        .filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    if ((event.key === 'Enter' || event.key === ' ') && event.target && event.target.matches) {
      const roleTarget = event.target.closest('[data-action][role="button"]');
      if (roleTarget && event.target === roleTarget) {
        event.preventDefault();
        roleTarget.click();
      }
    }
  }

  function handleInput(event) {
    const target = event.target;
    if (!target || !target.id) return;
    if (target.id === 'bf-phone') {
      const formatted = formatPhoneInput(target.value);
      if (target.value !== formatted) target.value = formatted;
    }
    if (target.closest && target.closest('.field.has-error')) {
      const field = target.closest('.field');
      field.classList.remove('has-error');
    }
    if (target.id === 'bf-consent') {
      const consent = target.closest('.consent');
      if (consent) consent.classList.remove('has-error');
    }
  }

  function handleSubmit(event) {
    if (event.target && event.target.id === 'booking-form') {
      event.preventDefault();
      handleBookingSubmit(event.target);
    }
  }

  function bindGlobalEvents() {
    if (window.__dentaEventsBound) return;
    window.__dentaEventsBound = true;
    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKeydown);
    document.addEventListener('input', handleInput);
    document.addEventListener('change', handleInput);
    document.addEventListener('submit', handleSubmit);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('message', (event) => {
      if (!state.previewMode || event.source !== window.parent) return;
      if (event.data && event.data.type === 'denta:preview' && window.DentaContent && window.DentaContent.isContent(event.data.content)) {
        applyContent(event.data.content, true);
      }
    });
  }

  function prepareDateInput() {
    const input = $('#bf-date');
    if (!input) return;
    const now = new Date();
    const min = now.getFullYear() + '-' + pad2(now.getMonth() + 1) + '-' + pad2(now.getDate());
    input.setAttribute('min', min);
  }

  /* ======================================================================
     APPLY / INIT
     ====================================================================== */

  function applyContent(content, isPreviewUpdate) {
    if (!content || !window.DentaContent || !window.DentaContent.isContent(content)) return;
    state.content = content;
    if (state.activeFaq >= (content.faq || []).length) state.activeFaq = 0;
    if (state.activeFilter !== 'all' && !SERVICE_CATEGORIES.some((cat) => cat.id === state.activeFilter)) state.activeFilter = 'all';
    applyTheme(content.theme);
    applyMeta(content);

    const headerHost = $('#site-header');
    const mainHost = $('#main');
    const footerHost = $('#site-footer');
    const overlaysHost = $('#overlays');
    if (headerHost) headerHost.innerHTML = renderHeader(content);
    if (mainHost) mainHost.innerHTML = renderMain(content);
    if (footerHost) footerHost.innerHTML = renderFooter(content);
    if (overlaysHost) overlaysHost.innerHTML = renderOverlays();

    document.body.classList.remove('no-scroll');
    state.modal = null;
    state.lastFocus = null;

    prepareDateInput();
    startCountdown();
    initReveal();
    updateHeaderState();
    updateScrollSpy();
    if (!isPreviewUpdate) window.scrollTo(0, 0);
    document.documentElement.setAttribute('data-site-source', state.previewMode ? 'preview' : 'site');
  }

  async function init() {
    document.body.id = 'top';
    bindGlobalEvents();
    try {
      const loaded = await window.DentaContent.loadSiteContent();
      state.previewMode = loaded.source === 'preview';
      document.documentElement.setAttribute('data-content-source', loaded.source);
      applyContent(loaded.content);
      if (loaded.error) console.warn('Опубликованный контент недоступен, показан локальный:', loaded.error.message || loaded.error);
    } catch (error) {
      const main = $('#main');
      if (main) {
        main.innerHTML = '<div class="page-loader"><div class="page-loader__logo">Дента<span>+</span></div><div class="page-loader__hint">Не удалось загрузить сайт. Обновите страницу или позвоните нам: +7 963 548-31-42.</div></div>';
      }
      console.error(error);
    }
  }

  window.DentaApp = {
    applyContent: applyContent,
    getContent: () => state.content
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
