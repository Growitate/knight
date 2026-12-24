import { content } from '../content.js';

/**
 * Helpers for placeholder detection and safe URL construction
 */
function isPlaceholder(value) {
  if (!value || typeof value !== 'string') return true;
  const trimmed = value.trim();
  return (
    trimmed.length === 0 ||
    trimmed.startsWith('[Placeholder') ||
    trimmed.includes('your-profile') ||
    trimmed.includes('XXXXX') ||
    trimmed.includes('XXXXXXXXXX')
  );
}

function extractPhoneDigits(raw) {
  if (isPlaceholder(raw)) return '';
  return raw.replace(/[^\d]/g, '');
}

function getWhatsAppBaseUrl(details) {
  if (!details) return '';
  if (!isPlaceholder(details.whatsappUrl) && /^https?:\/\//i.test(details.whatsappUrl.trim())) {
    return details.whatsappUrl.trim().replace(/\/+$/, '');
  }
  const digits = extractPhoneDigits(details.whatsappNumber);
  return digits ? `https://wa.me/${digits}` : 'https://wa.me/';
}

function buildWhatsAppUrl(target, messageText) {
  const encoded = encodeURIComponent(messageText || '');
  if (!isPlaceholder(target) && /^https?:\/\//i.test(target.trim())) {
    const base = target.trim().replace(/\/+$/, '');
    if (!encoded) return base;
    return `${base}${base.includes('?') ? '&' : '?'}text=${encoded}`;
  }
  const digits = extractPhoneDigits(target);
  return digits
    ? `https://wa.me/${digits}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}

function setText(selector, value) {
  const el = document.querySelector(selector);
  if (el && typeof value === 'string') {
    el.textContent = value;
  }
}

function setLink(selector, linkObj) {
  const el = document.querySelector(selector);
  if (el && linkObj) {
    if (linkObj.label) el.textContent = linkObj.label;
    if (linkObj.href) el.href = linkObj.href;
  }
}

function setMetaContent(selector, value) {
  const el = document.querySelector(selector);
  if (el && value) {
    el.setAttribute('content', value);
  }
}

/**
 * Render logo or neutral labelled placeholder
 */
function renderLogoSlot(slotSelector, isDarkBand = false) {
  const slot = document.querySelector(slotSelector);
  if (!slot) return;

  slot.textContent = '';

  const createPlaceholder = () => {
    const badge = document.createElement('span');
    badge.className = isDarkBand
      ? 'logo-placeholder logo-placeholder--dark'
      : 'logo-placeholder';
    badge.setAttribute('aria-hidden', 'true');
    badge.textContent = content.brand.logoPlaceholderLabel || 'Logo';
    return badge;
  };

  const chosenSrc =
    isDarkBand && content.brand.logoDarkSrc && content.brand.logoDarkSrc.trim()
      ? content.brand.logoDarkSrc
      : content.brand.logoSrc;

  if (chosenSrc && chosenSrc.trim()) {
    const img = document.createElement('img');
    img.className = 'brand-logo-img';
    img.src = chosenSrc;
    img.alt = content.brand.logoAlt || content.brand.name;
    img.width = 40;
    img.height = 40;
    img.decoding = 'async';
    img.addEventListener('error', () => {
      slot.textContent = '';
      slot.appendChild(createPlaceholder());
    });
    slot.appendChild(img);
  } else {
    slot.appendChild(createPlaceholder());
  }
}

/**
 * Render portrait or visual image with graceful fallback placeholder
 */
function renderPortrait(containerSelector, portraitConfig, { lazy = false, editorial = false } = {}) {
  const figure = document.querySelector(containerSelector);
  if (!figure || !portraitConfig) return;

  const frame = figure.querySelector(editorial ? '.editorial-portrait-inner' : '.arch-card-frame');
  if (!frame) return;

  const createPlaceholder = () => {
    const wrap = document.createElement('div');
    wrap.className = editorial
      ? 'portrait-placeholder portrait-placeholder--editorial'
      : 'portrait-placeholder';

    if (editorial) {
      ['tl', 'tr', 'bl', 'br'].forEach((corner) => {
        const crop = document.createElement('span');
        crop.className = `placeholder-crop placeholder-crop--${corner}`;
        crop.setAttribute('aria-hidden', 'true');
        wrap.appendChild(crop);
      });
    }

    const badge = document.createElement('span');
    badge.className = 'placeholder-badge';
    badge.textContent = 'Photo placeholder';

    const title = document.createElement('strong');
    title.className = 'placeholder-title';
    title.textContent = portraitConfig.placeholderTitle || 'Visual placeholder';

    const meta = document.createElement('span');
    meta.className = 'placeholder-meta';
    meta.textContent = portraitConfig.placeholderMeta || '';

    wrap.append(badge, title, meta);
    return wrap;
  };

  frame.textContent = '';

  if (portraitConfig.src && portraitConfig.src.trim()) {
    const img = document.createElement('img');
    img.src = portraitConfig.src;
    img.alt = portraitConfig.alt || content.brand.name;
    img.decoding = 'async';
    if (lazy) {
      img.loading = 'lazy';
    } else {
      img.setAttribute('fetchpriority', 'high');
    }
    img.addEventListener('error', () => {
      frame.textContent = '';
      frame.appendChild(createPlaceholder());
    });
    frame.appendChild(img);
  } else {
    frame.appendChild(createPlaceholder());
  }
}

/**
 * Hydrate Shared Header, Footer, SEO & Mobile WhatsApp Dock across all 3 pages
 */
function hydrateSharedChrome(currentPage) {
  const pageSeo = content.seo?.[currentPage] || content.seo?.home;
  if (pageSeo) {
    document.title = pageSeo.title;
    setMetaContent('meta[name="description"]', pageSeo.description);
    setMetaContent('meta[property="og:title"]', pageSeo.title);
    setMetaContent('meta[property="og:description"]', pageSeo.description);
    setMetaContent('meta[property="og:image"]', content.seo.ogImage);
    setMetaContent('meta[name="twitter:title"]', pageSeo.title);
    setMetaContent('meta[name="twitter:description"]', pageSeo.description);
    setMetaContent('meta[name="twitter:image"]', content.seo.ogImage);
  }

  setText('[data-brand-wordmark]', content.brand.wordmark);
  setText('[data-footer-wordmark]', content.brand.wordmark);
  renderLogoSlot('[data-logo-slot]', false);
  renderLogoSlot('[data-logo-slot-footer]', true);

  const navList = document.querySelector('[data-nav-list]');
  const footerNav = document.querySelector('[data-footer-nav]');

  if (navList && Array.isArray(content.nav.links)) {
    navList.textContent = '';
    content.nav.links.forEach((item) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      const isActive = item.id === currentPage;
      a.className = isActive ? 'nav-link is-active' : 'nav-link';
      a.href = item.href;
      a.textContent = item.label;
      if (isActive) {
        a.setAttribute('aria-current', 'page');
      }
      li.appendChild(a);
      navList.appendChild(li);
    });
  }

  if (footerNav && Array.isArray(content.nav.links)) {
    footerNav.textContent = '';
    content.nav.links.forEach((item) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = item.href;
      a.textContent = item.label;
      if (item.id === currentPage) {
        a.setAttribute('aria-current', 'page');
      }
      li.appendChild(a);
      footerNav.appendChild(li);
    });
  }

  const navCta = document.querySelector('[data-nav-cta]');
  if (navCta && content.nav.cta) {
    navCta.textContent = content.nav.cta.label;
    navCta.href = currentPage === 'contact' ? '#enquiry-form' : content.nav.cta.href;
  }
  setText('[data-nav-toggle-label]', content.nav.mobileMenuLabel);

  // Mobile persistent WhatsApp button & bottom tab active state
  const quickPrefillUrl = buildWhatsAppUrl(
    content.contact.details.whatsappUrl || content.contact.details.whatsappNumber,
    content.contact.mobileStickyBar.prefillText
  );
  const mobileWaBtn = document.querySelector('[data-mobile-whatsapp-btn]');
  setText('[data-mobile-whatsapp-label]', content.contact.mobileStickyBar.label);
  if (mobileWaBtn) {
    mobileWaBtn.href = quickPrefillUrl;
  }

  document.querySelectorAll('[data-mobile-tab]').forEach((tabEl) => {
    const isTabActive = tabEl.dataset.mobileTab === currentPage;
    tabEl.classList.toggle('is-active', isTabActive);
    if (isTabActive) {
      tabEl.setAttribute('aria-current', 'page');
    } else {
      tabEl.removeAttribute('aria-current');
    }
  });

  // Footer
  setText('[data-footer-tagline]', content.footer.tagline);
  setText('[data-footer-copyright]', content.footer.copyright);
}

/**
 * Hydrate Page 1: HOME (/)
 */
function hydrateHomePage() {
  setText('[data-hero-eyebrow]', content.hero.eyebrow);
  setText('[data-hero-title]', content.hero.title);
  setText('[data-hero-subtitle]', content.hero.subtitle);
  setLink('[data-hero-primary-cta]', content.hero.primaryCta);
  setLink('[data-hero-secondary-cta]', content.hero.secondaryCta);

  renderPortrait('[data-hero-visual]', content.hero.visual, {
    lazy: false,
    editorial: false,
  });

  setText('[data-hero-focus-heading]', content.hero.focusHeading);
  const focusList = document.querySelector('[data-hero-focus-list]');
  if (focusList && Array.isArray(content.hero.focusAreas)) {
    focusList.textContent = '';
    content.hero.focusAreas.forEach((area) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = area.href;
      if (area.description) {
        const copy = document.createElement('span');
        copy.className = 'focus-item-copy';
        const title = document.createElement('span');
        title.className = 'focus-item-title';
        title.textContent = area.title;
        const desc = document.createElement('span');
        desc.className = 'focus-item-desc';
        desc.textContent = area.description;
        copy.append(title, desc);
        a.appendChild(copy);
      } else {
        a.textContent = area.title;
      }
      li.appendChild(a);
      focusList.appendChild(li);
    });
  }

  // CEO section
  setText('[data-founder-eyebrow]', content.founder.eyebrow);
  setText('[data-founder-name]', content.founder.name);
  setText('[data-founder-role]', content.founder.role);

  const bioEl = document.querySelector('[data-founder-bio]');
  if (bioEl) {
    bioEl.textContent = '';
    const paragraphs = Array.isArray(content.founder.bio)
      ? content.founder.bio
      : [content.founder.bio];
    paragraphs.filter(Boolean).forEach((text) => {
      const p = document.createElement('p');
      p.className = 'founder-bio';
      p.textContent = text;
      bioEl.appendChild(p);
    });
  }

  renderPortrait('[data-founder-portrait]', content.founder.portrait, {
    lazy: true,
    editorial: true,
  });

  const founderLinkedIn = document.querySelector('[data-founder-linkedin]');
  setText('[data-founder-linkedin-label]', content.founder.linkedIn.label);
  if (founderLinkedIn) {
    if (!isPlaceholder(content.founder.linkedIn.url)) {
      founderLinkedIn.href = content.founder.linkedIn.url;
      founderLinkedIn.target = '_blank';
      founderLinkedIn.rel = 'noopener noreferrer';
    } else {
      founderLinkedIn.href = '/contact';
      founderLinkedIn.removeAttribute('target');
      founderLinkedIn.removeAttribute('rel');
    }
  }

  // Representation & Knight Diagram
  setText('[data-rep-eyebrow]', content.representation.eyebrow);
  setText('[data-rep-heading]', content.representation.heading);
  setText('[data-rep-summary]', content.representation.summary);
  setLink('[data-rep-services-link]', content.representation.allServicesLink);

  const { knightDiagram } = content.representation;
  if (knightDiagram) {
    setText('[data-knight-caption]', knightDiagram.caption);
    setText('[data-knight-notation]', knightDiagram.notation);
    setText('[data-buyers-title]', knightDiagram.nodes.buyers.title);
    setText('[data-buyers-note]', knightDiagram.nodes.buyers.note);

    setText('[data-founder-node-title]', knightDiagram.nodes.founder.title);
    setText('[data-founder-node-note]', knightDiagram.nodes.founder.note);

    setText('[data-sellers-title]', knightDiagram.nodes.sellers.title);
    setText('[data-sellers-note]', knightDiagram.nodes.sellers.note);
  }

  // Closing CTA Band
  if (content.homeCtaBand) {
    setText('[data-home-cta-eyebrow]', content.homeCtaBand.eyebrow);
    setText('[data-home-cta-heading]', content.homeCtaBand.heading);
    setText('[data-home-cta-summary]', content.homeCtaBand.summary);
    setLink('[data-home-cta-primary]', content.homeCtaBand.primaryCta);
    setLink('[data-home-cta-secondary]', content.homeCtaBand.secondaryCta);
  }
}

/**
 * Hydrate Page 2: SERVICES (/services)
 */
function hydrateServicesPage() {
  const sp = content.servicesPage;
  if (!sp) return;

  // Services Hero
  setText('[data-services-hero-eyebrow]', sp.hero.eyebrow);
  setText('[data-services-hero-heading]', sp.hero.heading);
  setText('[data-services-hero-summary]', sp.hero.summary);
  setLink('[data-services-hero-cta]', sp.hero.cta);

  const heroImg = document.querySelector('[data-services-hero-img]');
  if (heroImg && sp.hero.image.src) {
    heroImg.src = sp.hero.image.src;
    heroImg.alt = sp.hero.image.alt;
  }

  // Core Services Ledger Grid (3 services)
  setText('[data-core-services-eyebrow]', sp.coreSection.eyebrow);
  setText('[data-core-services-heading]', sp.coreSection.heading);
  setText('[data-core-services-summary]', sp.coreSection.summary);

  const coreGrid = document.querySelector('[data-core-services-grid]');
  if (coreGrid && Array.isArray(sp.coreSection.items)) {
    coreGrid.textContent = '';
    sp.coreSection.items.forEach((service, idx) => {
      const article = document.createElement('article');
      article.className = `service-card service-card--${(idx % 3) + 1}`;
      if (service.id) article.id = service.id;

      const header = document.createElement('div');
      header.className = 'service-card-top';

      const num = document.createElement('span');
      num.className = 'service-card-index';
      num.textContent = service.index || String(idx + 1).padStart(2, '0');

      const title = document.createElement('h3');
      title.className = 'service-card-title';
      title.textContent = service.title;

      const desc = document.createElement('p');
      desc.className = 'service-card-desc';
      desc.textContent = service.description;

      header.append(num, title, desc);

      const bottom = document.createElement('div');
      bottom.className = 'service-card-bottom';

      if (Array.isArray(service.deliverables) && service.deliverables.length > 0) {
        const ul = document.createElement('ul');
        ul.className = 'service-deliverables';
        service.deliverables.forEach((point) => {
          const li = document.createElement('li');
          li.textContent = point;
          ul.appendChild(li);
        });
        bottom.appendChild(ul);
      }

      const link = document.createElement('a');
      link.className = 'service-enquire-link';
      const serviceParam = service.enquiryValue
        ? `?service=${encodeURIComponent(service.enquiryValue)}`
        : '';
      link.href = `/contact${serviceParam}`;
      link.textContent = service.ctaLabel || 'Enquire now';
      bottom.appendChild(link);

      article.append(header, bottom);
      coreGrid.appendChild(article);
    });
  }

  // Engagement Process Steps
  setText('[data-process-eyebrow]', sp.processSection.eyebrow);
  setText('[data-process-heading]', sp.processSection.heading);

  const processGrid = document.querySelector('[data-process-grid]');
  if (processGrid && Array.isArray(sp.processSection.steps)) {
    processGrid.textContent = '';
    sp.processSection.steps.forEach((stepObj) => {
      const card = document.createElement('article');
      card.className = 'process-card';

      const num = document.createElement('span');
      num.className = 'process-step-num';
      num.textContent = stepObj.step;

      const h3 = document.createElement('h3');
      h3.className = 'process-step-title';
      h3.textContent = stepObj.title;

      const p = document.createElement('p');
      p.className = 'process-step-desc';
      p.textContent = stepObj.description;

      card.append(num, h3, p);
      processGrid.appendChild(card);
    });
  }

  // Closing CTA
  if (sp.ctaBand) {
    setText('[data-services-cta-eyebrow]', sp.ctaBand.eyebrow);
    setText('[data-services-cta-heading]', sp.ctaBand.heading);
    setText('[data-services-cta-summary]', sp.ctaBand.summary);
    setLink('[data-services-cta-primary]', sp.ctaBand.primaryCta);
  }
}

/**
 * Hydrate Page 3: CONTACT (/contact)
 */
function hydrateContactPage() {
  setText('[data-contact-eyebrow]', content.contact.eyebrow);
  setText('[data-contact-heading]', content.contact.heading);
  setText('[data-contact-summary]', content.contact.summary);
  setText('[data-channels-heading]', content.contact.channelsHeading);
  setText('[data-dossier-role]', content.contact.dossierRole);
  setText('[data-contact-location]', content.contact.locationLabel);

  const { fields } = content.contact.form;
  setText('[data-label-name]', fields.name.label);
  setText('[data-label-company]', fields.company.label);
  setText('[data-optional-company]', fields.company.optionalTag);
  setText('[data-label-email]', fields.email.label);
  setText('[data-label-phone]', fields.phone.label);
  setText('[data-label-enquiry-type]', fields.enquiryType.label);
  setText('[data-label-message]', fields.message.label);

  const inputName = document.getElementById('field-name');
  const inputCompany = document.getElementById('field-company');
  const inputEmail = document.getElementById('field-email');
  const inputPhone = document.getElementById('field-phone');
  const selectEnquiry = document.getElementById('field-enquiry-type');
  const textareaMessage = document.getElementById('field-message');

  if (inputName) inputName.placeholder = fields.name.placeholder;
  if (inputCompany) inputCompany.placeholder = fields.company.placeholder;
  if (inputEmail) inputEmail.placeholder = fields.email.placeholder;
  if (inputPhone) inputPhone.placeholder = fields.phone.placeholder;
  if (textareaMessage) textareaMessage.placeholder = fields.message.placeholder;

  if (selectEnquiry && Array.isArray(fields.enquiryType.options)) {
    selectEnquiry.textContent = '';
    const placeholderOpt = document.createElement('option');
    placeholderOpt.value = '';
    placeholderOpt.textContent = fields.enquiryType.placeholder;
    selectEnquiry.appendChild(placeholderOpt);

    fields.enquiryType.options.forEach((optText) => {
      const opt = document.createElement('option');
      opt.value = optText;
      opt.textContent = optText;
      selectEnquiry.appendChild(opt);
    });

    // Pre-select service if arriving from /services?service=... (with ?enquiry= fallback)
    const params = new URLSearchParams(window.location.search);
    const requestedEnquiry = params.get('service') || params.get('enquiry');
    if (requestedEnquiry && fields.enquiryType.options.includes(requestedEnquiry)) {
      selectEnquiry.value = requestedEnquiry;
    }
  }

  setText('[data-submit-label]', content.contact.form.submitLabel);
  setText('[data-form-privacy]', content.contact.form.privacyNote);
  setText('[data-confirmation-heading]', content.contact.form.successHeading);
  setText('[data-confirmation-body]', content.contact.form.successBody);
  setText('[data-whatsapp-fallback-link]', content.contact.form.openWhatsappAgainLabel);
  setText('[data-copy-form-btn]', content.contact.form.copyMessageLabel);
  setText('[data-copy-enquiry-btn]', content.contact.form.copyMessageLabel);

  // Direct Channels Dossier
  const { details } = content.contact;
  const phoneEl = document.querySelector('[data-contact-phone]');
  if (phoneEl) {
    phoneEl.textContent = '';
    if (!isPlaceholder(details.phone)) {
      const a = document.createElement('a');
      a.href = `tel:${details.phone.replace(/[^\d+]/g, '')}`;
      a.textContent = details.phone;
      phoneEl.appendChild(a);
    } else {
      phoneEl.textContent = details.phone;
    }
  }

  const emailEl = document.querySelector('[data-contact-email]');
  if (emailEl) {
    emailEl.textContent = '';
    if (!isPlaceholder(details.email)) {
      const a = document.createElement('a');
      a.href = `mailto:${details.email.trim()}`;
      a.textContent = details.email;
      emailEl.appendChild(a);
    } else {
      emailEl.textContent = details.email;
    }
  }

  const linkedInEl = document.querySelector('[data-contact-linkedin]');
  if (linkedInEl) {
    linkedInEl.textContent = '';
    if (!isPlaceholder(details.linkedInUrl)) {
      const a = document.createElement('a');
      a.href = details.linkedInUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = isPlaceholder(details.linkedInLabel)
        ? details.linkedInUrl.replace(/^https?:\/\/(www\.)?/, '')
        : details.linkedInLabel;
      linkedInEl.appendChild(a);
    } else {
      linkedInEl.textContent = details.linkedInLabel || details.linkedInUrl;
    }
  }

  const whatsappEl = document.querySelector('[data-contact-whatsapp]');
  const whatsappDirectUrl = getWhatsAppBaseUrl(details);
  if (whatsappEl) {
    whatsappEl.textContent = '';
    if (!isPlaceholder(details.whatsappUrl) || !isPlaceholder(details.whatsappNumber)) {
      const a = document.createElement('a');
      a.href = whatsappDirectUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = isPlaceholder(details.whatsappDisplay)
        ? details.whatsappNumber
        : details.whatsappDisplay;
      whatsappEl.appendChild(a);
    } else {
      whatsappEl.textContent = details.whatsappDisplay || details.whatsappNumber;
    }
  }
}

/**
 * Accessible Mobile Navigation Drawer with Scrim & Scroll Lock
 */
function initMobileNav() {
  const toggle = document.querySelector('[data-nav-toggle]');
  const label = document.querySelector('[data-nav-toggle-label]');
  const nav = document.getElementById('primary-nav');
  const scrim = document.querySelector('[data-nav-scrim]');
  const header = document.querySelector('.site-header');
  if (!toggle || !nav) return;

  const setMenuOpen = (open, { returnFocus = false } = {}) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    if (scrim) {
      scrim.hidden = !open;
    }
    if (label) {
      label.textContent = open
        ? content.nav.mobileCloseLabel
        : content.nav.mobileMenuLabel;
    }
    if (!open && returnFocus) {
      toggle.focus();
    }
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  if (scrim) {
    scrim.addEventListener('click', () => {
      setMenuOpen(false);
    });
  }

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false, { returnFocus: true });
    }
  });

  document.addEventListener('click', (event) => {
    if (
      toggle.getAttribute('aria-expanded') === 'true' &&
      header &&
      !header.contains(event.target) &&
      (!scrim || !scrim.contains(event.target))
    ) {
      setMenuOpen(false);
    }
  });

  const desktopMq = window.matchMedia('(min-width: 920px)');
  const onDesktopChange = (e) => {
    if (e.matches) {
      setMenuOpen(false);
    }
  };
  if (typeof desktopMq.addEventListener === 'function') {
    desktopMq.addEventListener('change', onDesktopChange);
  } else if (typeof desktopMq.addListener === 'function') {
    desktopMq.addListener(onDesktopChange);
  }
}

/**
 * Signature Chess-Knight Gold Line: Draws Once on Scroll
 */
function initKnightLineDraw() {
  const stage = document.querySelector('[data-knight-stage]');
  if (!stage) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    stage.classList.add('is-drawn');
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          stage.classList.add('is-drawn');
          observer.disconnect();
        }
      });
    },
    {
      threshold: 0.28,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  observer.observe(stage);
}

/**
 * Accessible Enquiry Form Validation & Pre-filled WhatsApp Submission
 */
function initEnquiryForm() {
  const form = document.querySelector('[data-enquiry-form]');
  if (!form) return;

  const confirmation = document.getElementById('form-confirmation');
  const fallbackLink = document.querySelector('[data-whatsapp-fallback-link]');
  const copyBtn = document.querySelector('[data-copy-enquiry-btn]');
  const copyFormBtn = document.querySelector('[data-copy-form-btn]');
  const { fields } = content.contact.form;

  let latestFormattedMessage = '';

  const validators = {
    name: {
      input: document.getElementById('field-name'),
      errorEl: document.getElementById('error-name'),
      validate: (val) => (val.trim().length >= 2 ? '' : fields.name.requiredError),
    },
    email: {
      input: document.getElementById('field-email'),
      errorEl: document.getElementById('error-email'),
      validate: (val) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        return emailRegex.test(val.trim()) ? '' : fields.email.requiredError;
      },
    },
    phone: {
      input: document.getElementById('field-phone'),
      errorEl: document.getElementById('error-phone'),
      validate: (val) => {
        const trimmed = val.trim();
        const digits = trimmed.replace(/\D/g, '');
        const validChars = /^[0-9+\-\s().]+$/.test(trimmed);
        const isValidPhone =
          validChars &&
          ((!trimmed.startsWith('+') && digits.length === 10) ||
            ((trimmed.startsWith('+91') || trimmed.startsWith('91')) &&
              digits.length === 12 &&
              digits.startsWith('91')));
        return isValidPhone ? '' : fields.phone.requiredError;
      },
    },
    enquiryType: {
      input: document.getElementById('field-enquiry-type'),
      errorEl: document.getElementById('error-enquiry-type'),
      validate: (val) => (val.trim().length > 0 ? '' : fields.enquiryType.requiredError),
    },
    message: {
      input: document.getElementById('field-message'),
      errorEl: document.getElementById('error-message'),
      validate: (val) => (val.trim().length >= 5 ? '' : fields.message.requiredError),
    },
  };

  const setFieldValidity = (key) => {
    const item = validators[key];
    if (!item || !item.input || !item.errorEl) return true;
    const errorMsg = item.validate(item.input.value);
    if (errorMsg) {
      item.input.setAttribute('aria-invalid', 'true');
      item.errorEl.textContent = errorMsg;
      item.errorEl.hidden = false;
      return false;
    }
    item.input.removeAttribute('aria-invalid');
    item.errorEl.textContent = '';
    item.errorEl.hidden = true;
    return true;
  };

  Object.keys(validators).forEach((key) => {
    const item = validators[key];
    if (!item.input) return;

    item.input.addEventListener('blur', () => {
      if (item.input.dataset.touched === 'true' || item.input.value.trim().length > 0) {
        item.input.dataset.touched = 'true';
        setFieldValidity(key);
      }
    });

    const clearEvent = item.input.tagName === 'SELECT' ? 'change' : 'input';
    item.input.addEventListener(clearEvent, () => {
      if (confirmation && !confirmation.hidden) {
        confirmation.hidden = true;
      }
      if (item.input.getAttribute('aria-invalid') === 'true') {
        setFieldValidity(key);
      }
    });
  });

  const companyInput = document.getElementById('field-company');
  if (companyInput) {
    companyInput.addEventListener('input', () => {
      if (confirmation && !confirmation.hidden) {
        confirmation.hidden = true;
      }
    });
  }

  const buildFormattedMessage = () => {
    const nameVal = validators.name.input.value.trim();
    const companyVal = companyInput ? companyInput.value.trim() : '';
    const emailVal = validators.email.input.value.trim();
    const phoneVal = validators.phone.input.value.trim();
    const typeVal = validators.enquiryType.input.value.trim();
    const messageVal = validators.message.input.value.trim();

    const lines = [
      content.contact.form.whatsappGreeting,
      '',
      `Name: ${nameVal}`,
      ...(companyVal ? [`Company: ${companyVal}`] : []),
      `Email: ${emailVal}`,
      `Phone: ${phoneVal}`,
      `Enquiry type: ${typeVal}`,
      '',
      'Message:',
      messageVal,
    ];

    return lines.join('\n');
  };

  const validateAllFields = () => {
    let firstInvalidInput = null;
    Object.keys(validators).forEach((key) => {
      const item = validators[key];
      if (item.input) {
        item.input.dataset.touched = 'true';
      }
      const isValid = setFieldValidity(key);
      if (!isValid && !firstInvalidInput && item.input) {
        firstInvalidInput = item.input;
      }
    });

    if (firstInvalidInput) {
      firstInvalidInput.focus();
      return false;
    }
    return true;
  };

  const copyTextToClipboard = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall through to execCommand fallback
      }
    }
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.left = '-9999px';
    document.body.appendChild(temp);
    temp.select();
    temp.setSelectionRange(0, temp.value.length);
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    document.body.removeChild(temp);
    return ok;
  };

  const wireCopyButton = (button, getText) => {
    if (!button) return;
    button.addEventListener('click', async () => {
      const text = getText();
      if (!text) return;
      const copied = await copyTextToClipboard(text);
      if (copied) {
        button.textContent = content.contact.form.copiedLabel;
        window.setTimeout(() => {
          button.textContent = content.contact.form.copyMessageLabel;
        }, 2400);
      }
    });
  };

  wireCopyButton(copyFormBtn, () => {
    if (!validateAllFields()) return '';
    latestFormattedMessage = buildFormattedMessage();
    return latestFormattedMessage;
  });

  wireCopyButton(copyBtn, () => latestFormattedMessage || buildFormattedMessage());

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!validateAllFields()) return;

    latestFormattedMessage = buildFormattedMessage();
    const waUrl = buildWhatsAppUrl(
      content.contact.details.whatsappUrl || content.contact.details.whatsappNumber,
      latestFormattedMessage
    );

    if (fallbackLink) {
      fallbackLink.href = waUrl;
    }
    if (confirmation) {
      confirmation.hidden = false;
    }
    if (copyBtn) {
      copyBtn.textContent = content.contact.form.copyMessageLabel;
    }
    if (copyFormBtn) {
      copyFormBtn.textContent = content.contact.form.copyMessageLabel;
    }

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });
}

/**
 * Services Chip Nav Active Highlighting (Click + Scroll Spy)
 */
function initServicesJumpNav() {
  const bar = document.querySelector('[data-services-jump-bar]');
  if (!bar) return;

  const links = Array.from(bar.querySelectorAll('a[href^="#"]'));
  if (links.length === 0) return;

  const setActiveChip = (id) => {
    links.forEach((link) => {
      const matches = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', matches);
      if (matches) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  let lastServiceId = 'trusted-representation';

  links.forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('href').slice(1);
      if (!targetId) return;
      if (targetId !== 'engagement-process') {
        lastServiceId = targetId;
      }
      setActiveChip(targetId);
      try {
        link.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      } catch {
        link.scrollIntoView(false);
      }
    });
  });

  if (window.location.hash) {
    const hashId = window.location.hash.slice(1);
    if (links.some((link) => link.getAttribute('href') === `#${hashId}`)) {
      if (hashId !== 'engagement-process') {
        lastServiceId = hashId;
      }
      setActiveChip(hashId);
    }
  }

  const updateActiveOnScroll = () => {
    const scrollMarker = window.innerHeight * 0.34;
    const processSection = document.getElementById('engagement-process');

    if (processSection) {
      const rect = processSection.getBoundingClientRect();
      if (rect.top <= scrollMarker && rect.bottom > 100) {
        setActiveChip('engagement-process');
        return;
      }
    }

    const isStacked = window.innerWidth < 1080;
    if (isStacked) {
      const serviceIds = [
        'trusted-representation',
        'consultancy',
        'global-sourcing-partnership',
      ];
      for (let i = serviceIds.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(serviceIds[i]);
        if (el && el.getBoundingClientRect().top <= scrollMarker) {
          lastServiceId = serviceIds[i];
          setActiveChip(serviceIds[i]);
          return;
        }
      }
    }

    setActiveChip(lastServiceId);
  };

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateActiveOnScroll();
        ticking = false;
      });
    },
    { passive: true }
  );

  updateActiveOnScroll();
}

// Bootstrap per page
const currentPage = document.body.dataset.page || 'home';
hydrateSharedChrome(currentPage);

if (currentPage === 'home') {
  hydrateHomePage();
  initKnightLineDraw();
} else if (currentPage === 'services') {
  hydrateServicesPage();
  initServicesJumpNav();
} else if (currentPage === 'contact') {
  hydrateContactPage();
  initEnquiryForm();
}

initMobileNav();
