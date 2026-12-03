/* ============================================================
   Dual-World 3D WebGL Architectural Engine (Three.js)
   World 1: Persepolis (تخت جمشید)
   World 2: Traditional Persian House (خانه ایرانی)
   ============================================================ */

window.PersepolisScene = (() => {
  if (typeof THREE === 'undefined') {
    return {
      setProgress: () => {},
      setTheme: () => {},
      setWorld: () => {},
      setExploreMode: () => {},
      flyToChapter: () => {},
      updateHotspotLanguage: () => {},
      isReady: false
    };
  }

  const canvas = document.getElementById('persepolisCanvas');
  const hotspotsLayer = document.getElementById('hotspotsLayer');
  if (!canvas) {
    return {
      setProgress: () => {},
      setTheme: () => {},
      setWorld: () => {},
      setExploreMode: () => {},
      flyToChapter: () => {},
      updateHotspotLanguage: () => {},
      isReady: false
    };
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
  camera.position.set(7.5, 6.8, 41);

  // Lighting Rig
  const ambientLight = new THREE.AmbientLight(0xd9c2a3, 0.58);
  scene.add(ambientLight);

  const sunLight = new THREE.DirectionalLight(0xf6c978, 1.55);
  sunLight.position.set(28, 38, 22);
  scene.add(sunLight);

  const fillLight = new THREE.DirectionalLight(0x00a693, 0.55);
  fillLight.position.set(-24, 14, -18);
  scene.add(fillLight);

  // Shared Architectural Materials (alijsh/persian-colors)
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xc5a880, roughness: 0.86, metalness: 0.06 });
  const darkStoneMat = new THREE.MeshStandardMaterial({ color: 0x6f5d47, roughness: 0.9, metalness: 0.08 });
  const adobeMat = new THREE.MeshStandardMaterial({ color: 0xd4a97d, roughness: 0.92, metalness: 0.03 });
  const warmBrickMat = new THREE.MeshStandardMaterial({ color: 0xb0764f, roughness: 0.88, metalness: 0.05 });
  const walnutWoodMat = new THREE.MeshStandardMaterial({ color: 0x4b2a19, roughness: 0.72, metalness: 0.1 });
  const plasterMat = new THREE.MeshStandardMaterial({ color: 0xe6dac4, roughness: 0.85, metalness: 0.02 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xe8bc5a,
    roughness: 0.32,
    metalness: 0.78,
    emissive: 0x3b2608,
    emissiveIntensity: 0.26
  });
  const lapisMat = new THREE.MeshStandardMaterial({
    color: 0x104c8a,
    roughness: 0.4,
    metalness: 0.22,
    emissive: 0x051c3a,
    emissiveIntensity: 0.36
  });
  const turquoiseMat = new THREE.MeshStandardMaterial({
    color: 0x00a693,
    roughness: 0.2,
    metalness: 0.34,
    emissive: 0x004a42,
    emissiveIntensity: 0.5
  });
  const crimsonGlassMat = new THREE.MeshStandardMaterial({
    color: 0xcc3333,
    roughness: 0.18,
    metalness: 0.1,
    emissive: 0x991b1b,
    emissiveIntensity: 0.75,
    transparent: true,
    opacity: 0.88
  });
  const goldGlassMat = new THREE.MeshStandardMaterial({
    color: 0xf4c430,
    roughness: 0.18,
    metalness: 0.1,
    emissive: 0xb8860b,
    emissiveIntensity: 0.75,
    transparent: true,
    opacity: 0.88
  });
  const cypressMat = new THREE.MeshStandardMaterial({ color: 0x1e5641, roughness: 0.82, metalness: 0.04 });
  const rugMat = new THREE.MeshStandardMaterial({
    color: 0x8b1e2d,
    roughness: 0.9,
    metalness: 0.04,
    emissive: 0x26060b,
    emissiveIntensity: 0.25
  });

  const animatedFlames = [];
  const animatedLights = [];

  function addLanternOrBrazier(parent, x, y, z, scale = 1, color = 0xff9f38) {
    const g = new THREE.Group();
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.26 * scale, 0.44 * scale, 1.3 * scale, 8), darkStoneMat);
    stand.position.y = 0.65 * scale;
    g.add(stand);

    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.58 * scale, 0.3 * scale, 0.38 * scale, 10), goldMat);
    bowl.position.y = 1.42 * scale;
    g.add(bowl);

    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.32 * scale, 0.85 * scale, 7),
      new THREE.MeshBasicMaterial({ color: 0xffc266 })
    );
    flame.position.y = 1.9 * scale;
    g.add(flame);
    animatedFlames.push(flame);

    const light = new THREE.PointLight(color, 3.0, 19, 1.8);
    light.position.set(0, 2.2 * scale, 0);
    g.add(light);
    animatedLights.push({ light, base: 3.0, phase: Math.random() * Math.PI * 2 });

    g.position.set(x, y, z);
    parent.add(g);
  }

  // ============================================================
  // WORLD 1: PERSEPOLIS (تخت جمشید)
  // ============================================================
  const persepolisWorld = new THREE.Group();
  scene.add(persepolisWorld);

  function createPersepolisColumn(height = 11.5, radius = 0.56) {
    const group = new THREE.Group();
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(radius * 3.2, 0.45, radius * 3.2), darkStoneMat);
    plinth.position.y = 0.225;
    group.add(plinth);

    const base = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.15, radius * 1.55, 1.1, 16), darkStoneMat);
    base.position.y = 0.55;
    group.add(base);

    const shaftH = height - 2.6;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.86, radius, shaftH, 16), stoneMat);
    shaft.position.y = 1.1 + shaftH / 2;
    group.add(shaft);

    const collar = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.92, 0.1, 8, 20), goldMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.1 + shaftH;
    group.add(collar);

    const lotus = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.35, radius * 0.85, 0.85, 12), stoneMat);
    lotus.position.y = 1.1 + shaftH + 0.45;
    group.add(lotus);

    const bullBeam = new THREE.Mesh(new THREE.BoxGeometry(radius * 3.8, 0.72, radius * 1.5), goldMat);
    bullBeam.position.y = 1.1 + shaftH + 1.15;
    group.add(bullBeam);
    return group;
  }

  // Terrace Floor & Grid
  const terraceFloor = new THREE.Mesh(new THREE.BoxGeometry(90, 2, 150), darkStoneMat);
  terraceFloor.position.set(0, -1, -24);
  persepolisWorld.add(terraceFloor);

  const pGrid = new THREE.GridHelper(130, 52, 0xd4af37, 0x3a3228);
  pGrid.position.set(0, 0.02, -24);
  pGrid.material.opacity = 0.22;
  pGrid.material.transparent = true;
  persepolisWorld.add(pGrid);

  const pRunner = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.14, 128), stoneMat);
  pRunner.position.set(0, 0.07, -22);
  persepolisWorld.add(pRunner);

  // Gate of All Nations (Z = +26)
  const gateGroup = new THREE.Group();
  gateGroup.position.set(0, 0, 26);
  const leftPylon = new THREE.Mesh(new THREE.BoxGeometry(4.2, 13.5, 4.8), stoneMat);
  leftPylon.position.set(-5.8, 6.75, 0);
  gateGroup.add(leftPylon);
  const rightPylon = new THREE.Mesh(new THREE.BoxGeometry(4.2, 13.5, 4.8), stoneMat);
  rightPylon.position.set(5.8, 6.75, 0);
  gateGroup.add(rightPylon);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(17.2, 2.2, 5.4), stoneMat);
  lintel.position.set(0, 14.4, 0);
  gateGroup.add(lintel);
  const frieze = new THREE.Mesh(new THREE.BoxGeometry(17.6, 0.65, 5.6), lapisMat);
  frieze.position.set(0, 13.5, 0);
  gateGroup.add(frieze);
  const crown = new THREE.Mesh(new THREE.BoxGeometry(18.2, 0.45, 5.9), goldMat);
  crown.position.set(0, 15.65, 0);
  gateGroup.add(crown);
  for (let i = 0; i < 4; i++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(16 + i * 1.4, 0.35, 1.4), darkStoneMat);
    step.position.set(0, 0.18 + (3 - i) * 0.12, 4.5 + i * 1.35);
    gateGroup.add(step);
  }
  persepolisWorld.add(gateGroup);
  addLanternOrBrazier(persepolisWorld, -8.8, 0, 29.5);
  addLanternOrBrazier(persepolisWorld, 8.8, 0, 29.5);

  // Apadana Palace & Turquoise Pool (Z = +4)
  const apadanaPlatform = new THREE.Mesh(new THREE.BoxGeometry(34, 1.1, 22), darkStoneMat);
  apadanaPlatform.position.set(0, 0.55, 4);
  persepolisWorld.add(apadanaPlatform);

  const pPoolRim = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.45, 5.6), goldMat);
  pPoolRim.position.set(0, 0.25, 16.5);
  persepolisWorld.add(pPoolRim);
  const pPoolWater = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.48, 4.8), turquoiseMat);
  pPoolWater.position.set(0, 0.27, 16.5);
  persepolisWorld.add(pPoolWater);

  [-12, -5.5, 5.5, 12].forEach((x) => {
    [10, 3, -4].forEach((z) => {
      const col = createPersepolisColumn(12.2, 0.6);
      col.position.set(x, 1.1, z);
      persepolisWorld.add(col);
    });
  });

  // Hall of 100 Columns (Z = -22)
  [-14, -8, 8, 14].forEach((x) => {
    [-16, -22, -28].forEach((z) => {
      const col = createPersepolisColumn(10.4, 0.5);
      col.position.set(x, 0, z);
      persepolisWorld.add(col);
    });
  });
  [-16, -22, -28].forEach((z) => {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(30, 0.6, 1.1), lapisMat);
    beam.position.set(0, 10.6, z);
    persepolisWorld.add(beam);
  });
  addLanternOrBrazier(persepolisWorld, -5.2, 0, -16);
  addLanternOrBrazier(persepolisWorld, 5.2, 0, -16);

  // Tachara Walkway (Z = -44)
  for (let i = 0; i < 4; i++) {
    const z = -37 - i * 4.2;
    const lArch = new THREE.Mesh(new THREE.BoxGeometry(1.4, 7.6, 1.4), stoneMat);
    lArch.position.set(-6.4, 3.8, z);
    persepolisWorld.add(lArch);
    const rArch = new THREE.Mesh(new THREE.BoxGeometry(1.4, 7.6, 1.4), stoneMat);
    rArch.position.set(6.4, 3.8, z);
    persepolisWorld.add(rArch);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(14.6, 0.7, 1.6), i % 2 === 0 ? goldMat : lapisMat);
    bar.position.set(0, 7.9, z);
    persepolisWorld.add(bar);
  }

  // Royal Treasury (Z = -62)
  const treasuryBase = new THREE.Mesh(new THREE.BoxGeometry(28, 1.2, 16), darkStoneMat);
  treasuryBase.position.set(0, 0.6, -62);
  persepolisWorld.add(treasuryBase);
  [-10, -4, 4, 10].forEach((x) => {
    const col = createPersepolisColumn(9.6, 0.48);
    col.position.set(x, 1.2, -57);
    persepolisWorld.add(col);
  });

  const pMonolith = new THREE.Mesh(new THREE.OctahedronGeometry(1.9, 0), goldMat);
  pMonolith.position.set(0, 5.2, -62);
  persepolisWorld.add(pMonolith);
  const pMonolithRing = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.08, 10, 40), turquoiseMat);
  pMonolithRing.position.set(0, 5.2, -62);
  persepolisWorld.add(pMonolithRing);

  // Mount Rahmat Terrace (Z = -80)
  const rahmatSteps = new THREE.Mesh(new THREE.CylinderGeometry(11, 14, 2.2, 12), darkStoneMat);
  rahmatSteps.position.set(0, 1.1, -80);
  persepolisWorld.add(rahmatSteps);
  addLanternOrBrazier(persepolisWorld, -6.5, 2.2, -78);
  addLanternOrBrazier(persepolisWorld, 6.5, 2.2, -78);

  const mountainMat = new THREE.MeshStandardMaterial({ color: 0x1d1c24, roughness: 1, metalness: 0 });
  const ridge1 = new THREE.Mesh(new THREE.ConeGeometry(42, 30, 7), mountainMat);
  ridge1.position.set(-28, 12, -122);
  persepolisWorld.add(ridge1);
  const ridge2 = new THREE.Mesh(new THREE.ConeGeometry(52, 36, 7), mountainMat);
  ridge2.position.set(22, 15, -130);
  persepolisWorld.add(ridge2);

  // ============================================================
  // WORLD 2: TRADITIONAL PERSIAN HOUSE (خانه ایرانی — کاهگل، حوض، ارسی و بادگیر)
  // ============================================================
  const houseWorld = new THREE.Group();
  houseWorld.visible = false;
  scene.add(houseWorld);

  function createCypressTree(x, z, scale = 1) {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * scale, 0.25 * scale, 1.2 * scale, 8), walnutWoodMat);
    trunk.position.y = 0.6 * scale;
    g.add(trunk);
    const foliage = new THREE.Mesh(new THREE.ConeGeometry(1.15 * scale, 4.8 * scale, 10), cypressMat);
    foliage.position.y = 3.4 * scale;
    g.add(foliage);
    g.position.set(x, 0, z);
    houseWorld.add(g);
  }

  function createPersianArchBay(width = 6, height = 7, depth = 1.2, mat = adobeMat) {
    const g = new THREE.Group();
    const pillarW = 1.05;
    const leftP = new THREE.Mesh(new THREE.BoxGeometry(pillarW, height, depth), mat);
    leftP.position.set(-width / 2 + pillarW / 2, height / 2, 0);
    g.add(leftP);
    const rightP = new THREE.Mesh(new THREE.BoxGeometry(pillarW, height, depth), mat);
    rightP.position.set(width / 2 - pillarW / 2, height / 2, 0);
    g.add(rightP);
    const spandrel = new THREE.Mesh(new THREE.BoxGeometry(width, 1.4, depth), mat);
    spandrel.position.set(0, height - 0.7, 0);
    g.add(spandrel);
    const archTrim = new THREE.Mesh(
      new THREE.TorusGeometry((width - pillarW * 2) / 2, 0.14, 8, 20, Math.PI),
      turquoiseMat
    );
    archTrim.position.set(0, height - 2.3, depth / 2 + 0.04);
    g.add(archTrim);
    return g;
  }

  // House Courtyard Brick Floor
  const houseFloor = new THREE.Mesh(new THREE.BoxGeometry(84, 2, 148), warmBrickMat);
  houseFloor.position.set(0, -1, -24);
  houseWorld.add(houseFloor);

  const hGrid = new THREE.GridHelper(124, 48, 0x00a693, 0x5c3c28);
  hGrid.position.set(0, 0.02, -24);
  hGrid.material.opacity = 0.2;
  hGrid.material.transparent = true;
  houseWorld.add(hGrid);

  // 1. HASHTI & SAR-DAR PORTAL (سردر و هشتی — Z = +26)
  const hashtiGroup = new THREE.Group();
  hashtiGroup.position.set(0, 0, 26);

  const portalFrame = createPersianArchBay(13, 12.2, 3.6, adobeMat);
  hashtiGroup.add(portalFrame);

  // Turquoise & Lapis Tile Header (سردر کاشی‌کاری)
  const portalTileBand = new THREE.Mesh(new THREE.BoxGeometry(13.4, 1.2, 3.9), lapisMat);
  portalTileBand.position.set(0, 12.5, 0);
  hashtiGroup.add(portalTileBand);
  const portalGoldTrim = new THREE.Mesh(new THREE.BoxGeometry(13.8, 0.35, 4.1), goldMat);
  portalGoldTrim.position.set(0, 13.25, 0);
  hashtiGroup.add(portalGoldTrim);

  // Partially Open Carved Wooden Doors (در چوبی دولنگه با کوبه برنجی)
  const doorL = new THREE.Mesh(new THREE.BoxGeometry(2.6, 8.2, 0.35), walnutWoodMat);
  doorL.position.set(-4.0, 4.1, 1.4);
  doorL.rotation.y = 0.48;
  hashtiGroup.add(doorL);
  const knockerL = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.06, 8, 16), goldMat);
  knockerL.position.set(-3.4, 4.2, 1.9);
  hashtiGroup.add(knockerL);

  const doorR = new THREE.Mesh(new THREE.BoxGeometry(2.6, 8.2, 0.35), walnutWoodMat);
  doorR.position.set(4.0, 4.1, 1.4);
  doorR.rotation.y = -0.48;
  hashtiGroup.add(doorR);
  const knockerR = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.06, 8, 16), goldMat);
  knockerR.position.set(3.4, 4.2, 1.9);
  hashtiGroup.add(knockerR);

  // Octagonal Hashti Carpet Tile Floor
  const hashtiOct = new THREE.Mesh(new THREE.CylinderGeometry(6.8, 7.2, 0.16, 8), lapisMat);
  hashtiOct.position.set(0, 0.08, -3.5);
  hashtiGroup.add(hashtiOct);
  houseWorld.add(hashtiGroup);
  addLanternOrBrazier(houseWorld, -7.8, 0, 28.5, 0.9);
  addLanternOrBrazier(houseWorld, 7.8, 0, 28.5, 0.9);

  // 2. CENTRAL COURTYARD & TURQUOISE HOWZ (حیاط مرکزی و حوض فیروزه‌ای — Z = +4)
  const howzRim = new THREE.Mesh(new THREE.BoxGeometry(13.5, 0.65, 11), plasterMat);
  howzRim.position.set(0, 0.32, 4);
  houseWorld.add(howzRim);

  const howzWater = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.68, 9.7), turquoiseMat);
  howzWater.position.set(0, 0.35, 4);
  houseWorld.add(howzWater);

  // Central Fountain Jet (فواره میانی حوض)
  const fountainBase = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.9, 1.2, 12), stoneMat);
  fountainBase.position.set(0, 0.8, 4);
  houseWorld.add(fountainBase);
  const fountainRing = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.08, 8, 28), turquoiseMat);
  fountainRing.rotation.x = Math.PI / 2;
  fountainRing.position.set(0, 0.72, 4);
  houseWorld.add(fountainRing);

  // Flanking Courtyard Iwans (ایوان‌های دو طرف حیاط)
  [-15, 15].forEach((x) => {
    [-3, 4, 11].forEach((z) => {
      const iwan = createPersianArchBay(6.6, 8.2, 1.6, adobeMat);
      iwan.position.set(x, 0, z);
      iwan.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2;
      houseWorld.add(iwan);
    });
  });

  // Four Courtyard Cypress Trees (سروهای حیاط)
  createCypressTree(-9.2, 11.5, 1.05);
  createCypressTree(9.2, 11.5, 1.05);
  createCypressTree(-9.2, -3.5, 1.15);
  createCypressTree(9.2, -3.5, 1.15);

  // 3. OROSI STAINED-GLASS HALL (تالار اُرُسی — Z = -22)
  const orosiHallFloor = new THREE.Mesh(new THREE.BoxGeometry(26, 0.6, 16), plasterMat);
  orosiHallFloor.position.set(0, 0.3, -22);
  houseWorld.add(orosiHallFloor);

  // Woven Persian Silk Carpet inside Orosi Hall
  const persianCarpet = new THREE.Mesh(new THREE.BoxGeometry(16, 0.12, 10), rugMat);
  persianCarpet.position.set(0, 0.66, -22);
  houseWorld.add(persianCarpet);
  const carpetBorder = new THREE.Mesh(new THREE.BoxGeometry(16.6, 0.09, 10.6), goldMat);
  carpetBorder.position.set(0, 0.64, -22);
  houseWorld.add(carpetBorder);

  // Grand Glowing Orosi Stained-Glass Wall (پنجره ارسی شیشه‌رنگی)
  const orosiFrame = new THREE.Mesh(new THREE.BoxGeometry(18, 9.6, 0.8), walnutWoodMat);
  orosiFrame.position.set(0, 5.2, -26.5);
  houseWorld.add(orosiFrame);

  const glassMats = [turquoiseMat, crimsonGlassMat, goldGlassMat, lapisMat];
  for (let c = 0; c < 6; c++) {
    for (let r = 0; r < 3; r++) {
      const pane = new THREE.Mesh(
        new THREE.BoxGeometry(2.3, 2.3, 0.92),
        glassMats[(c + r) % glassMats.length]
      );
      pane.position.set(-6.75 + c * 2.7, 2.4 + r * 2.7, -26.5);
      houseWorld.add(pane);
    }
  }
  const orosiLight = new THREE.PointLight(0xf4c430, 3.6, 22, 1.6);
  orosiLight.position.set(0, 5.5, -22);
  houseWorld.add(orosiLight);

  // Wooden Talar Columns
  [-10, -5, 5, 10].forEach((x) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 9.2, 12), walnutWoodMat);
    col.position.set(x, 4.9, -16);
    houseWorld.add(col);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.55, 1.2), goldMat);
    cap.position.set(x, 9.5, -16);
    houseWorld.add(cap);
  });

  // 4. DALAAN & POINTED ARCH ARCADE (دالان و طاق‌نماها — Z = -44)
  for (let i = 0; i < 4; i++) {
    const z = -37 - i * 4.4;
    const bay = createPersianArchBay(12.5, 8.2, 1.4, warmBrickMat);
    bay.position.set(0, 0, z);
    houseWorld.add(bay);
  }
  addLanternOrBrazier(houseWorld, -4.8, 0, -40, 0.8);
  addLanternOrBrazier(houseWorld, 4.8, 0, -40, 0.8);

  // 5. SHAHNESHIN & TAQCHEH DOME (شاه‌نشین و طاقچه‌ها — Z = -62)
  const shahBase = new THREE.Mesh(new THREE.BoxGeometry(24, 1.1, 16), plasterMat);
  shahBase.position.set(0, 0.55, -62);
  houseWorld.add(shahBase);

  const shahCarpet = new THREE.Mesh(new THREE.BoxGeometry(14, 0.14, 9), lapisMat);
  shahCarpet.position.set(0, 1.16, -62);
  houseWorld.add(shahCarpet);

  // Turquoise Dome Canopy (گنبد فیروزه‌ای شاه‌نشین)
  const shahDome = new THREE.Mesh(
    new THREE.SphereGeometry(8.5, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.45),
    turquoiseMat
  );
  shahDome.position.set(0, 7.6, -62);
  houseWorld.add(shahDome);

  // Floating Shamsa Chandelier (شمسه طلایی میانی)
  const hShamsa = new THREE.Mesh(new THREE.OctahedronGeometry(1.75, 0), goldMat);
  hShamsa.position.set(0, 5.4, -62);
  houseWorld.add(hShamsa);
  const hShamsaRing = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.08, 10, 36), goldMat);
  hShamsaRing.position.set(0, 5.4, -62);
  houseWorld.add(hShamsaRing);

  // 6. YAZD ROOFTOP & BADGIRS (پشت‌بام و بادگیرهای یزد — Z = -80)
  function createBadgir(x, z, height = 14) {
    const g = new THREE.Group();
    const tower = new THREE.Mesh(new THREE.BoxGeometry(5.2, height, 4.2), adobeMat);
    tower.position.y = height / 2;
    g.add(tower);
    // Vertical wind vents (دریچه‌های بادگیر)
    for (let i = -1.6; i <= 1.6; i += 0.8) {
      const vent = new THREE.Mesh(new THREE.BoxGeometry(0.32, 4.8, 4.4), darkStoneMat);
      vent.position.set(i, height - 3.2, 0);
      g.add(vent);
    }
    const roofCap = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.45, 4.8), warmBrickMat);
    roofCap.position.y = height + 0.22;
    g.add(roofCap);
    g.position.set(x, 0, z);
    houseWorld.add(g);
  }

  const roofDeck = new THREE.Mesh(new THREE.BoxGeometry(30, 1.4, 18), adobeMat);
  roofDeck.position.set(0, 0.7, -80);
  houseWorld.add(roofDeck);

  createBadgir(-10.5, -85, 15.5);
  createBadgir(10.5, -85, 14.0);
  createBadgir(0, -92, 17.5);
  addLanternOrBrazier(houseWorld, -5.8, 1.4, -77, 0.85);
  addLanternOrBrazier(houseWorld, 5.8, 1.4, -77, 0.85);

  // ============================================================
  // SHARED ATMOSPHERIC GOLDEN DUST MOTES
  // ============================================================
  const particleCount = 520;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 70;
    pPos[i * 3 + 1] = Math.random() * 26 + 0.5;
    pPos[i * 3 + 2] = Math.random() * 140 - 95;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({ color: 0xf4c430, size: 0.19, transparent: true, opacity: 0.65 });
  const dustMotes = new THREE.Points(pGeo, pMat);
  scene.add(dustMotes);

  // ============================================================
  // WAYPOINTS & 3D HOTSPOTS FOR BOTH WORLDS
  // ============================================================
  const worldWaypoints = {
    persepolis: [
      { pos: new THREE.Vector3(7.5, 6.8, 41), look: new THREE.Vector3(-2, 6.2, 24) },
      { pos: new THREE.Vector3(-10, 7.6, 20), look: new THREE.Vector3(2, 5.2, 3) },
      { pos: new THREE.Vector3(10.5, 6.6, -7), look: new THREE.Vector3(-2, 5.2, -23) },
      { pos: new THREE.Vector3(-8.5, 5.8, -31), look: new THREE.Vector3(1, 4.4, -47) },
      { pos: new THREE.Vector3(9.5, 6.8, -48), look: new THREE.Vector3(-1, 4.8, -62) },
      { pos: new THREE.Vector3(0, 9.2, -64), look: new THREE.Vector3(0, 3.6, -82) }
    ],
    house: [
      { pos: new THREE.Vector3(6.8, 6.2, 40), look: new THREE.Vector3(-1.5, 5.8, 25) },
      { pos: new THREE.Vector3(-9.5, 7.2, 18), look: new THREE.Vector3(1.2, 2.8, 4) },
      { pos: new THREE.Vector3(9.5, 5.8, -8), look: new THREE.Vector3(-1.5, 4.8, -24) },
      { pos: new THREE.Vector3(-7.8, 5.4, -31), look: new THREE.Vector3(0.8, 4.2, -46) },
      { pos: new THREE.Vector3(9.0, 6.4, -49), look: new THREE.Vector3(-1, 5.2, -62) },
      { pos: new THREE.Vector3(0, 9.8, -63), look: new THREE.Vector3(0, 7.2, -86) }
    ]
  };

  const worldHotspots = {
    persepolis: [
      { id: 'gate', pos: new THREE.Vector3(0, 12.2, 26), titleFa: 'دروازه ملل', titleEn: 'Gate of All Nations', kickerFa: 'بنای اول · معرفی', kickerEn: 'MONUMENT I · INTRO', img: 'assets/materials/landmarks/azadi-tower.jpg', descFa: 'دروازه ورودی سرای دیجیتال سید علی الحسینی؛ توسعه‌دهنده بک‌اند پایتون (Django، FastAPI، PostgreSQL و Docker).', descEn: 'Gateway to Seyed Ali Alhosseini’s backend engineering portfolio (Python, Django, FastAPI, PostgreSQL & Docker).' },
      { id: 'apadana', pos: new THREE.Vector3(0, 8.8, 5), titleFa: 'کاخ آپادانا', titleEn: 'Apadana Palace', kickerFa: 'بنای دوم · درباره من', kickerEn: 'MONUMENT II · ABOUT', img: 'assets/materials/landmarks/persepolis.jpg', descFa: 'بنیان مهندسی نرم‌افزار، تحصیلات در دانشگاه تهران و رویکرد طراحی سیستم‌های مقیاس‌پذیر و تمیز.', descEn: 'Engineering foundations, Computer Engineering at University of Tehran, and scalable backend architecture.' },
      { id: 'columns', pos: new THREE.Vector3(0, 9.5, -22), titleFa: 'تالار صدستون', titleEn: 'Hall of 100 Columns', kickerFa: 'بنای سوم · مهارت‌ها', kickerEn: 'MONUMENT III · TECH STACK', img: 'assets/materials/tabatabaei-stained-glass.jpg', descFa: 'ستون‌های فنی شامل Python، Django REST، FastAPI، PostgreSQL، Redis، Docker، Linux و CI/CD.', descEn: 'Technical pillars: Python, Django REST, FastAPI, PostgreSQL, Redis, Docker, Linux and CI/CD.' },
      { id: 'tachara', pos: new THREE.Vector3(0, 7.6, -44), titleFa: 'کاخ تچر', titleEn: 'Tachara Palace', kickerFa: 'بنای چهارم · سوابق کاری', kickerEn: 'MONUMENT IV · EXPERIENCE', img: 'assets/materials/landmarks/si-o-se-pol.jpg', descFa: 'مرور مسیر حرفه‌ای در طراحی ربات‌های تلگرام، APIهای وب و پلتفرم‌های آموزشی.', descEn: 'Chronicle of work building Telegram bots, web REST APIs and educational platforms.' },
      { id: 'treasury', pos: new THREE.Vector3(0, 7.5, -62), titleFa: 'خزانه شاهی', titleEn: 'Royal Treasury', kickerFa: 'بنای پنجم · پروژه‌ها و گالری', kickerEn: 'MONUMENT V · PROJECTS', img: 'assets/materials/iranian-tile.jpg', descFa: 'پروژه‌های برگزیده به همراه گنجینه تصاویر واقعی ایران.', descEn: 'Featured backend projects alongside a curated exhibition of real Iranian craft and landmarks.' },
      { id: 'terrace', pos: new THREE.Vector3(0, 5.2, -80), titleFa: 'صفه کوه رحمت', titleEn: 'Rahmat Terrace', kickerFa: 'بنای ششم · تماس', kickerEn: 'MONUMENT VI · CONTACT', img: 'assets/materials/tabatabaei-house.jpg', descFa: 'راه‌های ارتباطی مستقیم (ایمیل، تلگرام، گیت‌هاب) و فرم ارسال پیام.', descEn: 'Direct channels (Email, Telegram, GitHub) and message form for backend collaborations.' }
    ],
    house: [
      { id: 'gate', pos: new THREE.Vector3(0, 10.5, 26), titleFa: 'سردر و هشتی', titleEn: 'Hashti Portal', kickerFa: 'فضای اول · ورودی خانه', kickerEn: 'SPACE I · HASHTI', img: 'assets/materials/tabatabaei-house.jpg', descFa: 'سردر کاشی‌کاری و درِ چوبی هشتی؛ ورودی سرای دیجیتال سید علی الحسینی، توسعه‌دهنده بک‌اند پایتون.', descEn: 'Glazed tile portal and carved walnut doors leading into Seyed Ali’s digital Persian house.' },
      { id: 'apadana', pos: new THREE.Vector3(0, 4.5, 4), titleFa: 'حیاط و حوض فیروزه‌ای', titleEn: 'Courtyard & Howz', kickerFa: 'فضای دوم · درباره من', kickerEn: 'SPACE II · COURTYARD', img: 'assets/materials/tabatabaei-house.jpg', descFa: 'قلب آرام خانه ایرانی با حوض فیروزه‌ای و سروها؛ معرفی، تحصیلات در دانشگاه تهران و فلسفه مهندسی تمیز.', descEn: 'The serene central courtyard with turquoise Howz pool — background, UT education, and engineering philosophy.' },
      { id: 'columns', pos: new THREE.Vector3(0, 7.2, -25), titleFa: 'تالار اُرُسی', titleEn: 'Orosi Stained-Glass Hall', kickerFa: 'فضای سوم · مهارت‌ها', kickerEn: 'SPACE III · OROSI HALL', img: 'assets/materials/tabatabaei-stained-glass.jpg', descFa: 'شیشه‌های رنگی اُرُسی و قالی ابریشم قم؛ نمایش ستون‌های فنی شامل Python، Django، FastAPI، PostgreSQL و Docker.', descEn: 'Colored Orosi glass and silk carpet showcasing the full Python, Django, FastAPI, PostgreSQL & Docker stack.' },
      { id: 'tachara', pos: new THREE.Vector3(0, 7.2, -44), titleFa: 'دالان طاق‌نما', titleEn: 'Pointed-Arch Arcade', kickerFa: 'فضای چهارم · سوابق کاری', kickerEn: 'SPACE IV · ARCADE', img: 'assets/materials/iranian-tile.jpg', descFa: 'دالان آجری با طاق‌های پیاپی؛ روایت تجربه‌ها در توسعه ربات‌های تلگرام، APIها و سامانه‌های وب.', descEn: 'Rhythmic brick arcade tracing backend development milestones and delivered systems.' },
      { id: 'treasury', pos: new THREE.Vector3(0, 7.6, -62), titleFa: 'شاه‌نشین و طاقچه‌ها', titleEn: 'Shahneshin Alcoves', kickerFa: 'فضای پنجم · پروژه‌ها', kickerEn: 'SPACE V · SHAHNESHIN', img: 'assets/materials/qom-rug.jpg', descFa: 'تالار شاه‌نشین زیر گنبد فیروزه‌ای؛ میزبان پروژه‌های برگزیده و گنجینه تصاویر واقعی هنر ایران.', descEn: 'The Shahneshin sitting room beneath a turquoise dome, displaying featured projects and real Iranian heritage.' },
      { id: 'terrace', pos: new THREE.Vector3(0, 12.2, -88), titleFa: 'پشت‌بام و بادگیرها', titleEn: 'Yazd Badgir Rooftop', kickerFa: 'فضای ششم · تماس', kickerEn: 'SPACE VI · ROOFTOP', img: 'assets/materials/persian-miniature.jpg', descFa: 'پشت‌بام کویری و بادگیرهای یزد زیر آسمان پرستاره؛ راه‌های ارتباطی مستقیم برای همکاری.', descEn: 'Starlit desert rooftop with Yazd windcatchers — reach out for backend collaborations.' }
    ]
  };

  let activeWorld = 'persepolis';
  let activeLang = 'fa';
  let hotspotEls = [];

  function rebuildHotspots() {
    if (!hotspotsLayer) return;
    hotspotsLayer.innerHTML = '';
    const list = worldHotspots[activeWorld] || worldHotspots.persepolis;
    hotspotEls = list.map((h) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hotspot-pin';
      btn.innerHTML = `<span class="hotspot-dot"></span><span class="hotspot-text">${activeLang === 'fa' ? h.titleFa : h.titleEn}</span>`;
      btn.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('persepolis:hotspot', { detail: h }));
      });
      hotspotsLayer.appendChild(btn);
      return { data: h, el: btn };
    });
  }

  rebuildHotspots();

  // Camera & Orbit State
  let scrollProgress = 0;
  let exploreMode = false;
  let isDragging = false;
  let lastPointerX = 0;
  let lastPointerY = 0;
  let orbitYaw = 0.25;
  let orbitPitch = 0.22;
  let orbitRadius = 22;
  const orbitTarget = new THREE.Vector3(0, 5.5, 4);
  const targetCamPos = new THREE.Vector3().copy(worldWaypoints.persepolis[0].pos);
  const targetLookAt = new THREE.Vector3().copy(worldWaypoints.persepolis[0].look);
  const currentLookAt = new THREE.Vector3().copy(worldWaypoints.persepolis[0].look);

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

  const themeConfigs = {
    lapis: { bg: 0x090d16, fog: 0x0b101a, sun: 0xf6c978, fill: 0x00a693, sunInt: 1.55, ambInt: 0.58 },
    parchment: { bg: 0xe9dec8, fog: 0xe6dac2, sun: 0xfff0d4, fill: 0x0067a5, sunInt: 1.85, ambInt: 0.94 },
    ruby: { bg: 0x16090c, fog: 0x1a0b0f, sun: 0xf29f6d, fill: 0xcc3333, sunInt: 1.5, ambInt: 0.52 },
    emerald: { bg: 0x071410, fog: 0x081814, sun: 0xe8c47a, fill: 0x00a693, sunInt: 1.45, ambInt: 0.56 }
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

  function setWorld(worldId, activeIndex = 0) {
    activeWorld = worldId === 'house' ? 'house' : 'persepolis';
    persepolisWorld.visible = activeWorld === 'persepolis';
    houseWorld.visible = activeWorld === 'house';
    rebuildHotspots();
    if (exploreMode) {
      flyToChapter(activeIndex);
    }
  }

  function setProgress(p) {
    scrollProgress = Math.max(0, Math.min(1, p));
  }

  function setExploreMode(enabled, activeIndex = 0) {
    exploreMode = Boolean(enabled);
    if (exploreMode) {
      const wps = worldWaypoints[activeWorld];
      const wp = wps[Math.max(0, Math.min(wps.length - 1, activeIndex))];
      orbitTarget.copy(wp.look);
      orbitRadius = 22;
      orbitYaw = 0.35;
      orbitPitch = 0.25;
    }
  }

  function flyToChapter(index) {
    const wps = worldWaypoints[activeWorld];
    const wp = wps[Math.max(0, Math.min(wps.length - 1, index))];
    orbitTarget.copy(wp.look);
  }

  function updateHotspotLanguage(lang) {
    activeLang = lang;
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
    const wps = worldWaypoints[activeWorld];

    if (!exploreMode) {
      const scaled = scrollProgress * (wps.length - 1);
      const i0 = Math.min(wps.length - 2, Math.floor(scaled));
      const frac = scaled - i0;
      const smoothFrac = frac * frac * (3 - 2 * frac);

      targetCamPos.lerpVectors(wps[i0].pos, wps[i0 + 1].pos, smoothFrac);
      targetLookAt.lerpVectors(wps[i0].look, wps[i0 + 1].look, smoothFrac);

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

    if (!prefersReducedMotion) {
      pMonolith.rotation.y = t * 0.45;
      pMonolith.position.y = 5.2 + Math.sin(t * 1.6) * 0.25;
      pMonolithRing.rotation.x = Math.PI / 2 + Math.sin(t * 0.8) * 0.25;
      pMonolithRing.rotation.y = t * 0.35;

      hShamsa.rotation.y = t * 0.4;
      hShamsa.position.y = 5.4 + Math.sin(t * 1.5) * 0.22;
      hShamsaRing.rotation.x = Math.PI / 2 + Math.cos(t * 0.8) * 0.25;
      hShamsaRing.rotation.y = -t * 0.35;

      fountainRing.scale.setScalar(0.85 + Math.sin(t * 2.4) * 0.22);
      dustMotes.rotation.y = t * 0.015;

      animatedLights.forEach((f, idx) => {
        f.light.intensity = f.base + Math.sin(t * 7.5 + f.phase) * 0.45;
        if (animatedFlames[idx]) {
          animatedFlames[idx].scale.y = 0.92 + Math.sin(t * 9 + f.phase) * 0.14;
        }
      });
    }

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
    setWorld,
    setExploreMode,
    flyToChapter,
    updateHotspotLanguage,
    isReady: true
  };
})();
