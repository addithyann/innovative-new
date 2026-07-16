/* =========================================================
   INNOVATIVE STUDIO — WebGL background
   Floating particle field + orbiting glass shapes,
   amber/purple palette, reacts to mouse + scroll.
   Degrades gracefully if WebGL / THREE unavailable.
   ========================================================= */
(function () {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.matchMedia('(max-width: 760px)').matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0b0b0d, 0.055);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 14);

  // ---------- Lights ----------
  scene.add(new THREE.AmbientLight(0x2a2320, 1.1));
  const key = new THREE.PointLight(0xF5A623, 3.2, 60);
  key.position.set(-8, 6, 10);
  scene.add(key);
  const rim = new THREE.PointLight(0x6f3d86, 2.4, 60);
  rim.position.set(10, -6, 6);
  scene.add(rim);
  const fill = new THREE.PointLight(0xED8B00, 1.6, 50);
  fill.position.set(0, -8, 12);
  scene.add(fill);

  // ---------- Particle field ----------
  const COUNT = isMobile ? 900 : 2200;
  const pGeo = new THREE.BufferGeometry();
  const pos = new Float32Array(COUNT * 3);
  const col = new Float32Array(COUNT * 3);
  const spd = new Float32Array(COUNT);
  const cA = new THREE.Color(0xF5A623), cB = new THREE.Color(0xED8B00), cC = new THREE.Color(0x6f3d86), cW = new THREE.Color(0xf4efe6);
  for (let i = 0; i < COUNT; i++) {
    const r = 6 + Math.random() * 26;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    pos[i * 3]     = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = (Math.random() - 0.5) * 30;
    pos[i * 3 + 2] = r * Math.cos(ph) - 6;
    const roll = Math.random();
    const c = roll < 0.5 ? cA : roll < 0.72 ? cB : roll < 0.9 ? cC : cW;
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    spd[i] = 0.2 + Math.random() * 0.8;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));

  // soft round sprite
  const sprite = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,255,255,1)');
    grd.addColorStop(0.35, 'rgba(255,255,255,.6)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
    const t = new THREE.Texture(c); t.needsUpdate = true; return t;
  })();

  const pMat = new THREE.PointsMaterial({
    size: isMobile ? 0.14 : 0.11, map: sprite, vertexColors: true,
    transparent: true, opacity: 0.9, depthWrite: false,
    blending: THREE.AdditiveBlending, sizeAttenuation: true
  });
  const points = new THREE.Points(pGeo, pMat);
  scene.add(points);

  // ---------- Floating photographic & lens elements ----------
  const shapes = [];
  const glassMat = (color) => new THREE.MeshStandardMaterial({
    color, metalness: 0.65, roughness: 0.08,
    emissive: new THREE.Color(color).multiplyScalar(0.24),
    transparent: true, opacity: 0.75, flatShading: false
  });
  const wireMat = new THREE.MeshBasicMaterial({ color: 0xF5A623, wireframe: true, transparent: true, opacity: 0.24 });

  const defs = [
    { geo: new THREE.SphereGeometry(2.4, 32, 16), scale: [1, 1, 0.1], mat: glassMat(0xF5A623), pos: [-5, 2.5, 4] },   // Front lens glass element
    { geo: new THREE.TorusGeometry(1.6, 0.12, 16, 60), scale: [1, 1, 1], mat: glassMat(0xED8B00), pos: [5, -1.8, 1] }, // Aperture diaphragm ring
    { geo: new THREE.SphereGeometry(1.6, 32, 16), scale: [1, 1, 0.15], mat: glassMat(0x6f3d86), pos: [3.8, 2.8, -2] }, // Middle convex lens element
    { geo: new THREE.BoxGeometry(2.8, 1.9, 0.03), scale: [1, 1, 1], mat: wireMat, pos: [-4.2, -2.4, -4] },             // Photographic film frame
    { geo: new THREE.TorusGeometry(1.1, 0.08, 12, 40), scale: [1, 1, 1], mat: glassMat(0xFBC15A), pos: [0, 4.0, -7] }, // Inner optical group ring
  ];
  defs.forEach((d, i) => {
    const m = new THREE.Mesh(d.geo, d.mat);
    m.position.set(...d.pos);
    if (d.scale) m.scale.set(...d.scale);
    m.userData = { sp: 0.15 + i * 0.05, ox: d.pos[0], oy: d.pos[1], phase: i * 1.5 };
    scene.add(m);
    shapes.push(m);
  });

  // ---------- Interaction ----------
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener('mousemove', (e) => {
    mouse.tx = (e.clientX / window.innerWidth - 0.5);
    mouse.ty = (e.clientY / window.innerHeight - 0.5);
  }, { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (!e.touches[0]) return;
    mouse.tx = (e.touches[0].clientX / window.innerWidth - 0.5);
    mouse.ty = (e.touches[0].clientY / window.innerHeight - 0.5);
  }, { passive: true });

  let scrollN = 0;
  window.addEventListener('scroll', () => {
    const h = document.body.scrollHeight - window.innerHeight;
    scrollN = h > 0 ? window.scrollY / h : 0;
  }, { passive: true });

  // ---------- Resize ----------
  function resize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  window.addEventListener('resize', resize);

  // ---------- Loop ----------
  const clock = new THREE.Clock();
  function tick() {
    const t = clock.getElapsedTime();
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;

    if (!reduce) {
      points.rotation.y = t * 0.02 + mouse.x * 0.4;
      points.rotation.x = mouse.y * 0.25;

      shapes.forEach((m) => {
        const u = m.userData;
        m.rotation.x = t * u.sp;
        m.rotation.y = t * u.sp * 1.3;
        m.position.y = u.oy + Math.sin(t * 0.6 + u.phase) * 0.6;
        m.position.x = u.ox + mouse.x * 1.4;
      });

      // camera travels through the lens field on scroll + dynamic fov zoom
      camera.position.z = 15 - scrollN * 12; // travels from Z=15 to Z=3
      camera.position.y = -scrollN * 2.5 + mouse.y * -0.6;
      camera.position.x = mouse.x * 1.2;
      
      camera.fov = 60 - scrollN * 22; // FOV moves from 60 to 38 (lens zoom-in effect)
      camera.updateProjectionMatrix();
      
      camera.lookAt(0, -scrollN * 1.8, -4);

      key.position.x = Math.sin(t * 0.3) * 8;
      rim.position.y = Math.cos(t * 0.25) * 6;
    }

    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  }
  tick();

  // pause when tab hidden
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) clock.start();
  });
})();
