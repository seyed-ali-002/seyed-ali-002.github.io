document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  const body = document.body;
  const introCurtain = document.getElementById('introCurtain');
  const enterStoryBtn = document.getElementById('enterStoryBtn');
  const enterExploreBtn = document.getElementById('enterExploreBtn');
  const modeToggle = document.getElementById('modeToggle');
  const modeLabel = document.getElementById('modeLabel');
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');
  const langToggle = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');
  const hudIndex = document.getElementById('hudIndex');
  const hudMonument = document.getElementById('hudMonument');
  const monumentProgressFill = document.getElementById('monumentProgressFill');
  const chapters = [...document.querySelectorAll('.story-chapter')];
  const monumentStops = [...document.querySelectorAll('.monument-stop')];
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  // Hotspot Drawer Elements
  const hotspotDrawer = document.getElementById('hotspotDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerKicker = document.getElementById('drawerKicker');
  const drawerTitle = document.getElementById('drawerTitle');
  const drawerImg = document.getElementById('drawerImg');
  const drawerDesc = document.getElementById('drawerDesc');
  const drawerJumpBtn = document.getElementById('drawerJumpBtn');

  // Lightbox Elements
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  const scene3d = window.PersepolisScene;

  const themes = [
    { id: 'lapis', name: 'Lapis Dusk', nameFa: 'لاجوردی' },
    { id: 'parchment', name: 'Parsa Sun', nameFa: 'آفتاب پارسه' },
    { id: 'ruby', name: 'Ruby Sunset', nameFa: 'غروب اناری' },
    { id: 'emerald', name: 'Emerald Night', nameFa: 'شب زمردی' }
  ];

  let currentLang = localStorage.getItem('portfolio-lang') || 'fa';
  let currentThemeIndex = 0;
  let activeChapterIndex = 0;
  let isExploreMode = false;
  let selectedHotspotTarget = 'gate';

  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme) {
    const idx = themes.findIndex((t) => t.id === savedTheme);
    if (idx !== -1) currentThemeIndex = idx;
  }

  // Lock scroll briefly while intro curtain is open
  if (introCurtain) {
    body.classList.add('intro-locked');
  }

  function dismissIntro(startExplore = false) {
    if (introCurtain) {
      introCurtain.classList.add('is-dismissed');
      body.classList.remove('intro-locked');
    }
    if (startExplore) {
      setMode(true);
    }
  }

  if (enterStoryBtn) enterStoryBtn.addEventListener('click', () => dismissIntro(false));
  if (enterExploreBtn) enterExploreBtn.addEventListener('click', () => dismissIntro(true));

  function updateHudChapter(chapterEl) {
    if (!chapterEl) return;
    if (hudIndex) {
      hudIndex.textContent = currentLang === 'fa'
        ? chapterEl.getAttribute('data-idx-fa')
        : chapterEl.getAttribute('data-idx-en');
    }
    if (hudMonument) {
      hudMonument.textContent = currentLang === 'fa'
        ? chapterEl.getAttribute('data-title-fa')
        : chapterEl.getAttribute('data-title-en');
    }
  }

  function applyTheme(index) {
    const theme = themes[index];
    html.setAttribute('data-theme', theme.id);
    if (themeLabel) {
      themeLabel.textContent = currentLang === 'fa' ? theme.nameFa : theme.name;
    }
    localStorage.setItem('portfolio-theme', theme.id);
    if (scene3d && scene3d.setTheme) scene3d.setTheme(theme.id);
  }

  function setMode(explore) {
    isExploreMode = Boolean(explore);
    body.setAttribute('data-mode', isExploreMode ? 'explore' : 'story');
    if (modeToggle) modeToggle.classList.toggle('is-active', isExploreMode);
    if (modeLabel) {
      if (isExploreMode) {
        modeLabel.textContent = currentLang === 'fa' ? 'بازگشت به روایت' : 'Guided Story';
      } else {
        modeLabel.textContent = currentLang === 'fa' ? 'کاوش سه‌بعدی' : '3D Explore';
      }
    }
    if (!isExploreMode && hotspotDrawer) {
      hotspotDrawer.classList.remove('open');
      hotspotDrawer.setAttribute('aria-hidden', 'true');
    }
    if (scene3d && scene3d.setExploreMode) {
      scene3d.setExploreMode(isExploreMode, activeChapterIndex);
    }
  }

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

    updateHudChapter(chapters[activeChapterIndex]);
    setMode(isExploreMode);
    if (scene3d && scene3d.updateHotspotLanguage) {
      scene3d.updateHotspotLanguage(lang);
    }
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

  if (modeToggle) {
    modeToggle.addEventListener('click', () => {
      dismissIntro(false);
      setMode(!isExploreMode);
    });
  }

  // Bottom Monument Bar Navigation
  monumentStops.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const idx = Number.parseInt(btn.getAttribute('data-index') || '0', 10);
      activeChapterIndex = idx;
      if (isExploreMode) {
        if (scene3d && scene3d.flyToChapter) scene3d.flyToChapter(idx);
        monumentStops.forEach((s, i) => s.classList.toggle('active', i === idx));
        updateHudChapter(chapters[idx]);
      } else {
        const section = document.getElementById(targetId);
        if (section) section.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 3D Hotspot Click -> Open Museum Side Drawer
  window.addEventListener('persepolis:hotspot', (event) => {
    const h = event.detail;
    if (!h || !hotspotDrawer) return;
    selectedHotspotTarget = h.id;
    if (drawerKicker) drawerKicker.textContent = currentLang === 'fa' ? h.kickerFa : h.kickerEn;
    if (drawerTitle) drawerTitle.textContent = currentLang === 'fa' ? h.titleFa : h.titleEn;
    if (drawerImg) {
      drawerImg.src = h.img;
      drawerImg.alt = currentLang === 'fa' ? h.titleFa : h.titleEn;
    }
    if (drawerDesc) drawerDesc.textContent = currentLang === 'fa' ? h.descFa : h.descEn;
    hotspotDrawer.classList.add('open');
    hotspotDrawer.setAttribute('aria-hidden', 'false');
  });

  if (drawerClose) {
    drawerClose.addEventListener('click', () => {
      hotspotDrawer.classList.remove('open');
      hotspotDrawer.setAttribute('aria-hidden', 'true');
    });
  }

  if (drawerJumpBtn) {
    drawerJumpBtn.addEventListener('click', () => {
      setMode(false);
      const targetEl = document.getElementById(selectedHotspotTarget);
      if (targetEl) {
        setTimeout(() => targetEl.scrollIntoView({ behavior: 'smooth' }), 60);
      }
    });
  }

  // Lightbox for Real Iranian Artifacts
  const artifactCards = document.querySelectorAll('.artifact-card');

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

  artifactCards.forEach((card) => {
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
    if (e.key === 'Escape') {
      closeLightbox();
      if (hotspotDrawer) hotspotDrawer.classList.remove('open');
    }
  });

  // Scroll-to-3D-Camera Sync
  let ticking = false;

  function onScrollFrame() {
    if (!isExploreMode) {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

      if (scene3d && scene3d.setProgress) {
        scene3d.setProgress(progress);
      }

      if (monumentProgressFill) {
        monumentProgressFill.style.width = `${(progress * 100).toFixed(1)}%`;
      }

      const probe = scrollY + window.innerHeight * 0.45;
      let currentIdx = 0;
      chapters.forEach((ch, idx) => {
        if (probe >= ch.offsetTop) currentIdx = idx;
      });

      if (currentIdx !== activeChapterIndex) {
        activeChapterIndex = currentIdx;
        const activeEl = chapters[currentIdx];
        body.setAttribute('data-chapter', activeEl.getAttribute('data-chapter') || 'gate');
        updateHudChapter(activeEl);
        monumentStops.forEach((stop, i) => stop.classList.toggle('active', i === currentIdx));
      }
    }
    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(onScrollFrame);
        ticking = true;
      }
    },
    { passive: true }
  );

  onScrollFrame();

  // Contact Form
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
