/* ============================================================================
   world.js: the living background. One WebGL canvas behind the whole page:
   the painted sky changes from morning to sunset to night as you scroll, and
   N's things float in it (Void Cube, planet pendant, triangle, chalk formulas,
   petals/fireflies, wind ribbons). Quality adapts to the machine.
   Source: src/world/*.js -> npm run build -> assets/js/world.js
   ========================================================================== */
import {
  WebGLRenderer, Scene, PerspectiveCamera, TextureLoader, HemisphereLight, DirectionalLight,
  PMREMGenerator, NoColorSpace, MeshStandardMaterial, NeutralToneMapping, Raycaster, Vector2, Vector3, Quaternion, Sphere, Color, Group
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createSky, lightAt, makeLightState } from './sky.js';
import { createVoidCube } from './cube.js';
import { createPendant, createTriangle, createFormula, createPetals, createRibbons, goldMaterial, FORMULAS } from './props.js';

const root = document.documentElement;
const boot = window.__boot || {};
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const COARSE = matchMedia('(pointer: coarse)').matches;
const VER = new URL(import.meta.url).search;
const say = (name, detail) => dispatchEvent(new CustomEvent(name, { detail }));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/* ── quality tiers ── */
const TIERS = [
  { name: 'static', ratio: 0.5, maxPx: 0.6e6, fps: 0,  petals: 0,  ribbons: 0, formulas: false, env: false, detail: 0,   seg: 2 },
  { name: 'low',    ratio: 0.7, maxPx: 1.0e6, fps: 30, petals: 16, ribbons: 2, formulas: true,  env: false, detail: 0.6, seg: 2 },
  { name: 'mid',    ratio: 1.0, maxPx: 2.1e6, fps: 60, petals: 36, ribbons: 3, formulas: true,  env: true,  detail: 1,   seg: 3 },
  { name: 'high',   ratio: 1.5, maxPx: 3.7e6, fps: 60, petals: 60, ribbons: 4, formulas: true,  env: true,  detail: 1,   seg: 4 }
];
function guessTier() {
  const forced = new URLSearchParams(location.search).get('q');
  if (forced !== null && TIERS[+forced]) return +forced;
  const cores = navigator.hardwareConcurrency || 4, mem = navigator.deviceMemory || 8;
  let q = 3;
  if (cores <= 4 || mem <= 4) q = 2;
  if (cores <= 2 || mem <= 2) q = 1;
  if (COARSE) q = Math.min(q, 2);
  if (boot.ft > 24) q = Math.min(q, 1); else if (boot.ft > 19) q = Math.min(q, 2);
  if (navigator.connection && navigator.connection.saveData) q = Math.min(q, 1);
  return q;
}

function fail(why) {
  root.classList.remove('gl'); root.classList.add('no-gl');
  say('world:fail', why);
}

function start() {
  let q = guessTier();
  const forced = new URLSearchParams(location.search).get('q') !== null;
  const canvas = document.createElement('canvas');
  canvas.id = 'world'; canvas.setAttribute('aria-hidden', 'true');
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: q >= 3, alpha: false, stencil: false, powerPreference: 'default' });
  } catch (e) { return fail('webgl'); }
  const gl = renderer.getContext();
  try {
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const gpu = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
    boot.gpu = gpu;
    if (!forced) {
      if (/swiftshader|llvmpipe|software|basic render/i.test(gpu)) q = 0;
      else if (/intel/i.test(gpu) && !/iris|arc/i.test(gpu)) q = Math.min(q, 2);
      else if (/mali-[24t]|adreno\D+[3-5]\d\d|powervr|videocore/i.test(gpu)) q = Math.min(q, 1);
    }
  } catch (e) { /* ignore */ }
  if (REDUCED) q = Math.min(q, 2);
  let T = TIERS[q];
  document.body.prepend(canvas);
  root.classList.add('gl');
  root.dataset.q = T.name;
  say('world:progress', 0.3);

  renderer.toneMapping = NeutralToneMapping;
  renderer.setClearColor(0xf6f8f7, 1);

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 20);
  const visH = 2 * 20 * Math.tan((30 / 2) * Math.PI / 180);

  /* sky */
  const sky = createSky();
  scene.add(sky.mesh);
  sky.uniforms.uDetail.value = T.detail;

  /* light */
  const hemi = new HemisphereLight(0xffffff, 0x88aa66, 1);
  const sun = new DirectionalLight(0xffffff, 2);
  scene.add(hemi, sun, sun.target);
  if (T.env) {
    try { const pm = new PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose(); } catch (e) { /* fine without */ }
  }

  /* objects */
  const gold = goldMaterial(!!scene.environment);
  const cube = createVoidCube({ segments: T.seg });
  const tri = createTriangle(new MeshStandardMaterial({ color: '#f4c21c', roughness: 0.3, metalness: 0.05 }));
  const pendant = createPendant(gold);
  const pendant2 = createPendant(gold);
  scene.add(cube.root, tri.root, pendant.root, pendant2.root);

  const petals = createPetals(Math.max(T.petals, 1));
  petals.mesh.geometry.instanceCount = T.petals;
  petals.mesh.visible = T.petals > 0;
  scene.add(petals.mesh);
  const ribbons = createRibbons(4);
  ribbons.root.children.forEach((m, i) => { m.visible = i < T.ribbons; });
  scene.add(ribbons.root);

  /* anchors: where each object sits, relative to a section of the page.
     d = desktop [x, y, size], m = phone (null hides it there) */
  const $ = (id) => document.getElementById(id);
  const ANCH = [
    { o: cube.root,     el: 'top',     d: [0.665, 0.34, 0.2],  m: [0.8, 0.29, 0.27], span: 3.3, par: 0.85, bob: 0.0 },
    { o: tri.root,      el: 'top',     d: [0.54, 0.18, 0.075], m: null,               span: 2.3, par: 0.7,  bob: 1.3 },
    { o: pendant.root,  el: 'top',     d: [0.875, 0.6, 0.12],  m: null,               span: 3.2, par: 0.75, bob: 2.1 },
    { o: pendant2.root, el: 'contact', d: [0.9, 0.2, 0.12],   m: null,               span: 3.2, par: 0.9,  bob: 0.6 }
  ];
  /* chalk formulas: a few in the hero sky, then in the side margins of wide screens */
  const FSLOTS = [
    ['top', 0.6, 0.1, 0.036, 0, 0], ['top', 0.9, 0.33, 0.032, 2, 0], ['top', 0.72, 0.86, 0.03, 4, 0],
    ['about', -1, 0.25, 0.017, 1, 1], ['journey', 1, 0.3, 0.017, 5, 1], ['projects', -1, 0.55, 0.017, 6, 1], ['skills', 1, 0.4, 0.017, 7, 1],
    ['writing', -1, 0.35, 0.017, 8, 1], ['github', 1, 0.5, 0.017, 1, 1], ['offline', -1, 0.4, 0.017, 9, 1],
    ['contact', 0.64, 0.08, 0.03, 0, 0], ['contact', 0.9, 0.86, 0.026, 2, 0]
  ];
  const formulas = [];
  if (T.formulas) {
    const make = () => FSLOTS.forEach(([el, fx, fy, size, ti, margin], i) => {
      const m = createFormula(FORMULAS[ti], '"Space Grotesk", ui-sans-serif, sans-serif');
      m.userData = { el, fx, fy, size, margin, ph: i * 1.7 };
      scene.add(m); formulas.push(m);
    });
    (document.fonts && document.fonts.load ? document.fonts.load('500 64px "Space Grotesk"') : Promise.resolve()).then(make, make);
  }

  /* ── page timeline: scroll position -> time of day, veil, side gradient ── */
  const LINE = 0.5, VEIL = 0.86;
  let KF = [[0, 0, 0, 1]];
  function layout() {
    const vh = innerHeight, sy = scrollY;
    const topOf = (id) => { const e = $(id); return e ? e.getBoundingClientRect().top + sy : null; };
    const heroH = ($('top') || {}).offsetHeight || vh;
    const docH = root.scrollHeight;
    const contact = topOf('contact'), foot = document.querySelector('.foot');
    const footTop = foot ? foot.getBoundingClientRect().top + sy : docH;
    const lineMax = Math.max(docH - vh + vh * LINE, heroH * 2);
    const k = [
      [0, 0, 0, 1],
      [heroH * 0.55, 0, 0, 1],
      [heroH * 1.2, 0.1, VEIL, 0],
      [topOf('projects'), 0.3, VEIL, 0],
      [topOf('education'), 0.55, VEIL, 0],
      [contact - vh * 0.45, 0.84, VEIL, 0],
      [contact + vh * 0.12, 1.0, 0.14, 0.32],
      [footTop - vh * 0.1, 1.15, 0.14, 0.32],
      [lineMax, 2.0, 0.04, 0]
    ].filter(r => r[0] !== null && isFinite(r[0]));
    for (let i = 1; i < k.length; i++) if (k[i][0] <= k[i - 1][0]) k[i][0] = k[i - 1][0] + 1;
    KF = k;
  }
  function sample(line, out) {
    let i = 0;
    while (i < KF.length - 2 && line > KF[i + 1][0]) i++;
    const A = KF[i], B = KF[i + 1] || A;
    const f = B === A ? 0 : smooth(0, 1, (line - A[0]) / (B[0] - A[0]));
    out.tod = A[1] + (B[1] - A[1]) * f; out.veil = A[2] + (B[2] - A[2]) * f; out.side = A[3] + (B[3] - A[3]) * f;
    return out;
  }

  /* ── state ── */
  let W = 1, H = 1, pr = 1, mobile = false;
  const target = { tod: 0, veil: 0, side: 1 }, cur = { tod: 0, veil: 0, side: 1 };
  let scrollYv = scrollY, lastScroll = scrollY, gust = 0, phase = 0;
  const ptr = new Vector2(), ptrS = new Vector2();
  const L = makeLightState();
  let invalid = true;
  const invalidate = () => { invalid = true; if (T.fps === 0 || REDUCED) kick(); };

  function resize() {
    W = innerWidth; H = innerHeight; mobile = W < 860;
    pr = Math.min(devicePixelRatio || 1, T.ratio);
    pr = Math.min(pr, Math.sqrt(T.maxPx / (W * H)));
    pr = Math.max(pr, 0.35);
    renderer.setPixelRatio(pr);
    renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.updateProjectionMatrix();
    sky.uniforms.uRes.value.set(W, H);
    sky.uniforms.uMobile.value = mobile ? 1 : 0;
    // keep the train, viaduct and hill in view on narrow screens
    sky.uniforms.uFocus.value.set(mobile ? 0.66 : 0.6, mobile ? 0.5 : 0.52);
    petals.uniforms.uVis.value.set(visH * camera.aspect, visH);
    ribbons.list.forEach(u => { u.uSpan.value = visH * camera.aspect * 1.25; u.uResX.value = W * pr; });
    layout(); invalidate();
  }

  /* ── textures ── */
  const small = q <= 1 || innerWidth <= 760;
  const suf = small ? '-sm' : '';
  const tl = new TextureLoader();
  const loadTex = (name) => new Promise((res, rej) => tl.load(`assets/img/sky/${name}${suf}.webp${VER}`, (t) => { t.colorSpace = NoColorSpace; res(t); }, undefined, rej));

  /* ── cube interaction ── */
  const ray = new Raycaster(), ndc = new Vector2(), sphere = new Sphere();
  let drag = null, over = false, spinVel = new Vector2(), twists = 0, ac = null;
  const ax = new Vector3(), qd = new Quaternion();
  const BLOCK = 'a,button,input,textarea,select,label,summary,dialog,.card,.term,.btn,.idcard,.chip,#boot,.nav';
  function hitCube(x, y) {
    if (!cube.root.visible) return false;
    ndc.set((x / W) * 2 - 1, -(y / H) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    sphere.center.copy(cube.root.position); sphere.radius = cube.root.scale.x * 2.3;
    return ray.ray.intersectsSphere(sphere);
  }
  function rotateBy(dx, dy) {
    qd.setFromAxisAngle(ax.set(0, 1, 0), dx); cube.spin.quaternion.premultiply(qd);
    qd.setFromAxisAngle(ax.set(1, 0, 0), dy); cube.spin.quaternion.premultiply(qd);
  }
  function audio() {
    try { const AC = window.AudioContext || window.webkitAudioContext; if (!ac && AC) ac = new AC(); if (ac && ac.state === 'suspended') ac.resume(); } catch (e) { ac = null; }
  }
  /* N's battle theme opens with arpeggios on the first eight primes (D E G B F A E G, counting white keys from middle C) */
  function primes() {
    if (!ac) return;
    const f = [293.66, 329.63, 392.0, 493.88, 698.46, 880.0, 1318.51, 1567.98], t0 = ac.currentTime + 0.03;
    const out = ac.createGain(); out.gain.value = 0.12; out.connect(ac.destination);
    f.forEach((hz, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = t0 + i * 0.09;
      o.type = 'triangle'; o.frequency.value = hz;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 0.012); g.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.65);
    });
  }
  function twist() { audio(); twists = cube.userTwist(); say('world:twist', twists); invalidate(); }
  cube.on('solved', () => { primes(); say('world:solved', twists); });

  addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || e.target.closest(BLOCK)) return;
    if (!hitCube(e.clientX, e.clientY)) return;
    drag = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, moved: 0, touch: e.pointerType !== 'mouse' };
    if (!drag.touch) { e.preventDefault(); root.classList.add('cube-drag'); }
  });
  addEventListener('pointermove', (e) => {
    ptr.set((e.clientX / W - 0.5) * 2, (e.clientY / H - 0.5) * 2);
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.x = e.clientX; drag.y = e.clientY; drag.moved = Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0);
      if (!drag.touch) { rotateBy(dx * 0.009, dy * 0.009); spinVel.set(dx * 0.009, dy * 0.009); }
      invalidate();
    } else if (e.pointerType === 'mouse') {
      const o = !e.target.closest(BLOCK) && hitCube(e.clientX, e.clientY);
      if (o !== over) { over = o; root.classList.toggle('cube-over', o); }
    }
  }, { passive: true });
  addEventListener('pointerup', () => {
    if (!drag) return;
    if (drag.moved < 7) twist();
    drag = null; root.classList.remove('cube-drag');
  });
  addEventListener('pointercancel', () => { drag = null; root.classList.remove('cube-drag'); });
  addEventListener('scroll', () => { scrollYv = scrollY; invalidate(); }, { passive: true });
  addEventListener('resize', resize, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(() => { layout(); invalidate(); }).observe(document.body);

  /* hooks for the page (terminal commands, toasts) */
  window.__world = {
    gust() { gust = 7; },
    twist, solve() { audio(); cube.solve(); },
    tier: () => T.name, gpu: () => boot.gpu || '', cube: () => cube.state,
    setTier(n) { if (TIERS[n]) { q = n; T = TIERS[n]; applyTier(); resize(); } }
  };
  function applyTier() {
    root.dataset.q = T.name;
    sky.uniforms.uDetail.value = T.detail;
    petals.mesh.geometry.instanceCount = T.petals; petals.mesh.visible = T.petals > 0;
    ribbons.root.children.forEach((m, i) => { m.visible = i < T.ribbons; });
    formulas.forEach(f => { f.visible = T.formulas; });
  }

  /* ── frame ── */
  const rects = new Map();
  const rectOf = (id) => { let r = rects.get(id); if (!r) { const e = $(id); r = e ? e.getBoundingClientRect() : null; rects.set(id, r); } return r; };
  const white = new Color(1, 1, 1), ink = new Color('#16232b');
  let time = 0, last = 0, raf = 0, frames = 0, slowN = 0, winStart = 0, warmFrom = 0, lastNight = -1;

  function placeAll(t) {
    rects.clear();
    for (const a of ANCH) {
      const r = rectOf(a.el);
      const cfg = mobile ? a.m : a.d;
      if (!r || !cfg) { a.o.visible = false; continue; }
      // desktop sizes are a share of the viewport height, phone sizes a share of its width
      const sizeW = cfg[2] * visH * (mobile ? camera.aspect : 1);
      const sx = r.left + cfg[0] * r.width;
      const sy = r.top + cfg[1] * r.height + scrollYv * (1 - a.par) * (a.el === 'top' ? 1 : 0);
      const pxSize = sizeW / visH * H;
      a.o.visible = sy > -pxSize * 1.2 && sy < H + pxSize * 1.2;
      if (!a.o.visible) continue;
      const bob = REDUCED ? 0 : Math.sin(t * 0.8 + a.bob) * 0.06 * sizeW;
      a.o.position.set((sx / W - 0.5) * visH * camera.aspect + ptrS.x * 0.12 * sizeW, -(sy / H - 0.5) * visH + bob - ptrS.y * 0.08 * sizeW, 0);
      a.o.scale.setScalar(sizeW / a.span);
    }
    const wide = W >= 1480;
    for (const f of formulas) {
      const u = f.userData, r = rectOf(u.el);
      if (!r || (u.margin && !wide)) { f.visible = false; continue; }
      let sx = u.fx * r.width + r.left;
      const hW = u.size * visH;  // world height of the text
      if (u.margin) {
        const gut = (W - Math.min(W, 1240 * (W >= 1900 ? 1.25 : 1))) / 2;
        sx = u.fx < 0 ? gut * 0.5 : W - gut * 0.5;
        const maxWpx = gut * 0.85, wPx = hW / visH * H * f.geometry.parameters.width;
        f.scale.setScalar(Math.min(1, maxWpx / wPx) * hW);
      } else f.scale.setScalar(hW * (mobile ? 0.8 : 1));
      const sy = r.top + u.fy * r.height;
      f.visible = T.formulas && sy > -60 && sy < H + 60;
      if (!f.visible) continue;
      f.position.set((sx / W - 0.5) * visH * camera.aspect + Math.sin(t * 0.2 + u.ph) * 0.15, -(sy / H - 0.5) * visH + Math.sin(t * 0.33 + u.ph) * 0.1, -1);
      f.rotation.z = Math.sin(t * 0.15 + u.ph) * 0.04 - 0.03;
      const onVeil = u.margin ? 1 : 0;
      f.material.color.copy(white).lerp(ink, onVeil * (1 - smooth(1.2, 1.6, cur.tod)));
      f.material.opacity = (u.margin ? 0.28 : 0.85) * (mobile && !u.margin ? 0.7 : 1);
    }
  }

  function frame(now) {
    raf = 0;
    if (document.hidden) return;
    const dtRaw = last ? (now - last) / 1000 : 1 / 60;
    const motion = T.fps > 0 && !REDUCED;
    // frame cap: 30 fps on low, 24 fps when only the veiled sky is on screen
    const idle = cur.veil > 0.7 && !cube.root.visible && !pendant2.root.visible;
    const cap = !motion ? 0 : T.fps === 30 || idle ? (idle ? 1 / 24 : 1 / 30) : 0;
    if (motion) raf = requestAnimationFrame(frame);
    if (cap && dtRaw < cap * 0.92 && !drag) return;
    const dt = Math.min(dtRaw, 0.1);
    last = now;
    if (motion) time += dt;

    // targets from scroll; ease toward them so jumps (nav links) still animate the sky
    sample(scrollYv + H * LINE, target);
    const k = motion ? 1 - Math.exp(-dt * 5) : 1;
    cur.tod += (target.tod - cur.tod) * k; cur.veil += (target.veil - cur.veil) * k; cur.side += (target.side - cur.side) * k;
    ptrS.lerp(ptr, motion ? 1 - Math.exp(-dt * 3) : 1);

    const ds = Math.abs(scrollYv - lastScroll); lastScroll = scrollYv;
    gust = Math.max(gust * Math.exp(-dt * 1.5), Math.min(6, ds / 14));
    phase += dt * (0.55 + gust * 0.7);

    lightAt(cur.tod, L);
    const night = smooth(1.25, 1.75, cur.tod);
    const su = sky.uniforms;
    su.uTime.value = time; su.uTod.value = cur.tod; su.uVeil.value = cur.veil; su.uSide.value = cur.side;
    su.uVeilCol.value.copy(L.veil); su.uSunCol.value.copy(L.sunCol); su.uSunAmt.value = L.sa; su.uSun.value.copy(L.sunPos);
    su.uPar.value.set(ptrS.x * 0.006, -ptrS.y * 0.004 + clamp(scrollYv / H, 0, 1.5) * 0.012);

    hemi.color.copy(L.sky); hemi.groundColor.copy(L.gnd); hemi.intensity = L.hi;
    sun.color.copy(L.sun); sun.intensity = L.si; sun.position.copy(L.dir).multiplyScalar(10);
    scene.environmentIntensity = L.env;
    for (const p of [pendant, pendant2]) { p.uniforms.uDir.value.copy(L.dir).transformDirection(camera.matrixWorldInverse); p.uniforms.uSun.value.copy(L.sun); p.uniforms.uLight.value = 0.55 + L.si * 0.25; p.update(time); }
    tri.update(time);

    // cube: idle drift + drag inertia + its own moves
    if (!drag) {
      if (spinVel.lengthSq() > 1e-7) { rotateBy(spinVel.x, spinVel.y); spinVel.multiplyScalar(Math.exp(-dt * 3.5)); }
      else if (motion) rotateBy(dt * 0.16, 0);
    }
    cube.update(dt, now, motion && cube.root.visible);

    petals.uniforms.uTime.value = time; petals.uniforms.uPhase.value = phase; petals.uniforms.uNight.value = night;
    petals.uniforms.uFade.value = 1 - cur.veil * 0.45;
    const heroR = rectOf('top');
    const heroVis = heroR ? clamp(heroR.bottom / H, 0, 1) : 0;
    ribbons.list.forEach(u => { u.uTime.value = time + phase * 0.6; u.uFade.value = Math.max(heroVis, (1 - cur.veil) * 0.6) * (1 - night * 0.4); u.uNight.value = night; u.uLeft.value = mobile ? 0 : cur.side; });

    placeAll(time);

    if (Math.abs(night - lastNight) > 0.01) { lastNight = night; root.style.setProperty('--night', night.toFixed(3)); }

    renderer.render(scene, camera);
    invalid = false;
    if (!booted) { booted = true; say('world:progress', 1); say('world:ready', T.name); }

    // adapt: judged over 2 s windows, once loading hitches are over (3.5 s after the
    // loader leaves); if most frames in a window ran long, step down
    if (motion && !forced && (!boot.alive || boot.out) && (warmFrom || (warmFrom = now + 3500)) && now > warmFrom) {
      const budget = (cap || 1 / 60) * 1.3;
      if (!winStart) winStart = now;
      frames++; if (dtRaw > budget && dtRaw < 0.5) slowN++;
      if (now - winStart > 2000) {
        const bad = frames > 10 && slowN / frames > 0.6;
        winStart = now; frames = 0; slowN = 0;
        if (bad) {
        // step down a whole tier first (fewer pixels, fewer particles, 30 fps cap at "low"),
        // then keep shaving resolution if even "low" is too much
        if (q > 1) { q--; T = TIERS[q]; applyTier(); resize(); }
        else if (pr > 0.5) { T = Object.assign({}, T, { ratio: pr * 0.8, maxPx: T.maxPx * 0.64 }); resize(); }
        boot.adapted = (boot.adapted || 0) + 1;
        }
      }
    }
  }
  let booted = false;
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { last = 0; kick(); } });

  /* ── go ── */
  resize();
  loadTex('day').then((day) => {
    sky.uniforms.tDay.value = day;
    say('world:progress', 0.75);
    try { renderer.compile(scene, camera); } catch (e) { /* compile lazily */ }
    say('world:progress', 0.9);
    kick();
    // sunset and night come after the first frame
    const later = window.requestIdleCallback || ((f) => setTimeout(f, 300));
    later(() => {
      loadTex('dusk').then((t) => { sky.uniforms.tDusk.value = t; sky.uniforms.uHasDusk.value = 1; invalidate(); }).catch(() => {});
      loadTex('night').then((t) => { sky.uniforms.tNight.value = t; sky.uniforms.uHasNight.value = 1; invalidate(); }).catch(() => {});
    });
  }).catch(() => fail('texture'));
  // layout settles after fonts and the GitHub fetch
  addEventListener('load', () => { layout(); invalidate(); });
  setTimeout(layout, 1500);
}

// give the loader's frame-time probe a moment so the first guess at quality is a good one
const benched = boot.benchP ? Promise.race([boot.benchP, new Promise((r) => setTimeout(r, 700))]) : Promise.resolve();
benched.then(() => { try { start(); } catch (e) { console.error(e); fail('error'); } });
