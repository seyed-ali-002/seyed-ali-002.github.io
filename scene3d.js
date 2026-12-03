/* ============================================================
   Persepolis 3D WebGL Architectural Engine (Three.js)
   Monumental Achaemenid Terrace, Gate of All Nations,
   Apadana Columns, Turquoise Howz, Golden Braziers & Dust Motes
   ============================================================ */

window.PersepolisScene = (() => {
  if (typeof THREE === 'undefined') {
    return {
      setProgress: () => {},
      setTheme: () => {},
      setExploreMode: () => {},
      flyToChapter: () => {},
      isReady: false
    };
  }

  const canvas = document.getElementById('persepolisCanvas');
  const hotspotsLayer = document.getElementById('hotspotsLayer');
  if (!canvas) {
    return { setProgress: () => {}, setTheme: () => {}, setExploreMode: () => {}, flyToChapter: () => {}, isReady: false };
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Renderer
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  // Scene & Camera
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0b101a, 0.017);
  scene.background = new THREE.Color(0x090d16);

  const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.2, 260);
  camera.position.set(0, 7.5, 42);

  // Lighting Rig
  const ambientLight = new THREE.AmbientLight(0xd9c2a3, 0.55);
  scene.add(ambientLight);

  const sunLight = new THREE.DirectionalLight(0xf6c978, 1.55);
  sunLight.position.set(28, 38, 22);
  scene.add(sunLight);

  const fillLight = new THREE.DirectionalLight(0x00a693, 0.55);
  fillLight.position.set(-24, 14, -18);
  scene.add(fillLight);

  // Materials (Sandstone, Lapis, Turquoise, Gilded Bronze, Obsidian)
  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0xc5a880,
    roughness: 0.86,
    metalness: 0.06
  });

  const darkStoneMat = new THREE.MeshStandardMaterial({
    color: 0x6f5d47,
    roughness: 0.9,
    metalness: 0.08
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xe8bc5a,
    roughness: 0.32,
    metalness: 0.78,
    emissive: 0x3b2608,
    emissiveIntensity: 0.25
  });

  const lapisMat = new THREE.MeshStandardMaterial({
    color: 0x104c8a,
    roughness: 0.42,
    metalness: 0.22,
    emissive: 0x051c3a,
    emissiveIntensity: 0.35
  });

  const turquoiseMat = new THREE.MeshStandardMaterial({
    color: 0x00a693,
    roughness: 0.22,
    metalness: 0.32,
    emissive: 0x004a42,
    emissiveIntensity: 0.45
  });

  const fireLights = [];
  const flameMeshes = [];

  // Helper: Create Achaemenid Fluted Column with Double-Volute Capital
  function createPersepolisColumn(height = 11.5, radius = 0.56) {
    const group = new THREE.Group();

    // Bell-shaped Persepolis Base
    const base = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.15, radius * 1.55, 1.1, 16), darkStoneMat);
    base.position.y = 0.55;
    group.add(base);

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(radius * 3.2, 0.45, radius * 3.2), darkStoneMat);
    plinth.position.y = 0.225;
    group.add(plinth);

    // Fluted Shaft (16-sided approximation)
    const shaftH = height - 2.6;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.86, radius, shaftH, 16), stoneMat);
    shaft.position.y = 1.1 + shaftH / 2;
    group.add(shaft);

    // Gilded Collar Ring
    const collar = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.92, 0.1, 8, 20), goldMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.1 + shaftH;
    group.add(collar);

    // Lotus & Double-Bull Capital
    const lotus = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.35, radius * 0.85, 0.85, 12), stoneMat);
    lotus.position.y = 1.1 + shaftH + 0.45;
    group.add(lotus);

    const bullBeam = new THREE.Mesh(new THREE.BoxGeometry(radius * 3.8, 0.72, radius * 1.5), goldMat);
    bullBeam.position.y = 1.1 + shaftH + 1.15;
    group.add(bullBeam);

    return group;
  }

  // Helper: Glowing Ceremonial Fire Brazier
  function createBrazier(x, y, z) {
    const g = new THREE.Group();
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.52, 1.4, 8), darkStoneMat);
    stand.position.y = 0.7;
    g.add(stand);

    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.34, 0.42, 10), goldMat);
    bowl.position.y = 1.55;
    g.add(bowl);

    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.36, 0.95, 7),
      new THREE.MeshBasicMaterial({ color: 0xffb84d })
    );
    flame.position.y = 2.05;
    g.add(flame);
    flameMeshes.push(flame);

    const light = new THREE.PointLight(0xff9f38, 3.2, 18, 1.8);
    light.position.set(x, y + 2.4, z);
    scene.add(light);
    fireLights.push({ light, base: 3.2, phase: Math.random() * Math.PI * 2 });

    g.position.set(x, y, z);
    scene.add(g);
  }

  // ------------------------------------------------------------
  // 1. GRAND PERSEPOLIS TERRACE FLOOR & PROCESSIONS
  // ------------------------------------------------------------
  const terraceFloor = new THREE.Mesh(new THREE.BoxGeometry(90, 2, 150), darkStoneMat);
  terraceFloor.position.set(0, -1, -24);
  scene.add(terraceFloor);

  // Subtle architectural stone grid lines
  const gridHelper = new THREE.GridHelper(130, 52, 0xd4af37, 0x3a3228);
  gridHelper.position.set(0, 0.02, -24);
  gridHelper.material.opacity = 0.22;
  gridHelper.material.transparent = true;
  scene.add(gridHelper);

  // Central ceremonial stone runner
  const runner = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.14, 128), stoneMat);
  runner.position.set(0, 0.07, -22);
  scene.add(runner);

  // ------------------------------------------------------------
  // 2. MONUMENT I: GATE OF ALL NATIONS (Z = +26)
  // ------------------------------------------------------------
  const gateGroup = new THREE.Group();
  gateGroup.position.set(0, 0, 26);

  const leftPylon = new THREE.Mesh(new THREE.BoxGeometry(4.2, 13.5, 4.8), stoneMat);
  leftPylon.position.set(-5.8, 6.75, 0);
  gateGroup.add(leftPylon);

  const rightPylon = new THREE.Mesh(new THREE.BoxGeometry(4.2, 13.5, 4.8), stoneMat);
  rightPylon.position.set(5.8, 6.75, 0);
  gateGroup.add(rightPylon);

  // Glazed Lapis & Gold Frieze Bands on Gate
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(17.2, 2.2, 5.4), stoneMat);
  lintel.position.set(0, 14.4, 0);
  gateGroup.add(lintel);

  const frieze = new THREE.Mesh(new THREE.BoxGeometry(17.6, 0.65, 5.6), lapisMat);
  frieze.position.set(0, 13.5, 0);
  gateGroup.add(frieze);

  const crown = new THREE.Mesh(new THREE.BoxGeometry(18.2, 0.45, 5.9), goldMat);
  crown.position.set(0, 15.65, 0);
  gateGroup.add(crown);

  // Ceremonial Entry Steps
  for (let i = 0; i < 4; i++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(16 + i * 1.4, 0.35, 1.4), darkStoneMat);
    step.position.set(0, 0.18 + (3 - i) * 0.12, 4.5 + i * 1.35);
    gateGroup.add(step);
  }
  scene.add(gateGroup);
  createBrazier(-8.8, 0, 29.5);
  createBrazier(8.8, 0, 29.5);

  // ------------------------------------------------------------
  // 3. MONUMENT II: APADANA PALACE & TURQUOISE HOWZ (Z = +4)
  // ------------------------------------------------------------
  const apadanaPlatform = new THREE.Mesh(new THREE.BoxGeometry(34, 1.1, 22), darkStoneMat);
  apadanaPlatform.position.set(0, 0.55, 4);
  scene.add(apadanaPlatform);

  // Turquoise Ceremonial Pool (Howz) in front of Apadana
  const poolRim = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.45, 5.6), goldMat);
  poolRim.position.set(0, 0.25, 16.5);
  scene.add(poolRim);

  const poolWater = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.48, 4.8), turquoiseMat);
  poolWater.position.set(0, 0.27, 16.5);
  scene.add(poolWater);

  // Apadana Colonnade (4x3 monumental columns)
  const apadanaX = [-12, -5.5, 5.5, 12];
  const apadanaZ = [10, 3, -4];
  apadanaX.forEach((x) => {
    apadanaZ.forEach((z) => {
      const col = createPersepolisColumn(12.2, 0.6);
      col.position.set(x, 1.1, z);
      scene.add(col);
    });
  });

  // ------------------------------------------------------------
  // 4. MONUMENT III: HALL OF A HUNDRED COLUMNS (Z = -22)
  // ------------------------------------------------------------
  const hallCoordsX = [-14, -8, 8, 14];
  const hallCoordsZ = [-16, -22, -28];
  hallCoordsX.forEach((x) => {
    hallCoordsZ.forEach((z) => {
      const col = createPersepolisColumn(10.4, 0.5);
      col.position.set(x, 0, z);
      scene.add(col);
    });
  });

  // Illuminated Lapis & Turquoise Architrave Beams
  [-16, -22, -28].forEach((z) => {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(30, 0.6, 1.1), lapisMat);
    beam.position.set(0, 10.6, z);
    scene.add(beam);
  });
  createBrazier(-5.2, 0, -16);
  createBrazier(5.2, 0, -16);

  // ------------------------------------------------------------
  // 5. MONUMENT IV: TACHARA ROYAL WALKWAY (Z = -44)
  // ------------------------------------------------------------
  for (let i = 0; i < 4; i++) {
    const z = -37 - i * 4.2;
    const leftArch = new THREE.Mesh(new THREE.BoxGeometry(1.4, 7.6, 1.4), stoneMat);
    leftArch.position.set(-6.4, 3.8, z);
    scene.add(leftArch);

    const rightArch = new THREE.Mesh(new THREE.BoxGeometry(1.4, 7.6, 1.4), stoneMat);
    rightArch.position.set(6.4, 3.8, z);
    scene.add(rightArch);

    const topBar = new THREE.Mesh(new THREE.BoxGeometry(14.6, 0.7, 1.6), i % 2 === 0 ? goldMat : lapisMat);
    topBar.position.set(0, 7.9, z);
    scene.add(topBar);
  }

  // ------------------------------------------------------------
  // 6. MONUMENT V: ROYAL TREASURY SANCTUARY (Z = -62)
  // ------------------------------------------------------------
  const treasuryBase = new THREE.Mesh(new THREE.BoxGeometry(28, 1.2, 16), darkStoneMat);
  treasuryBase.position.set(0, 0.6, -62);
  scene.add(treasuryBase);

  [-10, -4, 4, 10].forEach((x) => {
    const col = createPersepolisColumn(9.6, 0.48);
    col.position.set(x, 1.2, -57);
    scene.add(col);
  });

  // Central Gilded Winged Monolith
  const monolith = new THREE.Mesh(new THREE.OctahedronGeometry(1.9, 0), goldMat);
  monolith.position.set(0, 5.2, -62);
  scene.add(monolith);

  const monolithRing = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.08, 10, 40), turquoiseMat);
  monolithRing.position.set(0, 5.2, -62);
  scene.add(monolithRing);

  // ------------------------------------------------------------
  // 7. MONUMENT VI: MOUNT RAHMAT TERRACE & STARLIT HORIZON (Z = -82)
  // ------------------------------------------------------------
  const rahmatSteps = new THREE.Mesh(new THREE.CylinderGeometry(11, 14, 2.2, 12), darkStoneMat);
  rahmatSteps.position.set(0, 1.1, -80);
  scene.add(rahmatSteps);

  createBrazier(-6.5, 2.2, -78);
  createBrazier(6.5, 2.2, -78);

  // Distant Mount Rahmat Silhouette Ridges
  const mountainMat = new THREE.MeshStandardMaterial({ color: 0x1d1c24, roughness: 1, metalness: 0 });
  const ridge1 = new THREE.Mesh(new THREE.ConeGeometry(42, 30, 7), mountainMat);
  ridge1.position.set(-28, 12, -122);
  scene.add(ridge1);

  const ridge2 = new THREE.Mesh(new THREE.ConeGeometry(52, 36, 7), mountainMat);
  ridge2.position.set(22, 15, -130);
  scene.add(ridge2);

  // ------------------------------------------------------------
  // 8. ATMOSPHERIC GOLDEN DUST MOTES & STARFIELD
  // ------------------------------------------------------------
  const particleCount = 520;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 70;
    pPos[i * 3 + 1] = Math.random() * 26 + 0.5;
    pPos[i * 3 + 2] = Math.random() * 140 - 95;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0xf4c430,
    size: 0.19,
    transparent: true,
    opacity: 0.65
  });
  const dustMotes = new THREE.Points(pGeo, pMat);
  scene.add(dustMotes);

  // ------------------------------------------------------------
  // 9. CAMERA CHOREOGRAPHY WAYPOINTS (6 Monuments)
  // ------------------------------------------------------------
  const waypoints = [
    { pos: new THREE.Vector3(7.5, 6.8, 41), look: new THREE.Vector3(-2, 6.2, 24) },      // 0: Gate of All Nations
    { pos: new THREE.Vector3(-10, 7.6, 20), look: new THREE.Vector3(2, 5.2, 3) },        // 1: Apadana & Howz
    { pos: new THREE.Vector3(10.5, 6.6, -7), look: new THREE.Vector3(-2, 5.2, -23) },    // 2: Hundred Columns
    { pos: new THREE.Vector3(-8.5, 5.8, -31), look: new THREE.Vector3(1, 4.4, -47) },    // 3: Tachara Walkway
    { pos: new THREE.Vector3(9.5, 6.8, -48), look: new THREE.Vector3(-1, 4.8, -62) },    // 4: Royal Treasury
    { pos: new THREE.Vector3(0, 9.2, -64), look: new THREE.Vector3(0, 3.6, -82) }        // 5: Rahmat Terrace
  ];

  // Interactive 3D Hotspots (for Explore Mode)
  const hotspots = [
    {
      id: 'gate',
      pos: new THREE.Vector3(0, 12.2, 26),
      titleFa: 'دروازه ملل',
      titleEn: 'Gate of All Nations',
      kickerFa: 'بنای اول · معرفی',
      kickerEn: 'MONUMENT I · INTRO',
      img: 'assets/materials/landmarks/azadi-tower.jpg',
      descFa: 'دروازه ورودی سرای دیجیتال سید علی الحسینی؛ توسعه‌دهنده بک‌اند پایتون (Django، FastAPI، PostgreSQL و Docker).',
      descEn: 'Gateway to Seyed Ali Alhosseini’s backend engineering portfolio (Python, Django, FastAPI, PostgreSQL & Docker).'
    },
    {
      id: 'apadana',
      pos: new THREE.Vector3(0, 8.8, 5),
      titleFa: 'کاخ آپادانا',
      titleEn: 'Apadana Palace',
      kickerFa: 'بنای دوم · درباره من',
      kickerEn: 'MONUMENT II · ABOUT',
      img: 'assets/materials/landmarks/persepolis.jpg',
      descFa: 'بنیان مهندسی نرم‌افزار، تحصیلات در دانشگاه تهران و رویکرد طراحی سیستم‌های مقیاس‌پذیر و تمیز.',
      descEn: 'Engineering foundations, Computer Engineering at University of Tehran, and scalable backend architecture.'
    },
    {
      id: 'columns',
      pos: new THREE.Vector3(0, 9.5, -22),
      titleFa: 'تالار صدستون',
      titleEn: 'Hall of 100 Columns',
      kickerFa: 'بنای سوم · مهارت‌ها',
      kickerEn: 'MONUMENT III · TECH STACK',
      img: 'assets/materials/tabatabaei-stained-glass.jpg',
      descFa: 'ستون‌های فنی شامل Python، Django REST، FastAPI، PostgreSQL، Redis، Docker، Linux و CI/CD.',
      descEn: 'Technical pillars: Python, Django REST, FastAPI, PostgreSQL, Redis, Docker, Linux and CI/CD.'
    },
    {
      id: 'tachara',
      pos: new THREE.Vector3(0, 7.6, -44),
      titleFa: 'کاخ تچر',
      titleEn: 'Tachara Palace',
      kickerFa: 'بنای چهارم · سوابق کاری',
      kickerEn: 'MONUMENT IV · EXPERIENCE',
      img: 'assets/materials/landmarks/si-o-se-pol.jpg',
      descFa: 'مرور مسیر حرفه‌ای در طراحی ربات‌های تلگرام، APIهای وب و پلتفرم‌های آموزشی.',
      descEn: 'Chronicle of work building Telegram bots, web REST APIs and educational platforms.'
    },
    {
      id: 'treasury',
      pos: new THREE.Vector3(0, 7.5, -62),
      titleFa: 'خزانه شاهی',
      titleEn: 'Royal Treasury',
      kickerFa: 'بنای پنجم · پروژه‌ها و گالری',
      kickerEn: 'MONUMENT V · PROJECTS',
      img: 'assets/materials/iranian-tile.jpg',
      descFa: 'پروژه‌های برگزیده (Vidachain، Alhoseini.com، آکادمی قلی‌نژاد، سیستم کتابخانه) به همراه گنجینه تصاویر واقعی ایران.',
      descEn: 'Featured backend projects alongside a curated exhibition of real Iranian craft and landmarks.'
    },
    {
      id: 'terrace',
      pos: new THREE.Vector3(0, 5.2, -80),
      titleFa: 'صفه کوه رحمت',
      titleEn: 'Rahmat Terrace',
      kickerFa: 'بنای ششم · تماس',
      kickerEn: 'MONUMENT VI · CONTACT',
      img: 'assets/materials/tabatabaei-house.jpg',
      descFa: 'راه‌های ارتباطی مستقیم (ایمیل، تلگرام، گیت‌هاب) و فرم ارسال پیام برای همکاری‌های جدید.',
      descEn: 'Direct channels (Email, Telegram, GitHub) and message form for backend collaborations.'
    }
  ];

  // Build Hotspot DOM elements
  const hotspotEls = hotspots.map((h) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hotspot-pin';
    btn.innerHTML = `<span class="hotspot-dot"></span><span class="hotspot-text">${h.titleFa}</span>`;
    btn.addEventListener('click', () => {
      window.dispatchEvent(new CustomEvent('persepolis:hotspot', { detail: h }));
    });
    if (hotspotsLayer) hotspotsLayer.appendChild(btn);
    return { data: h, el: btn };
  });

  // State
  let scrollProgress = 0;
  let exploreMode = false;
  let isDragging = false;
  let lastPointerX = 0;
  let lastPointerY = 0;
  let orbitYaw = 0.25;
  let orbitPitch = 0.22;
  let orbitRadius = 22;
  const orbitTarget = new THREE.Vector3(0, 5.5, 4);
  const targetCamPos = new THREE.Vector3().copy(waypoints[0].pos);
  const targetLookAt = new THREE.Vector3().copy(waypoints[0].look);
  const currentLookAt = new THREE.Vector3().copy(waypoints[0].look);

  // Subtle pointer parallax in story mode + full drag orbit in explore mode
  let pointerNormX = 0;
  let pointerNormY = 0;

  window.addEventListener('pointermove', (e) => {
    pointerNormX = (e.clientX / window.innerWidth - 0.5) * 2;
    pointerNormY = (e.clientY / window.innerHeight - 0.5) * 2;

    if (exploreMode && isDragging) {
      const dx = e.clientX - lastPointerX;
      const dy = e.clientY - lastPointerY;
      orbitYaw -= dx * 0.0065;
      orbitPitch = Math.max(0.05, Math.min(0.85, orbitPitch + dy * 0.005));
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
    }
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (!exploreMode) return;
    isDragging = true;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
  });

  window.addEventListener('pointerup', () => { isDragging = false; });

  canvas.addEventListener('wheel', (e) => {
    if (!exploreMode) return;
    e.preventDefault();
    orbitRadius = Math.max(10, Math.min(48, orbitRadius + e.deltaY * 0.02));
  }, { passive: false });

  // Theme Sync (alijsh/persian-colors lighting palettes)
  const themeConfigs = {
    lapis: { bg: 0x090d16, fog: 0x0b101a, sun: 0xf6c978, fill: 0x00a693, sunInt: 1.55, ambInt: 0.55 },
    parchment: { bg: 0xe9dec8, fog: 0xe6dac2, sun: 0xfff0d4, fill: 0x0067a5, sunInt: 1.85, ambInt: 0.92 },
    ruby: { bg: 0x16090c, fog: 0x1a0b0f, sun: 0xf29f6d, fill: 0xcc3333, sunInt: 1.5, ambInt: 0.5 },
    emerald: { bg: 0x071410, fog: 0x081814, sun: 0xe8c47a, fill: 0x00a693, sunInt: 1.45, ambInt: 0.54 }
  };

  function setTheme(themeId) {
    const cfg = themeConfigs[themeId] || themeConfigs.lapis;
    scene.background.setHex(cfg.bg);
    scene.fog.color.setHex(cfg.fog);
    sunLight.color.setHex(cfg.sun);
    sunLight.intensity = cfg.sunInt;
    fillLight.color.setHex(cfg.fill);
    ambientLight.intensity = cfg.ambInt;
  }

  function setProgress(p) {
    scrollProgress = Math.max(0, Math.min(1, p));
  }

  function setExploreMode(enabled, activeIndex = 0) {
    exploreMode = Boolean(enabled);
    if (exploreMode) {
      const wp = waypoints[Math.max(0, Math.min(waypoints.length - 1, activeIndex))];
      orbitTarget.copy(wp.look);
      orbitRadius = 22;
      orbitYaw = 0.35;
      orbitPitch = 0.25;
    }
  }

  function flyToChapter(index) {
    const wp = waypoints[Math.max(0, Math.min(waypoints.length - 1, index))];
    orbitTarget.copy(wp.look);
  }

  function updateHotspotLanguage(lang) {
    hotspotEls.forEach(({ data, el }) => {
      const text = el.querySelector('.hotspot-text');
      if (text) text.textContent = lang === 'fa' ? data.titleFa : data.titleEn;
    });
  }

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Render Loop
  const clock = new THREE.Clock();
  const tempVec = new THREE.Vector3();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    if (!exploreMode) {
      // Interpolate smoothly along the 6 Persepolis waypoints
      const scaled = scrollProgress * (waypoints.length - 1);
      const i0 = Math.min(waypoints.length - 2, Math.floor(scaled));
      const frac = scaled - i0;
      const smoothFrac = frac * frac * (3 - 2 * frac);

      targetCamPos.lerpVectors(waypoints[i0].pos, waypoints[i0 + 1].pos, smoothFrac);
      targetLookAt.lerpVectors(waypoints[i0].look, waypoints[i0 + 1].look, smoothFrac);

      if (!prefersReducedMotion) {
        targetCamPos.x += pointerNormX * 1.1;
        targetCamPos.y += -pointerNormY * 0.55;
      }
    } else {
      targetCamPos.set(
        orbitTarget.x + Math.sin(orbitYaw) * Math.cos(orbitPitch) * orbitRadius,
        orbitTarget.y + Math.sin(orbitPitch) * orbitRadius + 2.5,
        orbitTarget.z + Math.cos(orbitYaw) * Math.cos(orbitPitch) * orbitRadius
      );
      targetLookAt.copy(orbitTarget);
    }

    camera.position.lerp(targetCamPos, 0.065);
    currentLookAt.lerp(targetLookAt, 0.075);
    camera.lookAt(currentLookAt);

    // Animate golden monolith, dust motes, and brazier firelight
    if (!prefersReducedMotion) {
      monolith.rotation.y = t * 0.45;
      monolith.position.y = 5.2 + Math.sin(t * 1.6) * 0.25;
      monolithRing.rotation.x = Math.PI / 2 + Math.sin(t * 0.8) * 0.25;
      monolithRing.rotation.y = t * 0.35;
      dustMotes.rotation.y = t * 0.015;

      fireLights.forEach((f, idx) => {
        f.light.intensity = f.base + Math.sin(t * 7.5 + f.phase) * 0.45;
        if (flameMeshes[idx]) {
          flameMeshes[idx].scale.y = 0.92 + Math.sin(t * 9 + f.phase) * 0.14;
        }
      });
    }

    // Project 3D Hotspots to 2D Screen Coordinates in Explore Mode
    if (exploreMode) {
      hotspotEls.forEach(({ data, el }) => {
        tempVec.copy(data.pos).project(camera);
        const isBehind = tempVec.z > 1;
        el.classList.toggle('is-behind', isBehind);
        if (!isBehind) {
          const x = (tempVec.x * 0.5 + 0.5) * window.innerWidth;
          const y = (-tempVec.y * 0.5 + 0.5) * window.innerHeight;
          el.style.left = `${x.toFixed(1)}px`;
          el.style.top = `${y.toFixed(1)}px`;
        }
      });
    }

    renderer.render(scene, camera);
  }

  animate();

  return {
    setProgress,
    setTheme,
    setExploreMode,
    flyToChapter,
    updateHotspotLanguage,
    isReady: true
  };
})();
