document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  const body = document.body;
  const introCurtain = document.getElementById('introCurtain');
  const introEmblemSvg = document.getElementById('introEmblemSvg');
  const introTitleMain = document.getElementById('introTitleMain');
  const introSub = document.getElementById('introSub');
  const introCoords = document.getElementById('introCoords');
  const brandSubtitle = document.getElementById('brandSubtitle');
  const heroNextBtn = document.getElementById('heroNextBtn');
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
  const worldCards = [...document.querySelectorAll('[data-select-world]')];
  const worldPills = [...document.querySelectorAll('[data-switch-world]')];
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

  // Ensure every <img> has a clean fallback if a network hiccup happens on GitHub Pages
  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      if (!img.dataset.fallbackApplied) {
        img.dataset.fallbackApplied = '1';
        img.src = './assets/materials/qom-rug.jpg';
      }
    });
  });

  const worldMeta = {
    persepolis: {
      emblem: '#icon-wing',
      coords: '29°56′04″N · 52°53′25″E — PARSA',
      brandSub: 'PYTHON & DJANGO BACKEND',
      titleFa: 'سید علی الحسینی · پارسه دیجیتال',
      titleEn: 'SEYED ALI · PERSEPOLIS 3D',
      subFa: 'توسعه‌دهنده بک‌اند پایتون و جنگو؛ دنیای سه‌بعدی دلخواهتان را انتخاب کنید تا رزومه، مهارت‌های فنی و پروژه‌های واقعی را ببینید.',
      subEn: 'Python & Django Backend Developer — choose your 3D architectural world to explore my resume, backend stack, and production projects.',
      heroNextFa: 'درباره من و سوابق',
      heroNextEn: 'About & Experience',
      plates: {
        1: { src: './assets/materials/landmarks/persepolis.jpg', fa: 'تخت جمشید · پارسه', en: 'Persepolis · Fars, Iran' },
        2: { src: './assets/materials/tabatabaei-stained-glass.jpg', fa: 'نورپردازی اُرُسی و هندسه ایرانی', en: 'Persian Orosi Light & Geometry' },
        3: { src: './assets/materials/landmarks/si-o-se-pol.jpg', fa: 'سی‌وسه‌پل · اصفهان', en: 'Si-o-se-pol · Isfahan, Iran' }
      },
      stops: [
        { icon: '#icon-gate', navFa: 'دروازه ملل', navEn: 'Gate', hudFa: 'دروازه ملل · معرفی', hudEn: 'Gate · Profile', eyeFa: 'دروازه ملل · معرفی حرفه‌ای', eyeEn: 'GATE OF NATIONS · PROFILE' },
        { icon: '#icon-column', navFa: 'آپادانا', navEn: 'Apadana', hudFa: 'کاخ آپادانا · درباره من', hudEn: 'Apadana · About Me', eyeFa: 'کاخ آپادانا · درباره من', eyeEn: 'APADANA · ABOUT ME' },
        { icon: '#icon-orosi', navFa: 'صدستون', navEn: '100 Columns', hudFa: 'تالار صدستون · مهارت‌ها', hudEn: '100 Columns · Tech Stack', eyeFa: 'تالار صدستون · مهارت‌های فنی', eyeEn: '100 COLUMNS · TECH STACK' },
        { icon: '#icon-stairs', navFa: 'کاخ تچر', navEn: 'Tachara', hudFa: 'کاخ تچر · سوابق کاری', hudEn: 'Tachara · Experience', eyeFa: 'کاخ تچر · سوابق کاری', eyeEn: 'TACHARA · EXPERIENCE' },
        { icon: '#icon-treasury', navFa: 'خزانه', navEn: 'Treasury', hudFa: 'خزانه شاهی · پروژه‌ها', hudEn: 'Treasury · Projects', eyeFa: 'خزانه شاهی · پروژه‌های شاخص', eyeEn: 'ROYAL TREASURY · PROJECTS' },
        { icon: '#icon-terrace', navFa: 'کوه رحمت', navEn: 'Terrace', hudFa: 'صفه کوه رحمت · تماس', hudEn: 'Terrace · Contact', eyeFa: 'صفه کوه رحمت · ارتباط و همکاری', eyeEn: 'RAHMAT TERRACE · CONTACT' }
      ]
    },
    house: {
      emblem: '#icon-house',
      coords: '33°59′18″N · 51°26′36″E — KASHAN & YAZD',
      brandSub: 'PYTHON & DJANGO BACKEND',
      titleFa: 'سید علی الحسینی · خانه ایرانی',
      titleEn: 'SEYED ALI · PERSIAN HOUSE 3D',
      subFa: 'توسعه‌دهنده بک‌اند پایتون و جنگو؛ از هشتی و حوض فیروزه‌ای تا تالار اُرُسی و بادگیرهای یزد قدم بزنید و رزومه و پروژه‌ها را ببینید.',
      subEn: 'Python & Django Backend Developer — walk through a traditional 3D Persian courtyard house to inspect my backend experience and projects.',
      heroNextFa: 'درباره من و سوابق',
      heroNextEn: 'About & Experience',
      plates: {
        1: { src: './assets/materials/tabatabaei-house.jpg', fa: 'حیاط خانه طباطبایی · کاشان', en: 'Tabatabaei Courtyard · Kashan' },
        2: { src: './assets/materials/tabatabaei-stained-glass.jpg', fa: 'پنجره اُرُسی و نورهای رنگی', en: 'Orosi Stained-Glass Hall' },
        3: { src: './assets/materials/iranian-tile.jpg', fa: 'کاشی‌کاری و دالان طاق‌نما', en: 'Persian Tilework & Arcade' }
      },
      stops: [
        { icon: '#icon-house', navFa: 'سردر و هشتی', navEn: 'Hashti', hudFa: 'سردر و هشتی · معرفی', hudEn: 'Hashti · Profile', eyeFa: 'سردر و هشتی · معرفی حرفه‌ای', eyeEn: 'HASHTI PORTAL · PROFILE' },
        { icon: '#icon-howz', navFa: 'حیاط و حوض', navEn: 'Courtyard', hudFa: 'حیاط و حوض · درباره من', hudEn: 'Courtyard · About Me', eyeFa: 'حیاط مرکزی · درباره من', eyeEn: 'COURTYARD · ABOUT ME' },
        { icon: '#icon-orosi', navFa: 'تالار اُرُسی', navEn: 'Orosi Hall', hudFa: 'تالار اُرُسی · مهارت‌ها', hudEn: 'Orosi Hall · Tech Stack', eyeFa: 'تالار اُرُسی · مهارت‌های فنی', eyeEn: 'OROSI HALL · TECH STACK' },
        { icon: '#icon-stairs', navFa: 'دالان طاق‌نما', navEn: 'Arcade', hudFa: 'دالان طاق‌نما · سوابق کاری', hudEn: 'Arcade · Experience', eyeFa: 'دالان طاق‌نما · سوابق کاری', eyeEn: 'POINTED-ARCH ARCADE · EXPERIENCE' },
        { icon: '#icon-shamsa', navFa: 'شاه‌نشین', navEn: 'Shahneshin', hudFa: 'شاه‌نشین · پروژه‌ها', hudEn: 'Shahneshin · Projects', eyeFa: 'شاه‌نشین · پروژه‌های شاخص', eyeEn: 'SHAHNESHIN · PROJECTS' },
        { icon: '#icon-badgir', navFa: 'بام و بادگیر', navEn: 'Rooftop', hudFa: 'بام و بادگیر · تماس', hudEn: 'Rooftop · Contact', eyeFa: 'پشت‌بام و بادگیر · ارتباط و همکاری', eyeEn: 'BADGIR ROOFTOP · CONTACT' }
      ]
    }
  };

  const themes = [
    { id: 'lapis', name: 'Lapis Dusk', nameFa: 'لاجوردی' },
    { id: 'parchment', name: 'Parsa Sun', nameFa: 'آفتاب پارسه' },
    { id: 'ruby', name: 'Ruby Sunset', nameFa: 'غروب اناری' },
    { id: 'emerald', name: 'Emerald Night', nameFa: 'شب زمردی' }
  ];

  const idxFa = ['۰۱ / ۰۶', '۰۲ / ۰۶', '۰۳ / ۰۶', '۰۴ / ۰۶', '۰۵ / ۰۶', '۰۶ / ۰۶'];
  const idxEn = ['01 / 06', '02 / 06', '03 / 06', '04 / 06', '05 / 06', '06 / 06'];

  let currentLang = localStorage.getItem('portfolio-lang') || 'fa';
  let currentWorld = localStorage.getItem('portfolio-world') === 'house' ? 'house' : 'persepolis';
  let currentThemeIndex = 0;
  let activeChapterIndex = 0;
  let isExploreMode = false;
  let selectedHotspotTarget = 'gate';

  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme) {
    const idx = themes.findIndex((t) => t.id === savedTheme);
    if (idx !== -1) currentThemeIndex = idx;
  }

  if (introCurtain) {
    body.classList.add('intro-locked');
  }

  function dismissIntro(startExplore = false) {
    if (introCurtain) {
      introCurtain.classList.add('is-dismissed');
      body.classList.remove('intro-locked');
    }
    if (startExplore) setMode(true);
  }

  if (enterStoryBtn) enterStoryBtn.addEventListener('click', () => dismissIntro(false));
  if (enterExploreBtn) enterExploreBtn.addEventListener('click', () => dismissIntro(true));

  function updateWorldUI() {
    const meta = worldMeta[currentWorld];
    const isFa = currentLang === 'fa';

    body.setAttribute('data-world', currentWorld);
    if (brandSubtitle) brandSubtitle.textContent = meta.brandSub;
    if (introCoords) introCoords.textContent = meta.coords;
    if (introTitleMain) introTitleMain.textContent = isFa ? meta.titleFa : meta.titleEn;
    if (introSub) introSub.textContent = isFa ? meta.subFa : meta.subEn;
    if (heroNextBtn) heroNextBtn.textContent = isFa ? meta.heroNextFa : meta.heroNextEn;

    if (introEmblemSvg) {
      const useEl = introEmblemSvg.querySelector('use');
      if (useEl) useEl.setAttribute('href', meta.emblem);
    }

    worldCards.forEach((btn) => btn.classList.toggle('active', btn.getAttribute('data-select-world') === currentWorld));
    worldPills.forEach((btn) => btn.classList.toggle('active', btn.getAttribute('data-switch-world') === currentWorld));

    meta.stops.forEach((stop, i) => {
      const eyeIcon = document.getElementById(`eyebrowIcon${i}`);
      const eyeText = document.getElementById(`eyebrowText${i}`);
      const navIcon = document.getElementById(`navIcon${i}`);
      const navLabel = document.getElementById(`navLabel${i}`);
      if (eyeIcon) eyeIcon.setAttribute('href', stop.icon);
      if (eyeText) eyeText.textContent = isFa ? stop.eyeFa : stop.eyeEn;
      if (navIcon) navIcon.setAttribute('href', stop.icon);
      if (navLabel) navLabel.textContent = isFa ? stop.navFa : stop.navEn;
    });

    [1, 2, 3].forEach((num) => {
      const plate = meta.plates[num];
      const imgEl = document.getElementById(`plateImg${num}`);
      const labelEl = document.getElementById(`plateLabel${num}`);
      if (plate && imgEl) imgEl.src = plate.src;
      if (plate && labelEl) labelEl.textContent = isFa ? plate.fa : plate.en;
    });

    updateHudChapter(activeChapterIndex);
  }

  function updateHudChapter(index) {
    const meta = worldMeta[currentWorld];
    const stop = meta.stops[index] || meta.stops[0];
    const isFa = currentLang === 'fa';
    if (hudIndex) hudIndex.textContent = isFa ? idxFa[index] : idxEn[index];
    if (hudMonument) hudMonument.textContent = isFa ? stop.hudFa : stop.hudEn;
  }

  function setWorld(worldId) {
    currentWorld = worldId === 'house' ? 'house' : 'persepolis';
    localStorage.setItem('portfolio-world', currentWorld);
    if (scene3d && scene3d.setWorld) scene3d.setWorld(currentWorld, activeChapterIndex);
    if (hotspotDrawer) {
      hotspotDrawer.classList.remove('open');
      hotspotDrawer.setAttribute('aria-hidden', 'true');
    }
    updateWorldUI();
  }

  worldCards.forEach((btn) => {
    btn.addEventListener('click', () => setWorld(btn.getAttribute('data-select-world')));
  });

  worldPills.forEach((btn) => {
    btn.addEventListener('click', () => setWorld(btn.getAttribute('data-switch-world')));
  });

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
        modeLabel.textContent = currentLang === 'fa' ? 'بازگشت به رزومه' : 'Guided Resume';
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

    updateWorldUI();
    setMode(isExploreMode);
    if (scene3d && scene3d.updateHotspotLanguage) {
      scene3d.updateHotspotLanguage(lang);
    }
  }

  applyTheme(currentThemeIndex);
  setWorld(currentWorld);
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
        updateHudChapter(idx);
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
        updateHudChapter(currentIdx);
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
