import * as THREE from 'three';

/* ============================================================
   Persepolis Reimagined — 3D WebGL Architectural Experience
   Seyed Ali Alhosseini Portfolio
   ============================================================ */

const STATIONS = [
  {
    id: 0,
    codeFa: '۰۱ / ۰۶',
    codeEn: '01 / 06',
    nameFa: 'دروازه ملل',
    nameEn: 'Gate of All Nations',
    camPos: new THREE.Vector3(0, 6.2, 54),
    lookAt: new THREE.Vector3(0, 5.2, 34),
    fogColor: 0x16121b,
    sunColor: 0xffb36b,
    ambientColor: 0x3b4d70
  },
  {
    id: 1,
    codeFa: '۰۲ / ۰۶',
    codeEn: '02 / 06',
    nameFa: 'صفه آپادانا و حوض فیروزه‌ای',
    nameEn: 'Apadana Courtyard',
    camPos: new THREE.Vector3(6.5, 5.4, 30),
    lookAt: new THREE.Vector3(0, 2.4, 14),
    fogColor: 0x0d1b26,
    sunColor: 0xffe0a8,
    ambientColor: 0x2b6d72
  },
  {
    id: 2,
    codeFa: '۰۳ / ۰۶',
    codeEn: '03 / 06',
    nameFa: 'تالار ستون‌دار آپادانا و اُرُسی',
    nameEn: 'Apadana & Orosi Hall',
    camPos: new THREE.Vector3(-5.5, 6.4, 8),
    lookAt: new THREE.Vector3(0, 5.8, -12),
    fogColor: 0x10172b,
    sunColor: 0xf4c430,
    ambientColor: 0x26547c
  },
  {
    id: 3,
    codeFa: '۰۴ / ۰۶',
    codeEn: '04 / 06',
    nameFa: 'تالار صدستون',
    nameEn: 'Hall of a Hundred Columns',
    camPos: new THREE.Vector3(0, 5.0, -18),
    lookAt: new THREE.Vector3(0, 4.4, -38),
    fogColor: 0x16101c,
    sunColor: 0xd99058,
    ambientColor: 0x3b2c4a
  },
  {
    id: 4,
    codeFa: '۰۵ / ۰۶',
    codeEn: '05 / 06',
    nameFa: 'خزانه شاهی و آثار',
    nameEn: 'Royal Treasury',
    camPos: new THREE.Vector3(5.8, 4.8, -42),
    lookAt: new THREE.Vector3(0, 3.6, -58),
    fogColor: 0x0b1624,
    sunColor: 0x62d2d0,
    ambientColor: 0x1e4066
  },
  {
    id: 5,
    codeFa: '۰۶ / ۰۶',
    codeEn: '06 / 06',
    nameFa: 'ایوان شب و بادگیر',
    nameEn: 'Night Terrace & Windcatcher',
    camPos: new THREE.Vector3(0, 6.2, -66),
    lookAt: new THREE.Vector3(0, 5.5, -88),
    fogColor: 0x050a14,
    sunColor: 0xf38400,
    ambientColor: 0x152238
  }
];

const ARTIFACTS = {
  gate: {
    tagFa: 'اثر معماری · دروازه ملل',
    tagEn: 'Monument · Gate of All Nations',
    titleFa: 'تخت جمشید (پارسه)',
    titleEn: 'Persepolis — Gate of All Nations',
    img: 'assets/materials/landmarks/persepolis.jpg',
    textFa: 'دروازه ملل نقطه ورود تشریفاتی به مجموعه تخت جمشید بود. در این پورتفلیو، این دروازه آغاز مسیر آشنایی با معماری نرم‌افزار و پروژه‌های بک‌اند است.',
    textEn: 'The ceremonial entrance to Persepolis. Here it serves as the threshold into my backend architecture and engineering journey.'
  },
  courtyard: {
    tagFa: 'معماری ایرانی · کاشان',
    tagEn: 'Persian Architecture · Kashan',
    titleFa: 'حیاط مرکزی و حوض فیروزه‌ای',
    titleEn: 'Central Courtyard & Turquoise Pool',
    img: 'assets/materials/tabatabaei-house.jpg',
    textFa: 'حوض فیروزه‌ای مرکز تعادل و آرامش خانه ایرانی است؛ دقیقاً همان نظم و تقارنی که در طراحی پایگاه‌داده و ساختار API دنبال می‌کنم.',
    textEn: 'The turquoise courtyard pool brings balance and clarity — the same calm structure I aim for in database schemas and clean APIs.'
  },
  orosi: {
    tagFa: 'نور و رنگ · اُرُسی',
    tagEn: 'Light & Craft · Orosi',
    titleFa: 'پنجره اُرُسی شیشه‌رنگی',
    titleEn: 'Orosi Stained Glass Window',
    img: 'assets/materials/tabatabaei-stained-glass.jpg',
    textFa: 'ترکیب شیشه‌های لاجوردی، فیروزه‌ای، زعفرانی و اناری؛ همانند ترکیب Python، Django، FastAPI، PostgreSQL و Docker در یک سیستم منسجم.',
    textEn: 'Lapis, turquoise, saffron and ruby glass refracting one light — mirroring how Python, Django, FastAPI, PostgreSQL and Docker work together.'
  },
  vidachain: {
    tagFa: 'پروژه بک‌اند · ۰۱',
    tagEn: 'Backend Project · 01',
    titleFa: 'Vidachain Telegram Bot',
    titleEn: 'Vidachain Telegram Bot',
    img: 'assets/materials/iranian-tile.jpg',
    textFa: 'ربات کامل مدیریت اشتراک تلگرام با پلن‌های کاربری، جریان پرداخت، کش Redis، پایگاه‌داده PostgreSQL و استقرار کامل با Docker.',
    textEn: 'Full-featured subscription management Telegram bot with user plans, payment flow, PostgreSQL, Redis caching and Docker deployment.'
  },
  alhoseini: {
    tagFa: 'پروژه بک‌اند · ۰۲',
    tagEn: 'Backend Project · 02',
    titleFa: 'Alhoseini.com',
    titleEn: 'Alhoseini.com',
    img: 'assets/materials/qom-rug.jpg',
    textFa: 'وب‌اپلیکیشن توسعه داده‌شده با Django و PostgreSQL همراه با منطق بک‌اند سفارشی و معماری تمیز و قابل توسعه.',
    textEn: 'Django & PostgreSQL web application featuring custom backend business logic and clean maintainable architecture.'
  },
  academy: {
    tagFa: 'پروژه بک‌اند · ۰۳',
    tagEn: 'Backend Project · 03',
    titleFa: 'Gholinejad Academy',
    titleEn: 'Gholinejad Academy',
    img: 'assets/materials/persian-miniature.jpg',
    textFa: 'پلتفرم آموزشی کامل با مدیریت دوره‌ها، سیستم احراز هویت امن و اتصال به درگاه پرداخت.',
    textEn: 'Educational platform featuring course management, secure authentication and payment gateway integration.'
  },
  library: {
    tagFa: 'پروژه بک‌اند · ۰۴',
    tagEn: 'Backend Project · 04',
    titleFa: 'Library Management System',
    titleEn: 'Library Management System',
    img: 'assets/materials/landmarks/si-o-se-pol.jpg',
    textFa: 'سیستم بک‌اند مدیریت کتابخانه با سطح دسترسی نقش‌محور، رهگیری امانت کتاب و گزارش‌گیری دقیق.',
    textEn: 'Complete library backend with role-based access control, book lending tracking and automated reporting.'
  },
  badgir: {
    tagFa: 'میراث کویر · بادگیر',
    tagEn: 'Desert Heritage · Windcatcher',
    titleFa: 'ایوان شب و ارتباط مستقیم',
    titleEn: 'Night Terrace & Direct Contact',
    img: 'assets/materials/landmarks/azadi-tower.jpg',
    textFa: 'زیر آسمان پرستاره شب کویر و سایه بادگیرها؛ آماده همکاری در پروژه‌های بک‌اند پایتون، طراحی API و ربات‌های تلگرام.',
    textEn: 'Under the starry Persian desert night — open to Python backend roles, API architecture and freelance collaborations.'
  }
};

const REAL_GALLERY = [
  { img: 'assets/materials/landmarks/persepolis.jpg', fa: 'تخت جمشید · پارسه', en: 'Persepolis' },
  { img: 'assets/materials/landmarks/azadi-tower.jpg', fa: 'برج آزادی · تهران', en: 'Azadi Tower' },
  { img: 'assets/materials/landmarks/si-o-se-pol.jpg', fa: 'سی‌وسه‌پل · اصفهان', en: 'Si-o-se-pol' },
  { img: 'assets/materials/iranian-tile.jpg', fa: 'کاشی‌کاری ایرانی', en: 'Persian Tilework' },
  { img: 'assets/materials/tabatabaei-stained-glass.jpg', fa: 'اُرُسی خانه طباطبایی', en: 'Orosi Glass' },
  { img: 'assets/materials/qom-rug.jpg', fa: 'قالی ابریشم قم', en: 'Qom Silk Rug' },
  { img: 'assets/materials/tabatabaei-house.jpg', fa: 'خانه طباطبایی کاشان', en: 'Tabatabaei House' },
  { img: 'assets/materials/persian-miniature.jpg', fa: 'نگارگری ایرانی', en: 'Persian Miniature' },
  { img: 'assets/materials/landmarks/milad-tower.jpg', fa: 'برج میلاد · تهران', en: 'Milad Tower' },
  { img: 'assets/materials/landmarks/university-tehran.jpg', fa: 'سردر دانشگاه تهران', en: 'University of Tehran' }
];

const HOTSPOTS = [
  { id: 'gate', station: 0, pos: new THREE.Vector3(5.6, 7.6, 39), fa: 'دروازه ملل · پارسه', en: 'Gate of All Nations' },
  { id: 'courtyard', station: 1, pos: new THREE.Vector3(-4.2, 2.2, 16), fa: 'حوض فیروزه‌ای', en: 'Turquoise Pool' },
  { id: 'orosi', station: 2, pos: new THREE.Vector3(6.2, 6.2, -10), fa: 'شیشه‌رنگی اُرُسی', en: 'Orosi Stained Glass' },
  { id: 'vidachain', station: 4, pos: new THREE.Vector3(-4.6, 4.1, -54), fa: 'پروژه Vidachain', en: 'Vidachain Bot' },
  { id: 'alhoseini', station: 4, pos: new THREE.Vector3(4.6, 4.1, -56), fa: 'پروژه Alhoseini', en: 'Alhoseini.com' },
  { id: 'badgir', station: 5, pos: new THREE.Vector3(0, 8.8, -86), fa: 'بادگیر و ایوان شب', en: 'Desert Windcatcher' }
];

const THEMES = [
  { id: 'lapis', fa: 'لاجوردی', en: 'Lapis' },
  { id: 'parchment', fa: 'کاهگلی', en: 'Parchment' },
  { id: 'ruby', fa: 'اناری', en: 'Ruby' },
  { id: 'emerald', fa: 'زمردی', en: 'Emerald' }
];

// State
let currentLang = localStorage.getItem('portfolio-lang') || 'fa';
let currentThemeIndex = Math.max(0, THEMES.findIndex((t) => t.id === localStorage.getItem('portfolio-theme')));
let activeStation = 0;
let targetProgress = 0; // 0 .. STATIONS.length - 1
let currentProgress = 0;
let autoTour = false;
let pointerX = 0;
let pointerY = 0;

// DOM refs
const html = document.documentElement;
const body = document.body;
const canvas = document.getElementById('sceneCanvas');
const preloader = document.getElementById('preloader');
const preloaderFill = document.getElementById('preloaderFill');
const hotspotsLayer = document.getElementById('hotspotsLayer');
const hudStationCode = document.getElementById('hudStationCode');
const hudStationName = document.getElementById('hudStationName');
const waypointsProgress = document.getElementById('waypointsProgress');
const stationPanels = [...document.querySelectorAll('.station-panel')];
const waypoints = [...document.querySelectorAll('.waypoint')];
const inspectorDrawer = document.getElementById('inspectorDrawer');
const drawerTag = document.getElementById('drawerTag');
const drawerBody = document.getElementById('drawerBody');
const drawerClose = document.getElementById('drawerClose');
const themeToggle = document.getElementById('themeToggle');
const themeLabel = document.getElementById('themeLabel');
const langToggle = document.getElementById('langToggle');
const langLabel = document.getElementById('langLabel');
const tourBtn = document.getElementById('tourBtn');
const toggleViewBtn = document.getElementById('toggleViewBtn');

/* ---------- Procedural Sandstone Texture (No external CORS needed) ---------- */
function createStoneTexture(baseHex, grainHex) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle carved ashlar lines
  ctx.strokeStyle = 'rgba(0,0,0,0.16)';
  ctx.lineWidth = 2;
  for (let y = 0; y < 256; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
    const offset = (y / 64) % 2 === 0 ? 0 : 64;
    for (let x = offset; x < 256; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 64);
      ctx.stroke();
    }
  }

  // Desert sandstone grain
  ctx.fillStyle = grainHex;
  for (let i = 0; i < 1600; i++) {
    ctx.globalAlpha = Math.random() * 0.14;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

/* ---------- Build Procedural 3D Persepolis & Persian Architecture ---------- */
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;

const scene = new THREE.Scene();
scene.background = new THREE.Color(STATIONS[0].fogColor);
scene.fog = new THREE.FogExp2(STATIONS[0].fogColor, 0.0145);

const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 260);
camera.position.copy(STATIONS[0].camPos);

// Lighting
const ambientLight = new THREE.AmbientLight(STATIONS[0].ambientColor, 1.25);
scene.add(ambientLight);

const sunLight = new THREE.DirectionalLight(STATIONS[0].sunColor, 2.2);
sunLight.position.set(28, 42, 26);
scene.add(sunLight);

const fillLight = new THREE.PointLight(0x00a693, 2.4, 70);
fillLight.position.set(0, 6, 16);
scene.add(fillLight);

const nightLantern = new THREE.PointLight(0xf38400, 3.2, 48);
nightLantern.position.set(0, 5.5, -74);
scene.add(nightLantern);

// Shared Materials
const stoneTex = createStoneTexture('#b59a78', '#5e4630');
const darkStoneTex = createStoneTexture('#4a423b', '#221c18');

const limestoneMat = new THREE.MeshStandardMaterial({
  map: stoneTex,
  roughness: 0.85,
  metalness: 0.08
});

const darkLimestoneMat = new THREE.MeshStandardMaterial({
  map: darkStoneTex,
  roughness: 0.82,
  metalness: 0.12
});

const goldTrimMat = new THREE.MeshStandardMaterial({
  color: 0xf4c430,
  roughness: 0.32,
  metalness: 0.82,
  emissive: 0x3a2800,
  emissiveIntensity: 0.25
});

const lapisMat = new THREE.MeshStandardMaterial({
  color: 0x1c39bb,
  roughness: 0.4,
  metalness: 0.25,
  emissive: 0x091652,
  emissiveIntensity: 0.3
});

const turquoiseMat = new THREE.MeshStandardMaterial({
  color: 0x00a693,
  roughness: 0.16,
  metalness: 0.35,
  emissive: 0x004a42,
  emissiveIntensity: 0.45
});

// Helper: Iconic Persepolis Fluted Column with Double-Capital
function createPersepolisColumn(height = 12, radius = 0.65) {
  const group = new THREE.Group();

  // Bell base
  const base = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.15, radius * 1.55, 1.1, 16), darkLimestoneMat);
  base.position.y = 0.55;
  group.add(base);

  // Fluted shaft
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.88, radius, height, 18), limestoneMat);
  shaft.position.y = 1.1 + height / 2;
  group.add(shaft);

  // Gold lotus ring
  const ring = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.96, 0.11, 10, 24), goldTrimMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 1.1 + height - 0.2;
  group.add(ring);

  // Stylized Achaemenid Double-Bull Capital
  const capCore = new THREE.Mesh(new THREE.BoxGeometry(radius * 3.4, 1.1, radius * 1.5), limestoneMat);
  capCore.position.y = 1.1 + height + 0.6;
  group.add(capCore);

  const capCrown = new THREE.Mesh(new THREE.BoxGeometry(radius * 2.4, 0.35, radius * 1.65), goldTrimMat);
  capCrown.position.y = 1.1 + height + 1.25;
  group.add(capCrown);

  return group;
}

// Ceremonial Ground Platform & Desert Floor
const desertFloor = new THREE.Mesh(
  new THREE.PlaneGeometry(340, 340),
  new THREE.MeshStandardMaterial({ color: 0x261f1a, roughness: 0.96 })
);
desertFloor.rotation.x = -Math.PI / 2;
desertFloor.position.y = -0.2;
scene.add(desertFloor);

const terracePlatform = new THREE.Mesh(new THREE.BoxGeometry(36, 0.8, 170), darkLimestoneMat);
terracePlatform.position.set(0, -0.35, -18);
scene.add(terracePlatform);

// Central Carpet/Stone Ceremonial Runner
const runner = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.08, 150), lapisMat);
runner.position.set(0, 0.06, -15);
scene.add(runner);

const runnerTrimL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 150), goldTrimMat);
runnerTrimL.position.set(-3.45, 0.07, -15);
scene.add(runnerTrimL);
const runnerTrimR = runnerTrimL.clone();
runnerTrimR.position.x = 3.45;
scene.add(runnerTrimR);

// --- STATION 01: Gate of All Nations (z = 38) ---
const gateGroup = new THREE.Group();
gateGroup.position.set(0, 0, 38);

const pylonGeo = new THREE.BoxGeometry(4.4, 13.5, 4.4);
const pylonL = new THREE.Mesh(pylonGeo, limestoneMat);
pylonL.position.set(-6.2, 6.75, 0);
const pylonR = pylonL.clone();
pylonR.position.x = 6.2;
gateGroup.add(pylonL, pylonR);

// Lintel beam + Winged Gold Emblem
const lintel = new THREE.Mesh(new THREE.BoxGeometry(18.5, 1.8, 4.8), darkLimestoneMat);
lintel.position.set(0, 14.1, 0);
gateGroup.add(lintel);

const lintelGold = new THREE.Mesh(new THREE.BoxGeometry(19, 0.35, 5.0), goldTrimMat);
lintelGold.position.set(0, 15.15, 0);
gateGroup.add(lintelGold);

// Stepped battlements
for (let x = -7.5; x <= 7.5; x += 2.5) {
  const merlon = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.0, 1.0), limestoneMat);
  merlon.position.set(x, 15.8, 2.0);
  gateGroup.add(merlon);
}

// Guardian Pedestals (Lamassu-inspired abstract monoliths)
[-6.2, 6.2].forEach((x) => {
  const ped = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.2, 5.4), darkLimestoneMat);
  ped.position.set(x, 1.6, 3.4);
  gateGroup.add(ped);
  const goldBand = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.25, 5.5), goldTrimMat);
  goldBand.position.set(x, 3.25, 3.4);
  gateGroup.add(goldBand);
});
scene.add(gateGroup);

// --- STATION 02: Apadana Courtyard & Turquoise Howz (z = 15) ---
const poolRim = new THREE.Mesh(new THREE.BoxGeometry(14.6, 0.55, 11.6), limestoneMat);
poolRim.position.set(0, 0.25, 15);
scene.add(poolRim);

const poolWater = new THREE.Mesh(new THREE.BoxGeometry(13.2, 0.45, 10.2), turquoiseMat);
poolWater.position.set(0, 0.35, 15);
scene.add(poolWater);

// Subtle golden fountain centerpiece
const fountain = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 1.1, 1.4, 12), goldTrimMat);
fountain.position.set(0, 0.9, 15);
scene.add(fountain);

// --- STATION 03: Apadana Columned Hall & Orosi Colored Stained Glass (z = -8) ---
const apadanaZ = [-2, -8, -14];
const apadanaX = [-11, -5.5, 5.5, 11];
apadanaZ.forEach((z) => {
  apadanaX.forEach((x) => {
    const col = createPersepolisColumn(12.5, 0.68);
    col.position.set(x, 0, z);
    scene.add(col);
  });
});

// Glowing Orosi Stained-Glass Panels flanking the hall
const orosiColors = [0x1c39bb, 0x00a693, 0xf4c430, 0xcc3333];
orosiColors.forEach((hex, idx) => {
  const paneMat = new THREE.MeshStandardMaterial({
    color: hex,
    emissive: hex,
    emissiveIntensity: 0.72,
    transparent: true,
    opacity: 0.72,
    roughness: 0.1
  });
  const paneL = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 7.2), paneMat);
  paneL.position.set(-14.2, 5.6, -2 - idx * 4);
  paneL.rotation.y = Math.PI / 2;
  scene.add(paneL);

  const paneR = paneL.clone();
  paneR.position.x = 14.2;
  paneR.rotation.y = -Math.PI / 2;
  scene.add(paneR);
});

// --- STATION 04: Hall of a Hundred Columns (z = -24 to -44) ---
for (let z = -24; z >= -42; z -= 6) {
  [-9.5, -4.8, 4.8, 9.5].forEach((x) => {
    const col = createPersepolisColumn(10.5, 0.56);
    col.position.set(x, 0, z);
    scene.add(col);
  });

  // Glowing golden fire braziers along the corridor
  [-4.8, 4.8].forEach((x) => {
    const brazier = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.25, 1.3, 10), darkLimestoneMat);
    brazier.position.set(x * 0.72, 0.65, z);
    scene.add(brazier);
    const ember = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xf4c430 })
    );
    ember.position.set(x * 0.72, 1.4, z);
    scene.add(ember);
  });
}

// --- STATION 05: Royal Treasury Exhibition Stelae (z = -56) ---
const texLoader = new THREE.TextureLoader();
const treasuryTextures = [
  'assets/materials/iranian-tile.jpg',
  'assets/materials/tabatabaei-stained-glass.jpg',
  'assets/materials/qom-rug.jpg',
  'assets/materials/landmarks/persepolis.jpg'
];

const stelaePositions = [
  { x: -6.2, z: -54, ry: 0.35 },
  { x: 6.2, z: -54, ry: -0.35 },
  { x: -5.2, z: -61, ry: 0.25 },
  { x: 5.2, z: -61, ry: -0.25 }
];

stelaePositions.forEach((p, idx) => {
  const steleGroup = new THREE.Group();
  steleGroup.position.set(p.x, 0, p.z);
  steleGroup.rotation.y = p.ry;

  const pedestal = new THREE.Mesh(new THREE.BoxGeometry(3.8, 5.2, 0.55), darkLimestoneMat);
  pedestal.position.y = 2.6;
  steleGroup.add(pedestal);

  const frame = new THREE.Mesh(new THREE.BoxGeometry(4.0, 5.4, 0.42), goldTrimMat);
  frame.position.y = 2.6;
  steleGroup.add(frame);

  const photoTex = texLoader.load(treasuryTextures[idx]);
  photoTex.colorSpace = THREE.SRGBColorSpace;
  const artPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(3.35, 4.45),
    new THREE.MeshBasicMaterial({ map: photoTex })
  );
  artPlane.position.set(0, 2.75, 0.3);
  steleGroup.add(artPlane);

  scene.add(steleGroup);
});

// --- STATION 06: Desert Night Terrace & Badgir Windcatcher (z = -86) ---
const badgirGroup = new THREE.Group();
badgirGroup.position.set(0, 0, -86);

const towerBody = new THREE.Mesh(new THREE.BoxGeometry(9.5, 13.5, 5.5), limestoneMat);
towerBody.position.y = 6.75;
badgirGroup.add(towerBody);

const towerRoof = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.7, 6.2), goldTrimMat);
towerRoof.position.y = 13.85;
badgirGroup.add(towerRoof);

// Vertical windcatcher vents
for (let x = -3.2; x <= 3.2; x += 1.6) {
  const vent = new THREE.Mesh(new THREE.BoxGeometry(0.65, 6.4, 5.7), darkLimestoneMat);
  vent.position.set(x, 9.6, 0);
  badgirGroup.add(vent);
}

// Glowing warm lantern niche
const lanternBox = new THREE.Mesh(
  new THREE.BoxGeometry(2.6, 3.8, 0.4),
  new THREE.MeshBasicMaterial({ color: 0xf38400 })
);
lanternBox.position.set(0, 2.8, 2.8);
badgirGroup.add(lanternBox);
scene.add(badgirGroup);

// --- Atmospheric Golden Dust & Starfield Particles ---
const particleCount = 650;
const positions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount; i++) {
  positions[i * 3] = (Math.random() - 0.5) * 90;
  positions[i * 3 + 1] = Math.random() * 34 + 1;
  positions[i * 3 + 2] = 60 - Math.random() * 170;
}
const particleGeo = new THREE.BufferGeometry();
particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const particleMat = new THREE.PointsMaterial({
  color: 0xf4c430,
  size: 0.24,
  transparent: true,
  opacity: 0.72
});
const particles = new THREE.Points(particleGeo, particleMat);
scene.add(particles);

/* ---------- Build Smooth Camera Flight Splines ---------- */
const camCurve = new THREE.CatmullRomCurve3(STATIONS.map((s) => s.camPos));
const lookCurve = new THREE.CatmullRomCurve3(STATIONS.map((s) => s.lookAt));

/* ---------- Build Projected 3D Hotspots DOM ---------- */
const hotspotEls = HOTSPOTS.map((hs) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'hotspot-marker';
  btn.innerHTML = `<span class="hotspot-pulse"></span><span class="hs-text">${currentLang === 'fa' ? hs.fa : hs.en}</span>`;
  btn.addEventListener('click', () => openArtifactDrawer(hs.id));
  hotspotsLayer.appendChild(btn);
  return { hs, el: btn };
});

/* ---------- UI & Language / Theme Logic ---------- */
function applyTheme(idx) {
  const theme = THEMES[idx];
  html.setAttribute('data-theme', theme.id);
  localStorage.setItem('portfolio-theme', theme.id);
  if (themeLabel) themeLabel.textContent = currentLang === 'fa' ? theme.fa : theme.en;
}

function updateStationHUD(idx) {
  activeStation = idx;
  const st = STATIONS[idx];
  if (hudStationCode) hudStationCode.textContent = currentLang === 'fa' ? st.codeFa : st.codeEn;
  if (hudStationName) hudStationName.textContent = currentLang === 'fa' ? st.nameFa : st.nameEn;

  stationPanels.forEach((p, i) => p.classList.toggle('active', i === idx));
  waypoints.forEach((w, i) => w.classList.toggle('active', i === idx));

  if (waypointsProgress) {
    waypointsProgress.style.width = `${(idx / (STATIONS.length - 1)) * 100}%`;
  }
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('portfolio-lang', lang);

  document.querySelectorAll('[data-en]').forEach((el) => {
    const val = el.getAttribute(`data-${lang}`);
    if (val !== null) el.textContent = val;
  });

  hotspotEls.forEach(({ hs, el }) => {
    const label = el.querySelector('.hs-text');
    if (label) label.textContent = lang === 'fa' ? hs.fa : hs.en;
  });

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

  applyTheme(currentThemeIndex);
  updateStationHUD(activeStation);
}

function goToStation(index) {
  const clamped = Math.max(0, Math.min(STATIONS.length - 1, index));
  targetProgress = clamped;
  updateStationHUD(clamped);
}

/* ---------- Inspector Drawer ---------- */
function openArtifactDrawer(key) {
  const item = ARTIFACTS[key];
  if (!item || !inspectorDrawer) return;
  const isFa = currentLang === 'fa';
  drawerTag.textContent = isFa ? item.tagFa : item.tagEn;
  drawerBody.innerHTML = `
    <img class="drawer-img" src="${item.img}" alt="${isFa ? item.titleFa : item.titleEn}" />
    <h3 class="drawer-title">${isFa ? item.titleFa : item.titleEn}</h3>
    <p class="drawer-text">${isFa ? item.textFa : item.textEn}</p>
  `;
  inspectorDrawer.classList.add('open');
  inspectorDrawer.setAttribute('aria-hidden', 'false');
}

function openHeritageDrawer() {
  const isFa = currentLang === 'fa';
  drawerTag.textContent = isFa ? 'گنجینه تصاویر واقعی ایران' : 'Real Iranian Photography';
  const gridHtml = REAL_GALLERY.map(
    (g, idx) => `
      <div class="drawer-gallery-item" data-gidx="${idx}">
        <img src="${g.img}" alt="${isFa ? g.fa : g.en}" loading="lazy" />
        <span>${isFa ? g.fa : g.en}</span>
      </div>
    `
  ).join('');
  drawerBody.innerHTML = `<div class="drawer-gallery-grid">${gridHtml}</div>`;
  drawerBody.querySelectorAll('.drawer-gallery-item').forEach((card) => {
    card.addEventListener('click', () => {
      const g = REAL_GALLERY[Number(card.dataset.gidx)];
      drawerBody.innerHTML = `
        <img class="drawer-img" style="height:300px" src="${g.img}" alt="${isFa ? g.fa : g.en}" />
        <h3 class="drawer-title">${isFa ? g.fa : g.en}</h3>
        <button class="btn-ghost btn-wide" type="button" id="backToGalleryBtn">${isFa ? 'بازگشت به گالری' : 'Back to Gallery'}</button>
      `;
      document.getElementById('backToGalleryBtn')?.addEventListener('click', openHeritageDrawer);
    });
  });
  inspectorDrawer.classList.add('open');
  inspectorDrawer.setAttribute('aria-hidden', 'false');
}

function closeDrawer() {
  inspectorDrawer?.classList.remove('open');
  inspectorDrawer?.setAttribute('aria-hidden', 'true');
}

/* ---------- Event Listeners ---------- */
drawerClose?.addEventListener('click', closeDrawer);

themeToggle?.addEventListener('click', () => {
  currentThemeIndex = (currentThemeIndex + 1) % THEMES.length;
  applyTheme(currentThemeIndex);
});

langToggle?.addEventListener('click', () => {
  setLanguage(currentLang === 'fa' ? 'en' : 'fa');
});

tourBtn?.addEventListener('click', () => {
  autoTour = !autoTour;
  tourBtn.classList.toggle('active', autoTour);
});

toggleViewBtn?.addEventListener('click', () => {
  const isExplore = body.classList.toggle('explore-mode');
  toggleViewBtn.classList.toggle('active', isExplore);
});

document.getElementById('brandHome')?.addEventListener('click', () => {
  autoTour = false;
  tourBtn?.classList.remove('active');
  goToStation(0);
});

document.getElementById('prevStationBtn')?.addEventListener('click', () => {
  autoTour = false;
  tourBtn?.classList.remove('active');
  goToStation(activeStation - 1);
});

document.getElementById('nextStationBtn')?.addEventListener('click', () => {
  autoTour = false;
  tourBtn?.classList.remove('active');
  goToStation(activeStation + 1);
});

waypoints.forEach((btn) => {
  btn.addEventListener('click', () => {
    autoTour = false;
    tourBtn?.classList.remove('active');
    goToStation(Number(btn.dataset.station));
  });
});

document.querySelectorAll('[data-goto]').forEach((btn) => {
  btn.addEventListener('click', () => goToStation(Number(btn.dataset.goto)));
});

document.querySelectorAll('[data-artifact]').forEach((btn) => {
  btn.addEventListener('click', () => openArtifactDrawer(btn.dataset.artifact));
});

document.getElementById('openHeritageGallery')?.addEventListener('click', openHeritageDrawer);

// Smooth Wheel Scrollytelling
window.addEventListener(
  'wheel',
  (event) => {
    // Allow scrolling inside drawer or active panel if overflowing
    if (event.target.closest('.inspector-drawer') || event.target.closest('.station-panel')) {
      const box = event.target.closest('.inspector-drawer, .station-panel');
      if (box && box.scrollHeight > box.clientHeight + 4) return;
    }
    autoTour = false;
    tourBtn?.classList.remove('active');
    targetProgress = Math.max(0, Math.min(STATIONS.length - 1, targetProgress + event.deltaY * 0.0014));
  },
  { passive: true }
);

// Touch Swipe for Mobile
let touchStartY = 0;
window.addEventListener('touchstart', (e) => {
  touchStartY = e.touches[0].clientY;
}, { passive: true });

window.addEventListener('touchmove', (e) => {
  if (e.target.closest('.inspector-drawer') || e.target.closest('.station-panel')) return;
  const dy = touchStartY - e.touches[0].clientY;
  touchStartY = e.touches[0].clientY;
  targetProgress = Math.max(0, Math.min(STATIONS.length - 1, targetProgress + dy * 0.0045));
}, { passive: true });

// Keyboard Navigation
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDrawer();
  if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') goToStation(activeStation + 1);
  if (e.key === 'ArrowUp' || e.key === 'ArrowRight') goToStation(activeStation - 1);
});

// Subtle Pointer Parallax
window.addEventListener('pointermove', (e) => {
  pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
  pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
});

// Contact Form
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const fb = document.getElementById('formFeedback');
  if (fb) {
    fb.textContent = currentLang === 'fa'
      ? 'پیام شما ثبت شد. به‌زودی پاسخ می‌دهم.'
      : 'Message received. I will get back to you soon.';
  }
  e.target.reset();
});

// Resize Handler
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

/* ---------- Animation Loop ---------- */
const clock = new THREE.Clock();
const tmpFog = new THREE.Color();
const tmpSun = new THREE.Color();
const tmpAmb = new THREE.Color();
const projVec = new THREE.Vector3();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.getElapsedTime();

  if (autoTour) {
    targetProgress += dt * 0.22;
    if (targetProgress > STATIONS.length - 1) targetProgress = 0;
  }

  // Smoothly interpolate camera progress
  currentProgress += (targetProgress - currentProgress) * 0.065;
  const maxIdx = STATIONS.length - 1;
  const u = Math.max(0, Math.min(1, currentProgress / maxIdx));

  // Update active station HUD when crossing threshold
  const nearestStation = Math.round(currentProgress);
  if (nearestStation !== activeStation) {
    updateStationHUD(nearestStation);
  }

  // Interpolate camera position & look target along 3D Persepolis spline
  const camPos = camCurve.getPointAt(u);
  const lookPos = lookCurve.getPointAt(u);

  camera.position.set(
    camPos.x + pointerX * 1.35,
    camPos.y - pointerY * 0.65 + Math.sin(elapsed * 0.7) * 0.08,
    camPos.z
  );
  camera.lookAt(lookPos.x + pointerX * 0.5, lookPos.y, lookPos.z);

  // Interpolate atmospheric lighting between adjacent stations
  const seg = Math.min(maxIdx - 1, Math.floor(currentProgress));
  const frac = currentProgress - seg;
  const stA = STATIONS[seg];
  const stB = STATIONS[seg + 1] || stA;

  tmpFog.setHex(stA.fogColor).lerp(new THREE.Color(stB.fogColor), frac);
  scene.background.copy(tmpFog);
  scene.fog.color.copy(tmpFog);

  tmpSun.setHex(stA.sunColor).lerp(new THREE.Color(stB.sunColor), frac);
  sunLight.color.copy(tmpSun);

  tmpAmb.setHex(stA.ambientColor).lerp(new THREE.Color(stB.ambientColor), frac);
  ambientLight.color.copy(tmpAmb);

  // Gentle animations on turquoise pool & golden dust
  poolWater.position.y = 0.34 + Math.sin(elapsed * 1.8) * 0.03;
  particles.rotation.y = elapsed * 0.012;
  nightLantern.intensity = 2.8 + Math.sin(elapsed * 4.5) * 0.45;

  // Project 3D Hotspots onto 2D Screen
  hotspotEls.forEach(({ hs, el }) => {
    const distStation = Math.abs(currentProgress - hs.station);
    if (distStation > 1.05) {
      el.classList.add('hidden');
      return;
    }
    projVec.copy(hs.pos).project(camera);
    if (projVec.z > 1) {
      el.classList.add('hidden');
      return;
    }
    const x = (projVec.x * 0.5 + 0.5) * window.innerWidth;
    const y = (-projVec.y * 0.5 + 0.5) * window.innerHeight;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.classList.remove('hidden');
  });

  renderer.render(scene, camera);
}

// Initialize
setLanguage(currentLang);
updateStationHUD(0);

if (preloaderFill) preloaderFill.style.width = '100%';
setTimeout(() => {
  preloader?.classList.add('hidden');
  preloader?.setAttribute('aria-hidden', 'true');
}, 650);

animate();
