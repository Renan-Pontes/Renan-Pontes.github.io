/* ============================================================================
   boot.js — the loading screen: N's room. Cloud wallpaper, a toy train going
   round its track as things load, and his Void Cube to play with meanwhile
   (drag to turn, click to slide; the seventh slide shows the keyhole). It also
   times a few frames so the 3D world can pick a quality that fits the machine.
   ========================================================================== */
(function () {
  'use strict';
  var d = document, R = d.documentElement, el = d.getElementById('boot');
  var B = window.__boot = window.__boot || {};
  B.alive = true;
  if (!el) { R.className = R.className.replace(/\s?(boot-on|booting)/g, ''); return; }

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lang = (function () {
    try {
      var q = new URLSearchParams(location.search).get('lang'); if (q === 'pt' || q === 'en') return q;
      var s = localStorage.getItem('lang'); if (s === 'pt' || s === 'en') return s;
    } catch (e) { /* private mode */ }
    return /^pt/i.test(navigator.language || 'pt') ? 'pt' : 'en';
  })();
  var TX = {
    pt: {
      say: ['calculando a rota das nuvens…', 'colocando o trem nos trilhos…', 'deslizando as peças do cubo…', 'conferindo os primos: 2, 3, 5, 7, 11, 13, 17, 19…', 'pintando o papel de parede de céu…', 'vendo se o mundo é preto e branco… não é.'],
      hint: 'arrasta o cubo · clica pra deslizar uma camada', go: 'Entrar →', skip: 'pular', ready: 'pronto. o céu tá montado.',
      key: 'resolvido! 2 · 3 · 5 · 7 · 11 · 13 · 17 · 19', label: 'Carregando', cube: 'Cubo: clique pra deslizar uma camada'
    },
    en: {
      say: ['calculating the clouds’ route…', 'putting the train on its tracks…', 'sliding the cube’s pieces…', 'checking the primes: 2, 3, 5, 7, 11, 13, 17, 19…', 'painting the sky wallpaper…', 'checking if the world is black and white… it isn’t.'],
      hint: 'drag the cube · click to slide a layer', go: 'Enter →', skip: 'skip', ready: 'done. the sky is up.',
      key: 'solved! 2 · 3 · 5 · 7 · 11 · 13 · 17 · 19', label: 'Loading', cube: 'Cube: click to slide a layer'
    }
  }[lang];

  var $ = function (id) { return d.getElementById(id); };
  var say = $('boot-say'), hint = $('boot-hint'), go = $('boot-go'), skip = $('boot-skip'), cubeEl = $('boot-cube'), bc = cubeEl.firstElementChild;
  var primesEl = el.querySelectorAll('.boot__primes li');
  el.setAttribute('aria-label', TX.label); cubeEl.setAttribute('aria-label', TX.cube);
  hint.textContent = TX.hint; go.textContent = TX.go; skip.textContent = TX.skip;

  var seen = false;
  try { seen = sessionStorage.getItem('booted') === '1'; } catch (e) { /* ignore */ }
  var MIN = seen ? 0 : 1700;
  // on a repeat visit the loader only appears if loading actually takes a while
  if (seen) { el.style.opacity = '0'; setTimeout(function () { if (!left) { el.style.transition = 'opacity .3s'; el.style.opacity = '1'; } }, 400); }

  /* ── progress: fonts, the page, the 3D world ── */
  var parts = { fonts: 0, load: 0, world: 0 }, shown = 0, t0 = performance.now(), ready = false, left = false, lastTouch = -1e9;
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { parts.fonts = 1; }); else parts.fonts = 1;
  if (d.readyState === 'complete') parts.load = 1; else window.addEventListener('load', function () { parts.load = 1; });
  window.addEventListener('world:progress', function (e) { parts.world = Math.max(parts.world, +e.detail || 0); });
  window.addEventListener('world:fail', function () { parts.world = 1; });
  if (!('noModule' in HTMLScriptElement.prototype)) { parts.world = 1; R.className += ' no-gl'; }
  setTimeout(function () { parts.fonts = parts.load = parts.world = 1; }, 9000);   // never get stuck here

  /* ── a quick benchmark: median frame time of the first frames ── */
  var fts = [], lastT = 0;
  B.benchP = new Promise(function (res) { B._bench = res; });

  /* ── N talks fast ── */
  var li = 0, ci = 0, hold = 0, sayTimer = null;
  function talk() {
    if (ready) return;
    var line = TX.say[li % TX.say.length];
    if (ci <= line.length) { say.textContent = line.slice(0, ci); ci += 2; sayTimer = setTimeout(talk, 14); }
    else if (hold < 1) { hold = 1; sayTimer = setTimeout(talk, 1100); }
    else { hold = 0; ci = 0; li++; talk(); }
  }
  if (reduced) say.textContent = TX.say[0]; else talk();

  /* ── the cube ── */
  var rx = -28, ry = 38, vx = 0, vy = 0, ox = 0, oy = 0, oxT = 0, oyT = 0, sc = 1, drag = null, twists = 0, ac = null;
  function audio() {
    try { var AC = window.AudioContext || window.webkitAudioContext; if (!ac && AC) ac = new AC(); if (ac && ac.state === 'suspended') ac.resume(); } catch (e) { ac = null; }
  }
  // N's battle theme opens on the first eight primes: D E G B F A E G
  function primes() {
    if (!ac) return;
    var f = [293.66, 329.63, 392, 493.88, 698.46, 880, 1318.51, 1567.98], t = ac.currentTime + 0.03, out = ac.createGain();
    out.gain.value = 0.12; out.connect(ac.destination);
    f.forEach(function (hz, i) {
      var o = ac.createOscillator(), g = ac.createGain(), at = t + i * 0.09;
      o.type = 'triangle'; o.frequency.value = hz;
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(1, at + 0.012); g.gain.exponentialRampToValueAtTime(0.001, at + 0.6);
      o.connect(g); g.connect(out); o.start(at); o.stop(at + 0.65);
    });
  }
  function slide() {
    audio();
    twists++; lastTouch = performance.now();
    var dir = Math.random() < 0.5 ? 90 : -90;
    if (Math.random() < 0.5) oyT += dir; else oxT += dir;
    sc = 0.9;
    el.classList.remove('is-key');
    if (twists % 7 === 0) setTimeout(function () { el.classList.add('is-key'); primes(); clearTimeout(sayTimer); say.textContent = TX.key; }, 420);
  }
  cubeEl.addEventListener('pointerdown', function (e) {
    drag = { x: e.clientX, y: e.clientY, moved: 0 };
    try { cubeEl.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
    lastTouch = performance.now();
  });
  cubeEl.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.x = e.clientX; drag.y = e.clientY; drag.moved += Math.abs(dx) + Math.abs(dy);
    ry += dx * 0.6; rx -= dy * 0.6; vy = dx * 0.6; vx = -dy * 0.6;
    lastTouch = performance.now();
  });
  function up() { if (drag && drag.moved < 7) slide(); drag = null; }
  cubeEl.addEventListener('pointerup', up);
  cubeEl.addEventListener('pointercancel', function () { drag = null; });
  cubeEl.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); slide(); } });

  /* ── frame ── */
  function loop(now) {
    if (left) return;
    // progress (eased so the train glides instead of jumping)
    var target = 0.12 * parts.fonts + 0.28 * parts.load + 0.6 * parts.world;
    shown += (target - shown) * (reduced ? 1 : 0.07);
    if (target >= 1 && shown > 0.996) shown = 1;
    el.style.setProperty('--p', shown.toFixed(4));
    el.style.setProperty('--a', shown.toFixed(4));
    for (var i = 0; i < primesEl.length; i++) primesEl[i].classList.toggle('on', shown >= (i + 1) / 8 - 0.001);

    if (lastT && fts.length < 24) { fts.push(now - lastT); if (fts.length === 24) { var a = fts.slice().sort(function (x, y) { return x - y; }); B.ft = a[12]; B._bench(B.ft); } }
    lastT = now;

    if (!drag) {
      rx += vx; ry += vy; vx *= 0.92; vy *= 0.92;
      if (!reduced && Math.abs(vx) + Math.abs(vy) < 0.3) ry += 0.22;
    }
    ox += (oxT - ox) * 0.16; oy += (oyT - oy) * 0.16; sc += (1 - sc) * 0.12;
    bc.style.setProperty('--rx', (rx + ox).toFixed(2) + 'deg');
    bc.style.setProperty('--ry', (ry + oy).toFixed(2) + 'deg');
    bc.style.setProperty('--s', sc.toFixed(3));

    if (!ready && shown >= 1 && now - t0 >= MIN) onReady(now);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  setTimeout(function () { if (!B.ft && B._bench) B._bench(0); }, 1200);

  function onReady(now) {
    ready = true;
    clearTimeout(sayTimer);
    if (!el.classList.contains('is-key')) say.textContent = TX.ready;
    // still playing with the cube? then wait for them to come in
    if (now - lastTouch < 2500 || drag) { go.hidden = false; go.focus({ preventScroll: true }); }
    else setTimeout(leave, seen ? 0 : 500);
  }
  function leave() {
    if (left) return;
    left = true;
    el.classList.add('is-out');
    R.className = R.className.replace(/\s?booting/g, '');
    try { sessionStorage.setItem('booted', '1'); } catch (e) { /* ignore */ }
    B.out = true;
    window.dispatchEvent(new CustomEvent('boot:out'));
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 900);
  }
  go.addEventListener('click', leave);
  skip.addEventListener('click', leave);
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !left) leave(); });
})();
