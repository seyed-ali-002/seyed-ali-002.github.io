document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  const body = document.body;
  const carpetBg = document.getElementById('carpetBg');
  const hashtiPhoto = document.getElementById('hashtiPhoto');
  const portalDoors = document.getElementById('portalDoors');
  const orosiBeams = document.getElementById('orosiBeams');
  const journeyFill = document.getElementById('journeyFill');
  const chapterName = document.getElementById('chapterName');
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  const langToggle = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  const courtyardHowz = document.getElementById('courtyardHowz');
  const howzRipple = document.getElementById('howzRipple');
  const timeline = document.getElementById('arcadeTimeline');
  const timelineProgress = document.getElementById('timelineProgress');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const themes = [
    { id: 'lapis', name: 'Lapis', nameFa: 'لاجوردی' },
    { id: 'parchment', name: 'Parchment', nameFa: 'کاهگلی' },
    { id: 'ruby', name: 'Ruby', nameFa: 'اناری' },
    { id: 'emerald', name: 'Emerald', nameFa: 'زمردی' }
  ];

  let currentLang = localStorage.getItem('portfolio-lang') || 'fa';
  let currentThemeIndex = 0;

  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme) {
    const idx = themes.findIndex((t) => t.id === savedTheme);
    if (idx !== -1) currentThemeIndex = idx;
  }

  function applyTheme(index) {
    const theme = themes[index];
    html.setAttribute('data-theme', theme.id);
    if (themeLabel) {
      themeLabel.textContent = currentLang === 'fa' ? theme.nameFa : theme.name;
    }
    localStorage.setItem('portfolio-theme', theme.id);
  }

  function updateActiveChapterLabel(chapterEl) {
    if (!chapterEl || !chapterName) return;
    const title = currentLang === 'fa'
      ? chapterEl.getAttribute('data-title-fa')
      : chapterEl.getAttribute('data-title-en');
    if (title) chapterName.textContent = title;
  }

  const chapters = [...document.querySelectorAll('.house-chapter')];
  let activeChapterEl = chapters[0] || null;

  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('portfolio-lang', lang);

    document.querySelectorAll('[data-en]').forEach((el) => {
      const value = el.getAttribute(`data-${lang}`);
      if (value !== null) el.textContent = value;
    });

    const theme = themes[currentThemeIndex];
    if (themeLabel) {
      themeLabel.textContent = lang === 'fa' ? theme.nameFa : theme.name;
    }

    if (lang === 'fa') {
      html.setAttribute('lang', 'fa');
      html.setAttribute('dir', 'rtl');
      body.classList.add('rtl');
      if (langLabel) langLabel.textContent = 'EN';
    } else {
      html.setAttribute('lang', 'en');
      html.setAttribute('dir', 'ltr');
      body.classList.remove('rtl');
      if (langLabel) langLabel.textContent = 'FA';
    }

    updateActiveChapterLabel(activeChapterEl);
  }

  applyTheme(currentThemeIndex);
  setLanguage(currentLang);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      currentThemeIndex = (currentThemeIndex + 1) % themes.length;
      applyTheme(currentThemeIndex);
    });
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      setLanguage(currentLang === 'en' ? 'fa' : 'en');
    });
  }

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Interactive Turquoise Howz ripple following pointer
  if (courtyardHowz && howzRipple && !prefersReducedMotion) {
    courtyardHowz.addEventListener('pointermove', (event) => {
      const rect = courtyardHowz.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      howzRipple.style.left = `${x}px`;
      howzRipple.style.top = `${y}px`;
    });
  }

  // Heritage Gallery Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const heritageCards = document.querySelectorAll('.heritage-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      heritageCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        card.classList.toggle('is-filtered-out', !show);
      });
    });
  });

  // Lightbox for Real Persian Materials
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(card) {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    const img = card.querySelector('img');
    const caption = card.querySelector('figcaption');
    if (!img) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = caption ? caption.textContent : img.alt;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  heritageCards.forEach((card) => {
    card.addEventListener('click', () => openLightbox(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(card);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // Scrollytelling Engine (60fps rAF)
  const floatingMotifs = document.querySelectorAll('.motif-float');
  const journeyStops = document.querySelectorAll('.journey-stop');
  const doorRight = portalDoors ? portalDoors.querySelector('.portal-door-right') : null;
  const doorLeft = portalDoors ? portalDoors.querySelector('.portal-door-left') : null;
  let ticking = false;

  function updateScrollytelling() {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

    html.style.setProperty('--scroll-progress', progress.toFixed(4));

    if (journeyFill) {
      journeyFill.style.height = `${(progress * 100).toFixed(1)}%`;
    }

    if (!prefersReducedMotion) {
      if (carpetBg) {
        carpetBg.style.transform = `translate3d(0, ${-(scrollY * 0.04)}px, 0) scale(${1.02 + progress * 0.04})`;
      }

      // Hashti portal doors gently part as user scrolls down from hero
      const heroProgress = Math.min(1, scrollY / 420);
      if (hashtiPhoto) {
        hashtiPhoto.style.transform = `scale(${1 + heroProgress * 0.07})`;
      }
      if (doorRight && doorLeft) {
        const shift = heroProgress * 105;
        const opacity = Math.max(0, 0.72 - heroProgress * 0.72);
        doorRight.style.transform = `translate3d(${shift}%, 0, 0)`;
        doorLeft.style.transform = `translate3d(${-shift}%, 0, 0)`;
        doorRight.style.opacity = String(opacity);
        doorLeft.style.opacity = String(opacity);
      }

      // Orosi stained-glass light beams rotate subtly with scroll
      if (orosiBeams) {
        const angle = (progress - 0.35) * 28;
        orosiBeams.style.transform = `rotate(${angle.toFixed(2)}deg) scale(1.15)`;
      }

      // Margin-safe floating Persian icons parallax
      floatingMotifs.forEach((motif, i) => {
        const speed = Number.parseFloat(motif.dataset.speed || '0.06');
        const yMove = -(scrollY * speed);
        const tilt = Math.sin(progress * Math.PI * 2 + i) * 5;
        motif.style.transform = `translate3d(0, ${yMove.toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg)`;
      });
    }

    // Arcade timeline scroll fill
    if (timeline && timelineProgress) {
      const rect = timeline.getBoundingClientRect();
      const viewH = window.innerHeight;
      const ratio = Math.min(1, Math.max(0, (viewH * 0.65 - rect.top) / Math.max(1, rect.height)));
      timelineProgress.style.height = `${(ratio * 100).toFixed(1)}%`;
    }

    // Active House Chapter detection
    const probeY = scrollY + window.innerHeight * 0.38;
    let current = chapters[0];
    chapters.forEach((chapter) => {
      if (probeY >= chapter.offsetTop) {
        current = chapter;
      }
    });

    if (current && current !== activeChapterEl) {
      activeChapterEl = current;
      const chapterId = current.getAttribute('data-chapter-id') || 'hashti';
      body.setAttribute('data-chapter', chapterId);
      updateActiveChapterLabel(current);
    }

    if (current) {
      const id = current.id;
      document.querySelectorAll('.nav-links a').forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
      journeyStops.forEach((stop) => {
        stop.classList.toggle('active', stop.getAttribute('data-target') === id);
      });
    }

    if (navbar) navbar.classList.toggle('scrolled', scrollY > 40);
    if (backToTop) backToTop.classList.toggle('visible', scrollY > 420);

    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollytelling);
      ticking = true;
    }
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  updateScrollytelling();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Reveal Observer
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );
  revealElements.forEach((el) => revealObserver.observe(el));

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (formFeedback) {
        formFeedback.textContent =
          currentLang === 'fa'
            ? 'پیام شما ثبت شد. به‌زودی پاسخ می‌دهم.'
            : 'Message received. I will get back to you soon.';
      }
      contactForm.reset();
    });
  }
});
