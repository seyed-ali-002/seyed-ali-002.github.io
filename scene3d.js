/* ============================================================
   Photorealistic Dual-World 3D Architectural Engine (Three.js)
   World 1: Persepolis (تخت جمشید)
   World 2: Traditional Persian House (خانه ایرانی)
   Uses real textures from ./assets/materials/ + procedural normal/bump maps,
   atmospheric sky shader dome, soft directional shadows & animated water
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

  // ------------------------------------------------------------
  // RENDERER WITH SOFT SHADOWS & FILMIC TONE MAPPING
  // ------------------------------------------------------------
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  // ------------------------------------------------------------
  // SCENE, CAMERA & ATMOSPHERIC SKY SHADER DOME
  // ------------------------------------------------------------
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x111724, 0.0115);

  const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.2, 320);
  camera.position.set(7.5, 6.8, 41);

  const skyUniforms = {
    topColor: { value: new THREE.Color(0x0b172a) },
    horizonColor: { value: new THREE.Color(0x3a2a24) },
    bottomColor: { value: new THREE.Color(0x090d14) },
    sunColor: { value: new THREE.Color(0xffcf7a) },
    sunDir: { value: new THREE.Vector3(0.35, 0.34, -0.87).normalize() }
  };

  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(210, 32, 20),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: skyUniforms,
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 horizonColor;
        uniform vec3 bottomColor;
        uniform vec3 sunColor;
        uniform vec3 sunDir;
        varying vec3 vWorldPos;
        void main() {
          vec3 dir = normalize(vWorldPos);
          float h = clamp(dir.y, -0.2, 1.0);
          vec3 col = mix(horizonColor, topColor, pow(max(h, 0.0), 0.62));
          if (h < 0.0) {
            col = mix(horizonColor, bottomColor, clamp(-h * 5.0, 0.0, 1.0));
          }
          float sunAmt = max(dot(dir, sunDir), 0.0);
          col += sunColor * pow(sunAmt, 14.0) * 0.42;
          col += sunColor * smoothstep(0.9965, 0.9994, sunAmt) * 1.4;
          gl_FragColor = vec4(col, 1.0);
        }
      `
    })
  );
  scene.add(skyDome);

  // Lighting Rig (Hemisphere + Shadow-Casting Sun + Cool Bounce)
  const hemiLight = new THREE.HemisphereLight(0xffe4bd, 0x263547, 0.72);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xffd28a, 1.85);
  sunLight.position.set(34, 42, 24);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 2048;
  sunLight.shadow.mapSize.height = 2048;
  sunLight.shadow.camera.near = 5;
  sunLight.shadow.camera.far = 180;
  sunLight.shadow.camera.left = -46;
  sunLight.shadow.camera.right = 46;
  sunLight.shadow.camera.top = 56;
  sunLight.shadow.camera.bottom = -105;
  sunLight.shadow.bias = -0.0005;
  scene.add(sunLight);

  const fillLight = new THREE.DirectionalLight(0x1ca39e, 0.55);
  fillLight.position.set(-28, 16, -24);
  scene.add(fillLight);

  // ------------------------------------------------------------
  // PROCEDURAL ARCHITECTURAL TEXTURE GENERATORS (STONE, KAHGEL, BRICK, WOOD)
  // ------------------------------------------------------------
  function makeProceduralTextures(type, repeatX = 1, repeatY = 1) {
    const size = 512;
    const colorCanvas = document.createElement('canvas');
    const bumpCanvas = document.createElement('canvas');
    colorCanvas.width = bumpCanvas.width = size;
    colorCanvas.height = bumpCanvas.height = size;
    const ctx = colorCanvas.getContext('2d');
    const bctx = bumpCanvas.getContext('2d');

    if (type === 'limestone') {
      ctx.fillStyle = '#c4a984';
      ctx.fillRect(0, 0, size, size);
      bctx.fillStyle = '#808080';
      bctx.fillRect(0, 0, size, size);

      // Ashlar stone blocks
      const rows = 8;
      const rowH = size / rows;
      for (let r = 0; r < rows; r++) {
        const y = r * rowH;
        const cols = 4;
        const colW = size / cols;
        const offset = (r % 2) * (colW * 0.5);
        for (let c = -1; c <= cols; c++) {
          const x = c * colW + offset;
          const shade = 182 + Math.floor(Math.random() * 26);
          ctx.fillStyle = `rgb(${shade}, ${Math.floor(shade * 0.85)}, ${Math.floor(shade * 0.65)})`;
          ctx.fillRect(x + 2, y + 2, colW - 4, rowH - 4);
          bctx.fillStyle = `rgb(${120 + Math.floor(Math.random() * 35)}, ${120}, ${120})`;
          bctx.fillRect(x + 2, y + 2, colW - 4, rowH - 4);
        }
        ctx.fillStyle = 'rgba(65, 50, 35, 0.55)';
        ctx.fillRect(0, y, size, 3);
        bctx.fillStyle = '#252525';
        bctx.fillRect(0, y, size, 3);
      }
      // Fine mineral grain
      for (let i = 0; i < 6500; i++) {
        const gx = Math.random() * size;
        const gy = Math.random() * size;
        ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,245,225,0.08)' : 'rgba(55,40,25,0.09)';
        ctx.fillRect(gx, gy, 2, 2);
        bctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)';
        bctx.fillRect(gx, gy, 2, 2);
      }
    } else if (type === 'kahgel') {
      // Warm straw-and-clay plaster (کاهگل ایرانی)
      ctx.fillStyle = '#d3a87c';
      ctx.fillRect(0, 0, size, size);
      bctx.fillStyle = '#808080';
      bctx.fillRect(0, 0, size, size);

      for (let i = 0; i < 5000; i++) {
        const gx = Math.random() * size;
        const gy = Math.random() * size;
        ctx.fillStyle = Math.random() > 0.5 ? 'rgba(242,212,170,0.12)' : 'rgba(130,86,48,0.12)';
        ctx.fillRect(gx, gy, 3, 3);
      }
      // Golden straw flecks
      for (let i = 0; i < 950; i++) {
        const sx = Math.random() * size;
        const sy = Math.random() * size;
        const ang = Math.random() * Math.PI;
        const len = 5 + Math.random() * 9;
        ctx.strokeStyle = 'rgba(244, 214, 146, 0.45)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + Math.cos(ang) * len, sy + Math.sin(ang) * len);
        ctx.stroke();

        bctx.strokeStyle = 'rgba(235, 235, 235, 0.55)';
        bctx.lineWidth = 1.3;
        bctx.beginPath();
        bctx.moveTo(sx, sy);
        bctx.lineTo(sx + Math.cos(ang) * len, sy + Math.sin(ang) * len);
        bctx.stroke();
      }
    } else if (type === 'brick') {
      // Traditional Persian courtyard brick paving (آجر ختایی)
      ctx.fillStyle = '#8f5938';
      ctx.fillRect(0, 0, size, size);
      bctx.fillStyle = '#303030';
      bctx.fillRect(0, 0, size, size);

      const rows = 12;
      const cols = 6;
      const rh = size / rows;
      const cw = size / cols;
      for (let r = 0; r < rows; r++) {
        const off = (r % 2) * (cw * 0.5);
        for (let c = -1; c <= cols; c++) {
          const bx = c * cw + off;
          const by = r * rh;
          const rCol = 165 + Math.floor(Math.random() * 28);
          const gCol = 104 + Math.floor(Math.random() * 20);
          const bCol = 68 + Math.floor(Math.random() * 16);
          ctx.fillStyle = `rgb(${rCol},${gCol},${bCol})`;
          ctx.fillRect(bx + 3, by + 3, cw - 6, rh - 6);
          bctx.fillStyle = '#b8b8b8';
          bctx.fillRect(bx + 3, by + 3, cw - 6, rh - 6);
        }
      }
    } else if (type === 'wood') {
      ctx.fillStyle = '#4e2b18';
      ctx.fillRect(0, 0, size, size);
      bctx.fillStyle = '#808080';
      bctx.fillRect(0, 0, size, size);
      for (let x = 0; x < size; x += 3) {
        const v = Math.sin(x * 0.08) * 12 + (Math.random() * 14 - 7);
        ctx.fillStyle = `rgb(${78 + v}, ${43 + v * 0.5}, ${24 + v * 0.3})`;
        ctx.fillRect(x, 0, 3, size);
        bctx.fillStyle = `rgb(${128 + v * 2}, ${128 + v * 2}, ${128 + v * 2})`;
        bctx.fillRect(x, 0, 3, size);
      }
    }

    const map = new THREE.CanvasTexture(colorCanvas);
    const bumpMap = new THREE.CanvasTexture(bumpCanvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
    map.repeat.set(repeatX, repeatY);
    bumpMap.repeat.set(repeatX, repeatY);
    map.anisotropy = maxAnisotropy;
    bumpMap.anisotropy = maxAnisotropy;
    return { map, bumpMap };
  }

  const limestoneTex = makeProceduralTextures('limestone', 3, 3);
  const terraceStoneTex = makeProceduralTextures('limestone', 10, 14);
  const kahgelTex = makeProceduralTextures('kahgel', 3, 3);
  const brickTex = makeProceduralTextures('brick', 12, 16);
  const woodTex = makeProceduralTextures('wood', 2, 2);

  // ------------------------------------------------------------
  // REAL PHOTOGRAPHIC TEXTURES FROM ./assets/materials/
  // ------------------------------------------------------------
  const texLoader = new THREE.TextureLoader();
  function loadRealTexture(path, repeatX = 1, repeatY = 1) {
    const tex = texLoader.load(path);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAnisotropy;
    if (repeatX > 1 || repeatY > 1) {
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
    }
    return tex;
  }

  const tilePhotoTex = loadRealTexture('./assets/materials/iranian-tile.jpg', 3, 1);
  const tileSingleTex = loadRealTexture('./assets/materials/iranian-tile.jpg', 1, 1);
  const rugPhotoTex = loadRealTexture('./assets/materials/qom-rug.jpg', 1, 1);
  const orosiPhotoTex = loadRealTexture('./assets/materials/tabatabaei-stained-glass.jpg', 2, 1);
  const miniaturePhotoTex = loadRealTexture('./assets/materials/persian-miniature.jpg', 1, 1);
  const persepolisPhotoTex = loadRealTexture('./assets/materials/landmarks/persepolis.jpg', 1, 1);
  const housePhotoTex = loadRealTexture('./assets/materials/tabatabaei-house.jpg', 1, 1);

  // ------------------------------------------------------------
  // PHYSICALLY BASED MATERIALS
  // ------------------------------------------------------------
  const stoneMat = new THREE.MeshStandardMaterial({
    map: limestoneTex.map,
    bumpMap: limestoneTex.bumpMap,
    bumpScale: 0.08,
    roughness: 0.82,
    metalness: 0.05
  });

  const terraceFloorMat = new THREE.MeshStandardMaterial({
    map: terraceStoneTex.map,
    bumpMap: terraceStoneTex.bumpMap,
    bumpScale: 0.1,
    color: 0x9c876c,
    roughness: 0.88,
    metalness: 0.05
  });

  const darkStoneMat = new THREE.MeshStandardMaterial({
    map: limestoneTex.map,
    bumpMap: limestoneTex.bumpMap,
    bumpScale: 0.07,
    color: 0x76644f,
    roughness: 0.86,
    metalness: 0.07
  });

  const adobeMat = new THREE.MeshStandardMaterial({
    map: kahgelTex.map,
    bumpMap: kahgelTex.bumpMap,
    bumpScale: 0.09,
    roughness: 0.9,
    metalness: 0.02
  });

  const warmBrickMat = new THREE.MeshStandardMaterial({
    map: brickTex.map,
    bumpMap: brickTex.bumpMap,
    bumpScale: 0.11,
    roughness: 0.85,
    metalness: 0.04
  });

  const walnutWoodMat = new THREE.MeshStandardMaterial({
    map: woodTex.map,
    bumpMap: woodTex.bumpMap,
    bumpScale: 0.06,
    roughness: 0.62,
    metalness: 0.1
  });

  const plasterMat = new THREE.MeshStandardMaterial({
    color: 0xebe0cc,
    roughness: 0.78,
    metalness: 0.02
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xecc162,
    roughness: 0.28,
    metalness: 0.84,
    emissive: 0x3b2608,
    emissiveIntensity: 0.22
  });

  const lapisTileMat = new THREE.MeshStandardMaterial({
    map: tilePhotoTex,
    color: 0xdbeafe,
    roughness: 0.34,
    metalness: 0.18
  });

  const singleTileArtMat = new THREE.MeshStandardMaterial({
    map: tileSingleTex,
    roughness: 0.36,
    metalness: 0.12
  });

  const qomCarpetMat = new THREE.MeshStandardMaterial({
    map: rugPhotoTex,
    bumpMap: rugPhotoTex,
    bumpScale: 0.04,
    roughness: 0.86,
    metalness: 0.03
  });

  const orosiGlowingMat = new THREE.MeshStandardMaterial({
    map: orosiPhotoTex,
    emissiveMap: orosiPhotoTex,
    emissive: new THREE.Color(0xffdfa8),
    emissiveIntensity: 0.78,
    roughness: 0.22,
    metalness: 0.08
  });

  const turquoiseMat = new THREE.MeshStandardMaterial({
    color: 0x00a693,
    roughness: 0.16,
    metalness: 0.32,
    emissive: 0x004a42,
    emissiveIntensity: 0.42
  });

  const waterSurfaceMat = new THREE.MeshStandardMaterial({
    color: 0x0fb5a4,
    roughness: 0.08,
    metalness: 0.55,
    emissive: 0x005249,
    emissiveIntensity: 0.38,
    transparent: true,
    opacity: 0.86
  });

  const cypressMat = new THREE.MeshStandardMaterial({
    color: 0x1a4d3a,
    roughness: 0.82,
    metalness: 0.03
  });

  const animatedFlames = [];
  const animatedLights = [];

  function enableShadows(obj, cast = true, receive = true) {
    obj.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = cast;
        child.receiveShadow = receive;
      }
    });
  }

  function addLanternOrBrazier(parent, x, y, z, scale = 1, color = 0xffa43b) {
    const g = new THREE.Group();
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.24 * scale, 0.44 * scale, 1.35 * scale, 10), darkStoneMat);
    stand.position.y = 0.675 * scale;
    g.add(stand);

    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.6 * scale, 0.28 * scale, 0.4 * scale, 12), goldMat);
    bowl.position.y = 1.48 * scale;
    g.add(bowl);

    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.32 * scale, 0.9 * scale, 8),
      new THREE.MeshBasicMaterial({ color: 0xffcb70 })
    );
    flame.position.y = 1.98 * scale;
    g.add(flame);
    animatedFlames.push(flame);

    const light = new THREE.PointLight(color, 3.2, 20, 1.7);
    light.position.set(0, 2.3 * scale, 0);
    g.add(light);
    animatedLights.push({ light, base: 3.2, phase: Math.random() * Math.PI * 2 });

    g.position.set(x, y, z);
    parent.add(g);
  }

  // ============================================================
  // WORLD 1: PERSEPOLIS (تخت جمشید — واقع‌گرایانه با بافت سنگ و کاشی)
  // ============================================================
  const persepolisWorld = new THREE.Group();
  scene.add(persepolisWorld);

  function createPersepolisColumn(height = 11.8, radius = 0.56) {
    const group = new THREE.Group();

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(radius * 3.3, 0.45, radius * 3.3), darkStoneMat);
    plinth.position.y = 0.225;
    group.add(plinth);

    const base = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.12, radius * 1.56, 1.15, 24), darkStoneMat);
    base.position.y = 0.78;
    group.add(base);

    const torus = new THREE.Mesh(new THREE.TorusGeometry(radius * 1.12, 0.12, 10, 24), stoneMat);
    torus.rotation.x = Math.PI / 2;
    torus.position.y = 1.38;
    group.add(torus);

    // 24-fluted Achaemenid shaft
    const shaftH = height - 2.9;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.86, radius, shaftH, 24), stoneMat);
    shaft.position.y = 1.4 + shaftH / 2;
    group.add(shaft);

    const collar = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.92, 0.1, 10, 24), goldMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.4 + shaftH;
    group.add(collar);

    // Palm & Scroll Volute Capital
    const lotus = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.42, radius * 0.85, 0.9, 16), stoneMat);
    lotus.position.y = 1.4 + shaftH + 0.48;
    group.add(lotus);

    // Double-Bull Protome Capital
    const bullTorso = new THREE.Mesh(new THREE.BoxGeometry(radius * 3.9, 0.72, radius * 1.45), stoneMat);
    bullTorso.position.y = 1.4 + shaftH + 1.22;
    group.add(bullTorso);

    const bullSaddle = new THREE.Mesh(new THREE.BoxGeometry(radius * 1.6, 0.82, radius * 1.55), goldMat);
    bullSaddle.position.y = 1.4 + shaftH + 1.26;
    group.add(bullSaddle);

    enableShadows(group, true, true);
    return group;
  }

  // Monumental Stone Terrace Floor
  const terraceFloor = new THREE.Mesh(new THREE.BoxGeometry(96, 2, 156), terraceFloorMat);
  terraceFloor.position.set(0, -1, -24);
  terraceFloor.receiveShadow = true;
  persepolisWorld.add(terraceFloor);

  // Central Ceremonial Stone Walkway with Gold Edge Trim
  const pRunner = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.14, 132), stoneMat);
  pRunner.position.set(0, 0.07, -22);
  pRunner.receiveShadow = true;
  persepolisWorld.add(pRunner);

  [-3.85, 3.85].forEach((rx) => {
    const edge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 132), goldMat);
    edge.position.set(rx, 0.09, -22);
    persepolisWorld.add(edge);
  });

  // 1. GATE OF ALL NATIONS (دروازه ملل — Z = +26)
  const gateGroup = new THREE.Group();
  gateGroup.position.set(0, 0, 26);

  const leftPylon = new THREE.Mesh(new THREE.BoxGeometry(4.4, 14, 5.2), stoneMat);
  leftPylon.position.set(-5.9, 7, 0);
  gateGroup.add(leftPylon);

  const rightPylon = new THREE.Mesh(new THREE.BoxGeometry(4.4, 14, 5.2), stoneMat);
  rightPylon.position.set(5.9, 7, 0);
  gateGroup.add(rightPylon);

  // Winged Lamassu Guardian Pedestals flanking the entrance
  [-5.9, 5.9].forEach((gx) => {
    const guardianBase = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.6, 4.4), darkStoneMat);
    guardianBase.position.set(gx, 1.8, 3.8);
    gateGroup.add(guardianBase);

    const guardianBody = new THREE.Mesh(new THREE.BoxGeometry(2.4, 3.2, 3.8), stoneMat);
    guardianBody.position.set(gx, 5.0, 3.6);
    gateGroup.add(guardianBody);

    const wingRelief = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.8, 2.4), goldMat);
    wingRelief.position.set(gx, 5.2, 3.3);
    gateGroup.add(wingRelief);
  });

  const lintel = new THREE.Mesh(new THREE.BoxGeometry(17.6, 2.3, 5.6), stoneMat);
  lintel.position.set(0, 14.8, 0);
  gateGroup.add(lintel);

  // Real Iranian Tile Frieze Band
  const frieze = new THREE.Mesh(new THREE.BoxGeometry(18.0, 0.85, 5.8), lapisTileMat);
  frieze.position.set(0, 13.7, 0);
  gateGroup.add(frieze);

  // Stepped Achaemenid Crenelations (کنگره‌های پلکانی تخت جمشید)
  for (let cx = -8; cx <= 8; cx += 2) {
    const merlonLow = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.55, 0.6), stoneMat);
    merlonLow.position.set(cx, 16.2, 2.5);
    gateGroup.add(merlonLow);
    const merlonHigh = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.45, 0.6), goldMat);
    merlonHigh.position.set(cx, 16.7, 2.5);
    gateGroup.add(merlonHigh);
  }

  // Ceremonial Steps
  for (let i = 0; i < 5; i++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(17 + i * 1.3, 0.34, 1.35), darkStoneMat);
    step.position.set(0, 0.17 + (4 - i) * 0.11, 5.4 + i * 1.3);
    gateGroup.add(step);
  }
  enableShadows(gateGroup, true, true);
  persepolisWorld.add(gateGroup);
  addLanternOrBrazier(persepolisWorld, -9.2, 0, 30.5);
  addLanternOrBrazier(persepolisWorld, 9.2, 0, 30.5);

  // 2. APADANA PALACE & TURQUOISE REFLECTING POOL (کاخ آپادانا — Z = +4)
  const apadanaPlatform = new THREE.Mesh(new THREE.BoxGeometry(36, 1.2, 24), darkStoneMat);
  apadanaPlatform.position.set(0, 0.6, 4);
  apadanaPlatform.receiveShadow = true;
  apadanaPlatform.castShadow = true;
  persepolisWorld.add(apadanaPlatform);

  // Glazed Tile Dado along Apadana Terrace Edge
  const apadanaFrieze = new THREE.Mesh(new THREE.BoxGeometry(36.2, 0.55, 24.2), lapisTileMat);
  apadanaFrieze.position.set(0, 0.85, 4);
  persepolisWorld.add(apadanaFrieze);

  // Turquoise Ceremonial Pool (حوض فیروزه‌ای آپادانا)
  const pPoolRim = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.52, 5.8), stoneMat);
  pPoolRim.position.set(0, 0.26, 17.2);
  persepolisWorld.add(pPoolRim);
  const pPoolWater = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.56, 4.9), waterSurfaceMat);
  pPoolWater.position.set(0, 0.28, 17.2);
  persepolisWorld.add(pPoolWater);

  [-13, -6, 6, 13].forEach((x) => {
    [11, 4, -3].forEach((z) => {
      const col = createPersepolisColumn(12.6, 0.62);
      col.position.set(x, 1.2, z);
      persepolisWorld.add(col);
    });
  });

  // 3. HALL OF 100 COLUMNS (تالار صدستون — Z = -22)
  [-14.5, -8, 8, 14.5].forEach((x) => {
    [-16, -22, -28].forEach((z) => {
      const col = createPersepolisColumn(10.6, 0.52);
      col.position.set(x, 0, z);
      persepolisWorld.add(col);
    });
  });
  [-16, -22, -28].forEach((z) => {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(31, 0.65, 1.15), lapisTileMat);
    beam.position.set(0, 10.9, z);
    beam.castShadow = true;
    persepolisWorld.add(beam);
  });
  addLanternOrBrazier(persepolisWorld, -5.4, 0, -16);
  addLanternOrBrazier(persepolisWorld, 5.4, 0, -16);

  // 4. TACHARA ROYAL WALKWAY (کاخ تچر — Z = -44)
  for (let i = 0; i < 4; i++) {
    const z = -37 - i * 4.2;
    const lArch = new THREE.Mesh(new THREE.BoxGeometry(1.5, 7.8, 1.5), stoneMat);
    lArch.position.set(-6.5, 3.9, z);
    lArch.castShadow = true;
    persepolisWorld.add(lArch);

    const rArch = new THREE.Mesh(new THREE.BoxGeometry(1.5, 7.8, 1.5), stoneMat);
    rArch.position.set(6.5, 3.9, z);
    rArch.castShadow = true;
    persepolisWorld.add(rArch);

    const bar = new THREE.Mesh(new THREE.BoxGeometry(15.0, 0.78, 1.7), i % 2 === 0 ? goldMat : lapisTileMat);
    bar.position.set(0, 8.1, z);
    bar.castShadow = true;
    persepolisWorld.add(bar);
  }

  // 5. ROYAL TREASURY SANCTUARY WITH FRAMED REAL PLATES (خزانه شاهی — Z = -62)
  const treasuryBase = new THREE.Mesh(new THREE.BoxGeometry(30, 1.2, 17), darkStoneMat);
  treasuryBase.position.set(0, 0.6, -62);
  treasuryBase.receiveShadow = true;
  persepolisWorld.add(treasuryBase);

  [-11, -4.5, 4.5, 11].forEach((x) => {
    const col = createPersepolisColumn(9.8, 0.5);
    col.position.set(x, 1.2, -56.5);
    persepolisWorld.add(col);
  });

  // Framed Real Iranian Plates inside the Treasury
  [
    { x: -7.5, tex: persepolisPhotoTex },
    { x: 7.5, tex: singleTileArtMat.map }
  ].forEach((item) => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(4.6, 3.3, 0.25), goldMat);
    frame.position.set(item.x, 4.8, -64.5);
    persepolisWorld.add(frame);

    const art = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 2.9),
      new THREE.MeshStandardMaterial({ map: item.tex, roughness: 0.45 })
    );
    art.position.set(item.x, 4.8, -64.35);
    persepolisWorld.add(art);
  });

  const pMonolith = new THREE.Mesh(new THREE.OctahedronGeometry(1.85, 0), goldMat);
  pMonolith.position.set(0, 5.2, -62);
  persepolisWorld.add(pMonolith);
  const pMonolithRing = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.08, 10, 44), turquoiseMat);
  pMonolithRing.position.set(0, 5.2, -62);
  persepolisWorld.add(pMonolithRing);

  // 6. MOUNT RAHMAT TERRACE & LAYERED ZAGROS RIDGES (صفه کوه رحمت — Z = -80)
  const rahmatSteps = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 14.5, 2.2, 16), darkStoneMat);
  rahmatSteps.position.set(0, 1.1, -80);
  rahmatSteps.receiveShadow = true;
  persepolisWorld.add(rahmatSteps);
  addLanternOrBrazier(persepolisWorld, -6.8, 2.2, -78);
  addLanternOrBrazier(persepolisWorld, 6.8, 2.2, -78);

  // Multi-layered Zagros / Mount Rahmat Silhouette Ridges
  const mountainMat = new THREE.MeshStandardMaterial({ color: 0x242029, roughness: 0.98, metalness: 0 });
  const ridgeConfigs = [
    { x: -42, y: 14, z: -124, r: 44, h: 32 },
    { x: -8, y: 17, z: -136, r: 54, h: 38 },
    { x: 34, y: 15, z: -128, r: 48, h: 34 }
  ];
  ridgeConfigs.forEach((rc) => {
    const m = new THREE.Mesh(new THREE.ConeGeometry(rc.r, rc.h, 9), mountainMat);
    m.position.set(rc.x, rc.y, rc.z);
    persepolisWorld.add(m);
  });

  // ============================================================
  // WORLD 2: TRADITIONAL PERSIAN HOUSE (خانه ایرانی — کاهگل، قالی، ارسی، حوض و بادگیر)
  // ============================================================
  const houseWorld = new THREE.Group();
  houseWorld.visible = false;
  scene.add(houseWorld);

  // Extruded Pointed Persian Arch Builder (طاق جناغی اصیل)
  function createPointedArchMesh(width = 6.4, height = 8.0, depth = 1.4, mat = adobeMat) {
    const hw = width / 2;
    const innerW = hw - 1.05;
    const springY = height - 3.1;
    const apexY = height - 1.15;

    const shape = new THREE.Shape();
    shape.moveTo(-hw, 0);
    shape.lineTo(-hw, height);
    shape.lineTo(hw, height);
    shape.lineTo(hw, 0);
    shape.lineTo(innerW, 0);
    shape.lineTo(innerW, springY);
    shape.quadraticCurveTo(innerW * 0.72, apexY - 0.35, 0, apexY);
    shape.quadraticCurveTo(-innerW * 0.72, apexY - 0.35, -innerW, springY);
    shape.lineTo(-innerW, 0);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 2
    });
    geo.translate(0, 0, -depth / 2);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  function createCypressTree(x, z, scale = 1) {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * scale, 0.26 * scale, 1.3 * scale, 10), walnutWoodMat);
    trunk.position.y = 0.65 * scale;
    g.add(trunk);

    // Multi-tiered organic Shirazi Cypress silhouette
    const tiers = [
      { y: 2.3, r: 1.18, h: 2.4 },
      { y: 3.6, r: 0.96, h: 2.3 },
      { y: 4.8, r: 0.72, h: 2.1 },
      { y: 5.9, r: 0.42, h: 1.7 }
    ];
    tiers.forEach((tier) => {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(tier.r * scale, tier.h * scale, 12), cypressMat);
      cone.position.y = tier.y * scale;
      g.add(cone);
    });

    enableShadows(g, true, true);
    g.position.set(x, 0, z);
    houseWorld.add(g);
  }

  // Traditional Persian Brick Courtyard Paving
  const houseFloor = new THREE.Mesh(new THREE.BoxGeometry(88, 2, 152), warmBrickMat);
  houseFloor.position.set(0, -1, -24);
  houseFloor.receiveShadow = true;
  houseWorld.add(houseFloor);

  // 1. SAR-DAR & HASHTI VESTIBULE (سردر کاشی‌کاری و هشتی — Z = +26)
  const hashtiGroup = new THREE.Group();
  hashtiGroup.position.set(0, 0, 26);

  const sarDarArch = createPointedArchMesh(13.4, 12.6, 3.6, adobeMat);
  hashtiGroup.add(sarDarArch);

  // Real Iranian Tile Spandrel & Header (کتیبه کاشی‌کاری سردر)
  const portalTileBand = new THREE.Mesh(new THREE.BoxGeometry(13.8, 1.35, 3.85), lapisTileMat);
  portalTileBand.position.set(0, 12.9, 0);
  hashtiGroup.add(portalTileBand);
  const portalGoldTrim = new THREE.Mesh(new THREE.BoxGeometry(14.2, 0.32, 4.05), goldMat);
  portalGoldTrim.position.set(0, 13.7, 0);
  hashtiGroup.add(portalGoldTrim);

  // Carved Walnut Double Doors with Brass Knockers (در چوبی دولنگه با کوبه)
  const doorL = new THREE.Mesh(new THREE.BoxGeometry(2.7, 8.6, 0.32), walnutWoodMat);
  doorL.position.set(-4.1, 4.3, 1.2);
  doorL.rotation.y = 0.52;
  hashtiGroup.add(doorL);
  const knockerL = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.06, 8, 18), goldMat);
  knockerL.position.set(-3.45, 4.3, 1.75);
  hashtiGroup.add(knockerL);

  const doorR = new THREE.Mesh(new THREE.BoxGeometry(2.7, 8.6, 0.32), walnutWoodMat);
  doorR.position.set(4.1, 4.3, 1.2);
  doorR.rotation.y = -0.52;
  hashtiGroup.add(doorR);
  const knockerR = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.06, 8, 18), goldMat);
  knockerR.position.set(3.45, 4.3, 1.75);
  hashtiGroup.add(knockerR);

  // Octagonal Hashti Tile Floor
  const hashtiOct = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.6, 0.16, 8), lapisTileMat);
  hashtiOct.position.set(0, 0.08, -3.6);
  hashtiGroup.add(hashtiOct);

  enableShadows(hashtiGroup, true, true);
  houseWorld.add(hashtiGroup);
  addLanternOrBrazier(houseWorld, -8.2, 0, 28.8, 0.9);
  addLanternOrBrazier(houseWorld, 8.2, 0, 28.8, 0.9);

  // 2. CENTRAL COURTYARD & TURQUOISE HOWZ (حیاط مرکزی و حوض فیروزه‌ای — Z = +4)
  const howzRim = new THREE.Mesh(new THREE.BoxGeometry(14.0, 0.68, 11.4), plasterMat);
  howzRim.position.set(0, 0.34, 4);
  howzRim.castShadow = true;
  howzRim.receiveShadow = true;
  houseWorld.add(howzRim);

  const howzTileBed = new THREE.Mesh(new THREE.BoxGeometry(12.6, 0.52, 10.0), turquoiseMat);
  howzTileBed.position.set(0, 0.28, 4);
  houseWorld.add(howzTileBed);

  const howzWater = new THREE.Mesh(new THREE.BoxGeometry(12.6, 0.72, 10.0), waterSurfaceMat);
  howzWater.position.set(0, 0.38, 4);
  houseWorld.add(howzWater);

  // Central Fountain Jet & Ripple Ring
  const fountainBase = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.85, 1.25, 14), stoneMat);
  fountainBase.position.set(0, 0.82, 4);
  houseWorld.add(fountainBase);
  const fountainRing = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.08, 8, 32), turquoiseMat);
  fountainRing.rotation.x = Math.PI / 2;
  fountainRing.position.set(0, 0.76, 4);
  houseWorld.add(fountainRing);

  // Flanking Courtyard Pointed-Arch Iwans (ایوان‌های قوسی دو طرف حیاط)
  [-15.5, 15.5].forEach((x) => {
    [-3.5, 4, 11.5].forEach((z) => {
      const iwan = createPointedArchMesh(6.8, 8.4, 1.5, adobeMat);
      iwan.position.set(x, 0, z);
      iwan.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2;
      houseWorld.add(iwan);
    });
  });

  // Four Shirazi Cypress Trees around the Howz
  createCypressTree(-9.6, 11.8, 1.05);
  createCypressTree(9.6, 11.8, 1.05);
  createCypressTree(-9.6, -3.8, 1.15);
  createCypressTree(9.6, -3.8, 1.15);

  // 3. OROSI STAINED-GLASS HALL & QOM SILK CARPET (تالار اُرُسی و قالی قم — Z = -22)
  const orosiHallFloor = new THREE.Mesh(new THREE.BoxGeometry(27, 0.65, 16.5), plasterMat);
  orosiHallFloor.position.set(0, 0.325, -22);
  orosiHallFloor.receiveShadow = true;
  houseWorld.add(orosiHallFloor);

  // Real Qom Silk Carpet mapped onto the Talar Floor!
  const carpetGoldBorder = new THREE.Mesh(new THREE.BoxGeometry(17.2, 0.08, 11.2), goldMat);
  carpetGoldBorder.position.set(0, 0.67, -22);
  houseWorld.add(carpetGoldBorder);

  const persianCarpet = new THREE.Mesh(new THREE.BoxGeometry(16.4, 0.12, 10.4), qomCarpetMat);
  persianCarpet.position.set(0, 0.7, -22);
  persianCarpet.receiveShadow = true;
  houseWorld.add(persianCarpet);

  // Real Orosi Stained-Glass Window Wall (پنجره ارسی خانه طباطبایی)
  const orosiOuterFrame = new THREE.Mesh(new THREE.BoxGeometry(19.2, 9.8, 0.75), walnutWoodMat);
  orosiOuterFrame.position.set(0, 5.2, -27.2);
  orosiOuterFrame.castShadow = true;
  houseWorld.add(orosiOuterFrame);

  const orosiGlassPlane = new THREE.Mesh(new THREE.PlaneGeometry(18.0, 8.6), orosiGlowingMat);
  orosiGlassPlane.position.set(0, 5.2, -26.78);
  houseWorld.add(orosiGlassPlane);

  // Wooden Orosi Lattice Mullions over the Stained Glass
  for (let mx = -7.2; mx <= 7.2; mx += 3.6) {
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.24, 8.8, 0.3), walnutWoodMat);
    mullion.position.set(mx, 5.2, -26.7);
    houseWorld.add(mullion);
  }
  [3.4, 6.8].forEach((my) => {
    const transom = new THREE.Mesh(new THREE.BoxGeometry(18.2, 0.24, 0.3), walnutWoodMat);
    transom.position.set(0, my, -26.7);
    houseWorld.add(transom);
  });

  const orosiLight = new THREE.PointLight(0xffcf70, 3.8, 24, 1.6);
  orosiLight.position.set(0, 5.8, -22);
  houseWorld.add(orosiLight);

  // Slender Wooden Talar Columns
  [-10.5, -5.2, 5.2, 10.5].forEach((x) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.38, 9.4, 14), walnutWoodMat);
    col.position.set(x, 5.0, -15.5);
    col.castShadow = true;
    houseWorld.add(col);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.55, 1.25), goldMat);
    cap.position.set(x, 9.75, -15.5);
    houseWorld.add(cap);
  });

  // 4. POINTED-ARCH BRICK ARCADE (دالان و طاق‌نماها — Z = -44)
  for (let i = 0; i < 4; i++) {
    const z = -37 - i * 4.4;
    const bay = createPointedArchMesh(13.0, 8.4, 1.4, warmBrickMat);
    bay.position.set(0, 0, z);
    houseWorld.add(bay);
  }
  addLanternOrBrazier(houseWorld, -5.0, 0, -40, 0.82);
  addLanternOrBrazier(houseWorld, 5.0, 0, -40, 0.82);

  // 5. SHAHNESHIN & TAQCHEH DOME WITH REAL ARTWORKS (شاه‌نشین و طاقچه‌ها — Z = -62)
  const shahBase = new THREE.Mesh(new THREE.BoxGeometry(26, 1.1, 17), plasterMat);
  shahBase.position.set(0, 0.55, -62);
  shahBase.receiveShadow = true;
  houseWorld.add(shahBase);

  const shahCarpet = new THREE.Mesh(new THREE.BoxGeometry(15, 0.14, 9.5), qomCarpetMat);
  shahCarpet.position.set(0, 1.17, -62);
  houseWorld.add(shahCarpet);

  // Turquoise Dome Canopy with Gold Finial (گنبد فیروزه‌ای شاه‌نشین)
  const shahDome = new THREE.Mesh(
    new THREE.SphereGeometry(8.8, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.46),
    turquoiseMat
  );
  shahDome.position.set(0, 7.8, -62);
  houseWorld.add(shahDome);

  const domeFinial = new THREE.Mesh(new THREE.ConeGeometry(0.45, 2.2, 12), goldMat);
  domeFinial.position.set(0, 17.2, -62);
  houseWorld.add(domeFinial);

  // Taqcheh Wall Niches displaying Real Miniature & House Photos
  [
    { x: -7.5, tex: miniaturePhotoTex },
    { x: 7.5, tex: housePhotoTex }
  ].forEach((item) => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(4.6, 3.3, 0.25), goldMat);
    frame.position.set(item.x, 4.8, -65.2);
    houseWorld.add(frame);

    const art = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 2.9),
      new THREE.MeshStandardMaterial({ map: item.tex, roughness: 0.45 })
    );
    art.position.set(item.x, 4.8, -65.05);
    houseWorld.add(art);
  });

  const hShamsa = new THREE.Mesh(new THREE.OctahedronGeometry(1.75, 0), goldMat);
  hShamsa.position.set(0, 5.4, -62);
  houseWorld.add(hShamsa);
  const hShamsaRing = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.08, 10, 40), goldMat);
  hShamsaRing.position.set(0, 5.4, -62);
  houseWorld.add(hShamsaRing);

  // 6. YAZD ROOFTOP & BADGIRS (پشت‌بام و بادگیرهای یزد — Z = -80)
  function createBadgir(x, z, height = 14.5) {
    const g = new THREE.Group();
    const tower = new THREE.Mesh(new THREE.BoxGeometry(5.4, height, 4.4), adobeMat);
    tower.position.y = height / 2;
    g.add(tower);

    for (let i = -1.6; i <= 1.6; i += 0.8) {
      const vent = new THREE.Mesh(new THREE.BoxGeometry(0.32, 5.0, 4.6), darkStoneMat);
      vent.position.set(i, height - 3.3, 0);
      g.add(vent);
    }

    const cornice = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.4, 4.8), lapisTileMat);
    cornice.position.y = height - 0.2;
    g.add(cornice);

    const roofCap = new THREE.Mesh(new THREE.BoxGeometry(6.1, 0.42, 5.1), warmBrickMat);
    roofCap.position.y = height + 0.22;
    g.add(roofCap);

    enableShadows(g, true, true);
    g.position.set(x, 0, z);
    houseWorld.add(g);
  }

  const roofDeck = new THREE.Mesh(new THREE.BoxGeometry(32, 1.4, 19), adobeMat);
  roofDeck.position.set(0, 0.7, -80);
  roofDeck.receiveShadow = true;
  houseWorld.add(roofDeck);

  createBadgir(-11.0, -85, 15.5);
  createBadgir(11.0, -85, 14.2);
  createBadgir(0, -92, 17.8);
  addLanternOrBrazier(houseWorld, -6.0, 1.4, -77, 0.88);
  addLanternOrBrazier(houseWorld, 6.0, 1.4, -77, 0.88);

  // ============================================================
  // ATMOSPHERIC GOLDEN DUST MOTES
  // ============================================================
  const particleCount = 460;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 70;
    pPos[i * 3 + 1] = Math.random() * 25 + 0.6;
    pPos[i * 3 + 2] = Math.random() * 140 - 95;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({ color: 0xf4c430, size: 0.17, transparent: true, opacity: 0.58 });
  const dustMotes = new THREE.Points(pGeo, pMat);
  scene.add(dustMotes);

  // ============================================================
  // CAMERA WAYPOINTS & JOB-ALIGNED 3D HOTSPOTS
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
      { id: 'gate', pos: new THREE.Vector3(0, 12.2, 26), titleFa: 'دروازه ملل · معرفی', titleEn: 'Gate · Profile', kickerFa: 'توسعه‌دهنده بک‌اند پایتون و جنگو', kickerEn: 'PYTHON & DJANGO BACKEND', img: './assets/materials/landmarks/azadi-tower.jpg', descFa: 'سید علی الحسینی؛ توسعه‌دهنده بک‌اند با بیش از ۲ سال تجربه عملی در طراحی REST API، سیستم‌های احراز هویت و ربات‌های تلگرام با Python، Django و PostgreSQL.', descEn: 'Seyed Ali Alhosseini — Backend Developer with 2+ years of hands-on experience in Python, Django, DRF, REST APIs, and PostgreSQL.' },
      { id: 'apadana', pos: new THREE.Vector3(0, 8.8, 5), titleFa: 'کاخ آپادانا · درباره من', titleEn: 'Apadana · About Me', kickerFa: 'مهندسی کامپیوتر دانشگاه تهران', kickerEn: 'EDUCATION & FOCUS', img: './assets/materials/landmarks/persepolis.jpg', descFa: 'دانشجوی مهندسی کامپیوتر پردیس فارابی دانشگاه تهران؛ متمرکز بر معماری تمیز (Clean Architecture)، طراحی پایگاه‌داده و یکپارچه‌سازی درگاه پرداخت زرین‌پال.', descEn: 'B.Sc. Computer Engineering student at University of Tehran focusing on Clean Architecture, relational DB design, and payment integrations.' },
      { id: 'columns', pos: new THREE.Vector3(0, 9.5, -22), titleFa: 'تالار صدستون · مهارت‌ها', titleEn: '100 Columns · Tech Stack', kickerFa: 'تک استک بک‌اند و دواپس', kickerEn: 'BACKEND & DEVOPS STACK', img: './assets/materials/tabatabaei-stained-glass.jpg', descFa: 'مسلط به Python، Django، Django REST Framework، FastAPI، PostgreSQL، MySQL، Redis، Docker، Linux و GitHub Actions (CI/CD).', descEn: 'Proficient in Python, Django, Django REST Framework, FastAPI, PostgreSQL, MySQL, Redis, Docker, Linux, and CI/CD.' },
      { id: 'tachara', pos: new THREE.Vector3(0, 7.6, -44), titleFa: 'کاخ تچر · سوابق کاری', titleEn: 'Tachara · Experience', kickerFa: 'کدنا، کدینتو و پروژه‌های مستقل', kickerEn: 'WORK CHRONICLE', img: './assets/materials/landmarks/si-o-se-pol.jpg', descFa: 'سوابق فعالیت در شرکت کدنا (بخش ویداچین)، شرکت نرم‌افزاری کدینتو (کتابخوان بازرگان و PTC Maket) و آکادمی قلی‌نژاد.', descEn: 'Backend experience at Codena (Vidachain), Codinto Software Co. (Ketabkhan Bazargan & PTC Maket), and Gholinejad Academy.' },
      { id: 'treasury', pos: new THREE.Vector3(0, 7.5, -62), titleFa: 'خزانه شاهی · پروژه‌ها', titleEn: 'Treasury · Projects', kickerFa: 'سامانه‌های پیاده‌سازی‌شده', kickerEn: 'PRODUCTION PROJECTS', img: './assets/materials/iranian-tile.jpg', descFa: 'ربات تلگرام Vidachain و سامانه VidaTeam، فروشگاه دوره‌های آکادمی قلی‌نژاد، وب‌سایت شخصی Alhoseini.com و سیستم کتابخانه دانشگاه تهران.', descEn: 'Vidachain & VidaTeam, Gholinejad Academy e-commerce, Alhoseini.com (PostgreSQL migration), and UT Library System.' },
      { id: 'terrace', pos: new THREE.Vector3(0, 5.2, -80), titleFa: 'کوه رحمت · تماس', titleEn: 'Terrace · Contact', kickerFa: 'آماده همکاری بک‌اند', kickerEn: 'HIRE / COLLABORATE', img: './assets/materials/tabatabaei-house.jpg', descFa: 'ارتباط مستقیم از طریق ایمیل، تلگرام، گیت‌هاب و دریافت فایل PDF رزومه فارسی و انگلیسی.', descEn: 'Direct contact via Email, Telegram, GitHub, and downloadable English & Persian PDF resumes.' }
    ],
    house: [
      { id: 'gate', pos: new THREE.Vector3(0, 10.5, 26), titleFa: 'سردر و هشتی · معرفی', titleEn: 'Hashti · Profile', kickerFa: 'توسعه‌دهنده بک‌اند پایتون و جنگو', kickerEn: 'PYTHON & DJANGO BACKEND', img: './assets/materials/tabatabaei-house.jpg', descFa: 'ورود به پورتفلیو سید علی الحسینی؛ توسعه‌دهنده بک‌اند متخصص در Django، DRF، FastAPI، PostgreSQL و Docker.', descEn: 'Welcome to Seyed Ali Alhosseini’s backend engineering portfolio — Python, Django, DRF, FastAPI, PostgreSQL & Docker.' },
      { id: 'apadana', pos: new THREE.Vector3(0, 4.5, 4), titleFa: 'حیاط و حوض · درباره من', titleEn: 'Courtyard · About Me', kickerFa: 'دانشگاه تهران و معماری تمیز', kickerEn: 'BACKGROUND & EDUCATION', img: './assets/materials/tabatabaei-house.jpg', descFa: 'دانشجوی مهندسی کامپیوتر دانشگاه تهران با بیش از ۲ سال تجربه در طراحی APIهای مقیاس‌پذیر، پایگاه‌داده و سرویس‌های پرداخت.', descEn: 'University of Tehran Computer Engineering student with 2+ years of experience building scalable web APIs and payment workflows.' },
      { id: 'columns', pos: new THREE.Vector3(0, 7.2, -25), titleFa: 'تالار اُرُسی · مهارت‌ها', titleEn: 'Orosi Hall · Tech Stack', kickerFa: 'ابزارهای توسعه بک‌اند', kickerEn: 'TECHNICAL PILLARS', img: './assets/materials/tabatabaei-stained-glass.jpg', descFa: 'Python، SQL، Django، Django REST Framework، FastAPI، PostgreSQL، MySQL، Redis، Docker و Linux.', descEn: 'Python, SQL, Django, Django REST Framework, FastAPI, PostgreSQL, MySQL, Redis, Docker, and Linux.' },
      { id: 'tachara', pos: new THREE.Vector3(0, 7.2, -44), titleFa: 'دالان طاق‌نما · سوابق', titleEn: 'Arcade · Experience', kickerFa: 'کدنا، کدینتو و آکادمی قلی‌نژاد', kickerEn: 'WORK EXPERIENCE', img: './assets/materials/iranian-tile.jpg', descFa: 'توسعه ربات‌های ترید و اشتراک در کدنا، پروژه‌های وب در شرکت کدینتو و سامانه‌های آموزشی و کتابخانه.', descEn: 'Building financial Telegram bots at Codena, web platforms at Codinto, and e-commerce/library backends.' },
      { id: 'treasury', pos: new THREE.Vector3(0, 7.6, -62), titleFa: 'شاه‌نشین · پروژه‌ها', titleEn: 'Shahneshin · Projects', kickerFa: 'نمونه‌کارهای واقعی', kickerEn: 'SELECTED WORKS', img: './assets/materials/qom-rug.jpg', descFa: 'معرفی فنی پروژه‌های Vidachain، آکادمی قلی‌نژاد، Alhoseini.com و کتابخوان بازرگان به همراه گالری متریال‌های ایرانی.', descEn: 'Technical overview of Vidachain, Gholinejad Academy, Alhoseini.com, and Ketabkhan Bazargan.' },
      { id: 'terrace', pos: new THREE.Vector3(0, 12.2, -88), titleFa: 'بام بادگیرها · تماس', titleEn: 'Badgir Rooftop · Contact', kickerFa: 'ارسال پیام و رزومه', kickerEn: 'GET IN TOUCH', img: './assets/materials/persian-miniature.jpg', descFa: 'راه‌های ارتباطی برای موقعیت‌های شغلی بک‌اند و پروژه‌های فریلنس.', descEn: 'Connect for full-time backend developer roles or freelance Python/Django projects.' }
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

  // Theme Sync (Sky Shader + Lighting + Fog)
  const themeConfigs = {
    lapis: {
      top: 0x09162b, horizon: 0x3b2c25, bottom: 0x080c14, sun: 0xffd280,
      fog: 0x121926, sunLight: 0xffd48a, fill: 0x1ca39e, sunInt: 1.85, ambInt: 0.72
    },
    parchment: {
      top: 0x4b7cb0, horizon: 0xf2dfc1, bottom: 0xdccbb0, sun: 0xfff5dc,
      fog: 0xe6dac4, sunLight: 0xfff0d4, fill: 0x3b82f6, sunInt: 2.1, ambInt: 1.05
    },
    ruby: {
      top: 0x1c0a12, horizon: 0x5c2422, bottom: 0x120709, sun: 0xff9b6a,
      fog: 0x1c0c10, sunLight: 0xf59e6c, fill: 0xcc3333, sunInt: 1.75, ambInt: 0.65
    },
    emerald: {
      top: 0x061c18, horizon: 0x18473e, bottom: 0x06120f, sun: 0xeed088,
      fog: 0x0a1c17, sunLight: 0xe8c47a, fill: 0x00a693, sunInt: 1.75, ambInt: 0.68
    }
  };

  function setTheme(themeId) {
    const cfg = themeConfigs[themeId] || themeConfigs.lapis;
    skyUniforms.topColor.value.setHex(cfg.top);
    skyUniforms.horizonColor.value.setHex(cfg.horizon);
    skyUniforms.bottomColor.value.setHex(cfg.bottom);
    skyUniforms.sunColor.value.setHex(cfg.sun);
    scene.fog.color.setHex(cfg.fog);
    sunLight.color.setHex(cfg.sunLight);
    sunLight.intensity = cfg.sunInt;
    fillLight.color.setHex(cfg.fill);
    hemiLight.intensity = cfg.ambInt;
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

      // Subtle water ripple shimmer in both turquoise pools
      fountainRing.scale.setScalar(0.85 + Math.sin(t * 2.4) * 0.24);
      howzWater.position.y = 0.38 + Math.sin(t * 2.1) * 0.015;
      pPoolWater.position.y = 0.28 + Math.cos(t * 2.0) * 0.015;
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
