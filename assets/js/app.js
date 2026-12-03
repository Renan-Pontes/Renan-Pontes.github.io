/* ============================================================================
   app.js — rendering, i18n, the N ↔ Zoroark illusion, and the terminal.
   Reads everything from data.js. No dependencies.
   ========================================================================== */
(function () {
  'use strict';

  const $  = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE_POINTER = window.matchMedia('(pointer: fine)').matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const pad2 = (n) => String(n).padStart(2, '0');

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function sstore(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }

  /* ══════════════════════════ language ══════════════════════════ */

  function detectLang() {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'pt' || q === 'en') return q;
    const saved = store('lang');
    if (saved === 'pt' || saved === 'en') return saved;
    return /^pt/i.test(navigator.language || 'pt') ? 'pt' : 'en';
  }
  let lang = detectLang();
  const t = (key) => (I18N[lang] && I18N[lang][key] !== undefined) ? I18N[lang][key] : (I18N.pt[key] !== undefined ? I18N.pt[key] : key);
  const L = (o) => (o && (o[lang] || o.pt || o.en)) || {};

  /* ══════════════════════════ icons ══════════════════════════ */

  const ICONS = {
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>',
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.75 15.02V8.98L15.5 12l-5.75 3.02Z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.6c.27 0 .53.04.77.12V9.77a5.7 5.7 0 0 0-.77-.05A5.68 5.68 0 1 0 15.54 15.4V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.24-1.48Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="m3.8 6.8 8.2 6.2 8.2-6.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    coffee: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Zm12 1h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5c0 1 1 1.2 1 2.2M12 3.5c0 1 1 1.2 1 2.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.66 15l-1.3 4.76 4.88-1.28A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-2.9.76.78-2.83-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.13-.55.12-.16.25-.64.8-.78.96-.14.17-.29.19-.53.06a6.7 6.7 0 0 1-1.98-1.22 7.4 7.4 0 0 1-1.37-1.7c-.14-.25 0-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.31 2.74 2.74 0 0 0-.86 2.04 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.18 3.7c.58.25 1.04.4 1.4.51.58.19 1.12.16 1.54.1.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.06-.1-.22-.17-.47-.29Z"/></svg>',
    ext: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><rect x="4.5" y="11" width="15" height="9.5" rx="2.2" fill="currentColor"/></svg>',
    repo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H19v16H7.5A2.5 2.5 0 0 0 5 20.5v-16ZM5 20.5A2.5 2.5 0 0 0 7.5 23H19v-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  ICONS.ghSmall = '<svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><path fill="currentColor" d="M8 0a8 8 0 0 0-2.5 15.6c.4.1.5-.2.5-.4v-1.4c-2 .4-2.5-.5-2.7-1 0-.1-.5-.9-.9-1.1-.3-.2-.7-.6 0-.6.6 0 1 .6 1.2.9.7 1.2 1.9.9 2.4.7.1-.5.3-.9.5-1.1-1.8-.2-3.7-.9-3.7-4 0-.9.3-1.6.8-2.2 0-.2-.3-1 .1-2.1 0 0 .7-.2 2.2.8a7.4 7.4 0 0 1 4 0c1.5-1 2.2-.8 2.2-.8.4 1.1.2 1.9.1 2.1.5.6.8 1.3.8 2.2 0 3.1-1.9 3.8-3.7 4 .3.3.6.8.6 1.6v2.2c0 .2.1.5.5.4A8 8 0 0 0 8 0Z"/></svg>';

  /* Line icons for specialties and Request.Coffee pillars (24×24, stroke = currentColor). */
  const GLYPHS = {
    crosshair: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.2"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/><path d="M7.2 10.5h1.6l1.2-2.2 1.6 4.4 1.2-2.2h1"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3Z"/>',
    code: '<path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4M13.2 5.5l-2.4 13"/>',
    bug: '<rect x="7.5" y="8" width="9" height="12" rx="4.5"/><path d="M12 8v12M9 5.5l1.2 2M15 5.5l-1.2 2M4 11h3.5M16.5 11H20M4 16h3.5M16.5 16H20"/>',
    flag: '<path d="M5.5 21V3.5"/><path d="M5.5 4h11.5l-2.2 4 2.2 4H5.5"/>',
    terminal: '<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="m7 9.5 3 2.5-3 2.5M12.5 15h4.5"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m8.8 12 2.2 2.2 4.4-4.4"/>',
    users: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3 19.5c.6-3.2 3-5 6-5s5.4 1.8 6 5"/><circle cx="17" cy="9.5" r="2.4"/><path d="M16.5 14.6c2.4.2 4 1.7 4.5 4.4"/>',
    cap: '<path d="M2.5 9.5 12 5l9.5 4.5L12 14 2.5 9.5Z"/><path d="M6.5 11.5v4.2c1.6 1.5 3.4 2.3 5.5 2.3s3.9-.8 5.5-2.3v-4.2M21.5 9.5v5"/>'
  };
  const glyph = (k, hue, cls) => `<span class="glyph ${cls || ''}" style="--hue:${hue}" aria-hidden="true"><svg viewBox="0 0 24 24">${GLYPHS[k] || GLYPHS.shield}</svg></span>`;

  /* ══════════════════════════ the two forms ══════════════════════════
     body[data-theme] is the current form; [data-flip] sections always show
     the other one, so scrolling alternates between N and Zoroark. */

  const OTHER = { n: 'zoroark', zoroark: 'n' };
  const FORM_NAME = { n: 'N', zoroark: 'Zoroark' };
  let form = 'zoroark';

  function paintForm() {
    document.body.dataset.theme = form;
    $$('[data-flip]').forEach(s => { s.dataset.theme = OTHER[form]; });
    const ghost = $('#hero-ghost');
    if (ghost) ghost.dataset.theme = OTHER[form];
    $$('[data-form]').forEach(el => { el.textContent = FORM_NAME[el.closest('#hero-ghost') ? OTHER[form] : form]; });
    const btn = $('#illusion');
    if (btn) {
      btn.setAttribute('aria-pressed', String(form === 'zoroark'));
      btn.setAttribute('aria-label', t('illusion.aria').replace('{to}', FORM_NAME[OTHER[form]]));
      $('#illusion-label').textContent = t('illusion.label');
    }
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = form === 'n' ? '#f2f5ef' : '#0f0c11';
  }

  /* Swap with a circular reveal from (x, y) when the browser supports View Transitions. */
  function swapForm(next, x, y, quiet) {
    if (next === form) return;
    const apply = () => { form = next; paintForm(); };
    store('form', next);
    const root = document.documentElement;
    if (document.startViewTransition && !REDUCED) {
      root.style.setProperty('--vx', (x == null ? window.innerWidth / 2 : x) + 'px');
      root.style.setProperty('--vy', (y == null ? window.innerHeight / 3 : y) + 'px');
      root.classList.add('is-swapping');
      const vt = document.startViewTransition(apply);
      vt.finished.finally(() => root.classList.remove('is-swapping'));
    } else apply();
    if (!REDUCED) {
      document.body.classList.remove('glitch'); void document.body.offsetWidth; document.body.classList.add('glitch');
      setTimeout(() => document.body.classList.remove('glitch'), 600);
      $$('#hero-stage .hero__line').forEach(l => scramble(l, l.dataset.scramble, 650));
    }
    if (!quiet) toast(t(next === 'n' ? 'illusion.toN' : 'illusion.toZ'));
  }

  function initForms() {
    const saved = store('form');
    const firstVisit = !saved && !sstore('seen');
    sstore('seen', '1');
    form = saved === 'n' || saved === 'zoroark' ? saved : 'zoroark';
    // first visit: start as N, then the illusion breaks into Zoroark
    if (firstVisit && !REDUCED && !location.hash) {
      form = 'n'; paintForm();
      setTimeout(() => {
        const r = $('.portrait').getBoundingClientRect();
        swapForm('zoroark', r.left + r.width / 2, r.top + r.height / 2, true);
        toast(t('illusion.break'));
        store('form', 'zoroark');
      }, 1700);
    } else paintForm();
    // touch screens have no lens: tapping the portrait flips the form instead
    if (!FINE_POINTER) $('#hero-stage .portrait').addEventListener('click', (e) => swapForm(OTHER[form], e.clientX, e.clientY));
    $('#illusion').addEventListener('click', (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      swapForm(OTHER[form], r.left + r.width / 2, r.top + r.height / 2);
    });
  }

  /* ── hero lens: a clone of the hero in the other form, shown inside a circle ── */
  function initLens() {
    const hero = $('#top'), stage = $('#hero-stage'), ghost = $('#hero-ghost');
    if (!FINE_POINTER || REDUCED || !ghost) return;
    const clone = stage.cloneNode(true);
    clone.removeAttribute('id');
    $$('.hero__line', clone).forEach(l => { l.textContent = l.dataset.scramble; });
    $$('[id]', clone).forEach(el => el.removeAttribute('id'));
    $$('a,button,input', clone).forEach(el => el.setAttribute('tabindex', '-1'));
    ghost.innerHTML = '<div class="bg-local"></div>';
    ghost.appendChild(clone);
    const ring = document.createElement('div');
    ring.className = 'lens-ring';
    hero.appendChild(ring);
    paintForm();

    const live = { typed: $('[data-typed]', stage), clock: $('[data-clock]', stage) };
    const ghostTyped = $('[data-typed]', clone), ghostClock = $('[data-clock]', clone);
    let x = 0, y = 0, cx = 0, cy = 0, r = 0, tr = 0, raf = null;
    function loop() {
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; r += (tr - r) * 0.15;
      [ghost, ring].forEach(el => { el.style.setProperty('--lx', cx + 'px'); el.style.setProperty('--ly', cy + 'px'); el.style.setProperty('--lr', r.toFixed(1) + 'px'); });
      ring.style.setProperty('--lo', r > 4 ? 1 : 0);
      ghostTyped.textContent = live.typed.textContent;
      ghostClock.textContent = live.clock.textContent;
      raf = (Math.abs(tr - r) > 0.5 || Math.abs(x - cx) > 0.5 || Math.abs(y - cy) > 0.5) ? requestAnimationFrame(loop) : null;
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    hero.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const b = hero.getBoundingClientRect();
      x = e.clientX - b.left; y = e.clientY - b.top;
      if (tr === 0) { cx = x; cy = y; }
      // bigger lens over the portrait, where the illusion is the point
      tr = e.target.closest('.portrait') ? 190 : 120;
      kick();
    });
    hero.addEventListener('pointerleave', () => { tr = 0; kick(); });
  }

  /* ══════════════════════════ generated cover art ══════════════════════════ */

  const ART = {
    radar: () => `<div class="art art--radar"><span class="ring"></span><span class="ring"></span><span class="ring"></span><span class="sweep"></span>
      <i class="blip" style="--x:64%;--y:32%;--d:0s"></i><i class="blip" style="--x:34%;--y:62%;--d:1.1s"></i><i class="blip" style="--x:72%;--y:70%;--d:2.2s"></i></div>`,
    wave: () => `<div class="art art--wave"><svg viewBox="0 0 200 90" preserveAspectRatio="none" aria-hidden="true">
      <path class="w w1" d="M0 45 Q 12.5 5 25 45 T 50 45 T 75 45 T 100 45 T 125 45 T 150 45 T 175 45 T 200 45 T 225 45 T 250 45 T 275 45 T 300 45"/>
      <path class="w w2" d="M0 45 Q 16 78 32 45 T 64 45 T 96 45 T 128 45 T 160 45 T 192 45 T 224 45 T 256 45 T 288 45 T 320 45"/>
      <path class="w w3" d="M0 45 Q 8 22 16 45 T 32 45 T 48 45 T 64 45 T 80 45 T 96 45 T 112 45 T 128 45 T 144 45 T 160 45 T 176 45 T 192 45 T 208 45 T 224 45 T 240 45 T 256 45 T 272 45 T 288 45 T 304 45"/>
      </svg><span class="scanline"></span></div>`,
    graph: () => {
      const nodes = [[22,30],[52,18],[78,34],[38,58],[68,68],[16,74],[88,60]];
      const edges = [[0,1],[1,2],[0,3],[3,4],[2,4],[3,5],[4,6],[2,6]];
      const e = edges.map((p, i) => `<line class="e" x1="${nodes[p[0]][0]}" y1="${nodes[p[0]][1]}" x2="${nodes[p[1]][0]}" y2="${nodes[p[1]][1]}" style="--d:${i * 0.18}s"/>`).join('');
      const n = nodes.map((p, i) => `<circle class="n" cx="${p[0]}" cy="${p[1]}" r="${i === 0 ? 3.6 : 2.4}" style="--d:${i * 0.22}s"/>`).join('');
      return `<div class="art art--graph"><svg viewBox="0 0 100 90" aria-hidden="true">${e}${n}</svg></div>`;
    },
    grid: () => { let c = ''; for (let i = 0; i < 32; i++) c += `<i style="--d:${(i % 8) * 0.09 + Math.floor(i / 8) * 0.13}s"></i>`; return `<div class="art art--grid">${c}</div>`; },
    flow: () => `<div class="art art--flow"><svg viewBox="0 0 200 90" aria-hidden="true">
      <path class="track" d="M4 70 C 50 70, 46 20, 100 20 S 150 70, 196 70"/>
      <circle class="pkt" r="3.2"><animateMotion dur="3.2s" repeatCount="indefinite" path="M4 70 C 50 70, 46 20, 100 20 S 150 70, 196 70"/></circle>
      <circle class="pkt" r="2.4"><animateMotion dur="3.2s" begin="-1.1s" repeatCount="indefinite" path="M4 70 C 50 70, 46 20, 100 20 S 150 70, 196 70"/></circle></svg></div>`,
    stack: () => `<div class="art art--stack"><i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i><i style="--i:3"></i></div>`,
    shield: () => `<div class="art art--shield"><svg viewBox="0 0 100 90" aria-hidden="true">
      <path class="sh" d="M50 10 L80 22 V46 C80 64 66 74 50 80 C34 74 20 64 20 46 V22 Z"/><path class="tick" d="M38 46 l9 9 17-19"/></svg><span class="scanline"></span></div>`,
    terminal: () => { const w = [70, 44, 86, 32, 62, 50]; return `<div class="art art--terminal">${w.map((x, i) => `<i style="--w:${x}%;--d:${i * 0.16}s"></i>`).join('')}<span class="cursor"></span></div>`; }
  };
  const artHTML = (p, eager) => p.image
    ? `<div class="art art--img"><img src="${p.image}" alt=""${eager ? '' : ' loading="lazy"'} decoding="async"></div>`
    : (ART[p.art] || ART.grid)();

  /* ══════════════════════════ dates ══════════════════════════ */

  const MONTHS = {
    pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  };
  const ym = (s) => { const [y, m] = s.split('-').map(Number); return { y, m }; };
  const fmtYM = (s) => { const { y, m } = ym(s); return `${MONTHS[lang][m - 1]} ${y}`; };
  function monthsBetween(start, end) {
    const a = ym(start), now = new Date();
    const b = end ? ym(end) : { y: now.getFullYear(), m: now.getMonth() + 1 };
    return (b.y - a.y) * 12 + (b.m - a.m) + 1;
  }
  function fmtDuration(n) {
    const y = Math.floor(n / 12), m = n % 12, parts = [];
    if (lang === 'pt') { if (y) parts.push(`${y} ${y > 1 ? 'anos' : 'ano'}`); if (m) parts.push(`${m} ${m > 1 ? 'meses' : 'mês'}`); }
    else { if (y) parts.push(`${y} ${y > 1 ? 'yrs' : 'yr'}`); if (m) parts.push(`${m} ${m > 1 ? 'mos' : 'mo'}`); }
    return parts.join(' ');
  }

  /* ══════════════════════════ renderers ══════════════════════════ */

  function renderSocial() {
    const html = SOCIAL.map(s => `<li><a href="${s.url}" ${s.url.startsWith('mailto') ? '' : 'target="_blank" rel="noopener"'} aria-label="${esc(s.label)}" title="${esc(s.label)}">${ICONS[s.id] || ''}</a></li>`).join('');
    $$('[data-social]').forEach(ul => { ul.innerHTML = html; });
  }

  function renderSpecialties() {
    $('#spec').innerHTML = SPECIALTIES.map((s) => {
      const c = L(s);
      return `<li class="spec__item card reveal">${glyph(s.icon)}<h3>${c.t}</h3><p>${c.d}</p></li>`;
    }).join('');
  }

  function renderVenture() {
    $('#pillars').innerHTML = VENTURE.pillars.map(p => {
      const c = L(p);
      return `<li class="pillar">${glyph(p.icon)}<h4 class="pillar__t">${c.t}</h4><p class="pillar__d">${c.d}</p><span class="pillar__tag">${c.tag}</span></li>`;
    }).join('');
    $('#events').innerHTML = VENTURE.events.slice().reverse().map(e => {
      const c = L(e), d = new Date(e.date + 'T12:00:00');
      const inner = `<strong>${c.t}</strong><p>${c.d}</p>`;
      return `<li class="ev"><time class="ev__date" datetime="${e.date}"><b>${pad2(d.getDate())}</b><span>${MONTHS[lang][d.getMonth()]} ${String(d.getFullYear()).slice(2)}</span></time>
        <div>${e.url ? `<a href="${e.url}" target="_blank" rel="noopener">${inner}</a>` : inner}</div></li>`;
    }).join('');
    $('#venture-social').innerHTML = VENTURE.socials.map(s => `<li><a href="${s.url}" target="_blank" rel="noopener">${ICONS[s.id] ? ICONS[s.id].replace('<svg', '<svg width="13" height="13"') : ''}<span>${esc(s.label)}</span></a></li>`).join('');
  }

  function renderTimeline() {
    $('#timeline').innerHTML = EXPERIENCE.map((x) => {
      const c = L(x), now = !x.end;
      const period = `${fmtYM(x.start)} — ${now ? t('journey.present') : fmtYM(x.end)}`;
      const company = x.url ? `<a href="${x.url}" target="_blank" rel="noopener">${x.company}</a>` : x.company;
      return `<li class="tl reveal${now ? ' tl--now' : ''}"><span class="tl__node" aria-hidden="true"></span>
        <article class="tl__card card">
          <header class="tl__head"><span>${period}</span><span class="tl__dur">${fmtDuration(monthsBetween(x.start, x.end))}</span>${now ? `<span class="tl__now">${t('journey.now')}</span>` : ''}</header>
          <h3 class="tl__role">${c.role}</h3>
          <p class="tl__co">${company} · <span>${c.place}</span></p>
          <p class="tl__sum">${c.summary}</p>
          <ul class="tl__pts">${c.points.map(p => `<li>${p}</li>`).join('')}</ul>
          <ul class="tags">${x.tags.map(g => `<li>${g}</li>`).join('')}</ul>
        </article></li>`;
    }).join('');
  }

  /* ── projects: cards or list (the list has the cursor preview) ── */

  let filter = 'all', view = store('view') === 'list' ? 'list' : 'cards';

  function badgesHTML(p) {
    const b = [];
    if (p.private) b.push(`<span class="badge badge--lock">${ICONS.lock}${t('card.private')}</span>`);
    else {
      if (p.live) b.push(`<a class="badge badge--live" href="${p.live}" target="_blank" rel="noopener"><i class="badge__dot"></i>${t('card.live')}</a>`);
      if (p.repo) b.push(`<a class="badge" href="https://github.com/${SITE.github}/${p.repo}" target="_blank" rel="noopener">${ICONS.ghSmall}${t('card.source')}</a>`);
    }
    return `<span class="badges">${b.join('')}</span>`;
  }
  const sortedProjects = () => PROJECTS.map((p, i) => ({ p, i })).sort((a, b) => (b.p.featured ? 1 : 0) - (a.p.featured ? 1 : 0) || a.i - b.i).map(x => x.p);

  function renderGrid() {
    const grid = $('#grid');
    grid.dataset.view = view;
    $$('.view').forEach(b => { const on = b.dataset.view === view; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on); });
    const list = sortedProjects().filter(p => filter === 'all' || p.cat === filter);
    grid.innerHTML = list.map((p, i) => {
      const c = L(p);
      return view === 'cards'
        ? `<article class="pcard card${p.featured ? ' pcard--feat' : ''}" style="--i:${i}" data-id="${p.id}" tabindex="0" role="button" aria-label="${esc(c.title)}">
            <div class="pcard__art">${artHTML(p)}</div>
            <div class="pcard__body"><div class="pcard__top"><span class="kicker">${c.kicker}</span>${badgesHTML(p)}</div>
              <h3 class="pcard__title">${c.title}</h3><p class="pcard__desc">${c.desc}</p>
              <ul class="tags">${p.tags.map(x => `<li>${x}</li>`).join('')}</ul></div></article>`
        : `<div class="prow card" style="--i:${i}" data-id="${p.id}" tabindex="0" role="button" aria-label="${esc(c.title)}">
            <span class="prow__n">${pad2(i + 1)}</span>
            <div><h3 class="prow__title">${c.title}</h3><span class="kicker">${c.kicker}</span></div>
            <span class="prow__tags">${p.tags.join(' · ')}</span>${badgesHTML(p)}<span class="prow__go" aria-hidden="true">→</span></div>`;
    }).join('');
    const items = () => $$('.pcard,.prow', grid);
    if (REDUCED || grid.dataset.seen) requestAnimationFrame(() => items().forEach(el => el.classList.add('is-in')));
    else gridIO.observe(grid);
  }
  const gridIO = 'IntersectionObserver' in window ? new IntersectionObserver((es) => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.dataset.seen = '1';
      $$('.pcard,.prow', e.target).forEach(el => el.classList.add('is-in'));
      gridIO.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -10% 0px' }) : { observe: (g) => $$('.pcard,.prow', g).forEach(el => el.classList.add('is-in')), unobserve() {} };

  function renderChipCounts() {
    $$('.chip').forEach(chip => {
      const f = chip.dataset.filter;
      $('.chip__n', chip).textContent = f === 'all' ? PROJECTS.length : PROJECTS.filter(p => p.cat === f).length;
    });
  }

  function initPeek() {
    const peek = $('#peek'), inner = $('#peek-in'), grid = $('#grid');
    if (!FINE_POINTER || !peek) return;
    let cur = null, x = 0, y = 0, px = 0, py = 0, raf = null;
    function loop() {
      const dx = x - px;
      px += dx * 0.16; py += (y - py) * 0.16;
      peek.style.left = px + 'px'; peek.style.top = py + 'px';
      peek.style.setProperty('--rot', clamp(dx * 0.06, -8, 8).toFixed(2) + 'deg');
      raf = (cur || Math.abs(dx) > 0.5) ? requestAnimationFrame(loop) : null;
    }
    grid.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || view !== 'list') return;
      x = e.clientX + 190; y = e.clientY;
      if (x + 170 > window.innerWidth) x = e.clientX - 190;
      const row = e.target.closest('.prow'), id = row && row.dataset.id;
      if (id !== cur) {
        cur = id;
        if (id) { inner.innerHTML = artHTML(PROJECTS.find(q => q.id === id), true); if (!peek.classList.contains('is-on')) { px = x; py = y; } }
        peek.classList.toggle('is-on', !!id);
      }
      if (!raf) raf = requestAnimationFrame(loop);
    });
    const hide = () => { cur = null; peek.classList.remove('is-on'); };
    grid.addEventListener('pointerleave', hide);
    window.addEventListener('scroll', () => { if (cur) hide(); }, { passive: true });
  }

  /* ── modal ── */

  const modal = $('#modal');
  function openProject(id) {
    const p = PROJECTS.find(x => x.id === id);
    if (!p || !modal) return;
    const c = L(p), actions = [];
    if (p.live) actions.push(`<a class="btn btn--primary btn--sm" href="${p.live}" target="_blank" rel="noopener"><span>${t('card.live')}</span> <i>↗</i></a>`);
    if (p.repo) actions.push(`<a class="btn btn--ghost btn--sm" href="https://github.com/${SITE.github}/${p.repo}" target="_blank" rel="noopener">${ICONS.ghSmall}<span>${t('card.source')}</span></a>`);
    $('#modal-content').innerHTML = `
      <div class="modal__art">${artHTML(p, true)}</div>
      <div class="modal__body">
        <div class="pcard__top"><span class="kicker">${c.kicker}</span>${badgesHTML(p)}</div>
        <h3 id="modal-title">${c.title}</h3>
        <p class="modal__desc">${c.desc}</p>
        <h4>${t('modal.highlights')}</h4><ul class="modal__pts">${c.points.map(x => `<li>${x}</li>`).join('')}</ul>
        <h4>${t('modal.stack')}</h4><ul class="tags">${p.tags.map(x => `<li>${x}</li>`).join('')}</ul>
        ${p.private ? `<p class="modal__note">${ICONS.lock}<span>${t('modal.confidential')}</span></p>` : ''}
        ${actions.length ? `<div class="modal__actions">${actions.join('')}</div>` : ''}
      </div>`;
    if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
    document.documentElement.style.overflow = 'hidden';
    if (history.replaceState) history.replaceState(null, '', '#p/' + id);
  }
  function closeModal() { if (modal.open && typeof modal.close === 'function') modal.close(); else modal.removeAttribute('open'); }
  if (modal) {
    modal.addEventListener('close', () => {
      document.documentElement.style.overflow = '';
      if (location.hash.startsWith('#p/') && history.replaceState) history.replaceState(null, '', location.pathname + location.search + '#projects');
    });
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    $('#modal-close').addEventListener('click', closeModal);
  }

  /* ── stack / education / writing / offline / contact ── */

  function renderStack() {
    $('#stack').innerHTML = STACK.map(g => `
      <div class="stack__group card reveal"><h3 class="h3">${t('skills.' + g.key)}</h3>
        <ul class="icons">${g.icons.map(([id, name]) => `<li class="ico"><img src="assets/icons/${id}.svg" alt="" width="40" height="40" loading="lazy"><span>${name}</span></li>`).join('')}</ul></div>`).join('');
    $('#tools').innerHTML = TOOLS.map(x => `<li>${x}</li>`).join('');
    $('#assess').innerHTML = ASSESSMENTS.map(x => `<b>${ICONS.check}${x}</b>`).join('') + `<span>${t('skills.assess')}</span>`;
  }

  function renderEducation() {
    $('#edu').innerHTML = EDUCATION.map((e) => {
      const c = L(e), years = e.start === e.end ? e.start : `${e.start} – ${e.end}`;
      return `<li class="edu__item card reveal"><div class="edu__top"><span>${years}</span>${e.current ? `<span class="edu__now">${t('edu.current')}</span>` : ''}</div>
        <h3>${c.degree}</h3><p class="edu__school">${e.school}</p><p class="edu__note">${c.note}</p></li>`;
    }).join('');
    $('#langs').innerHTML = LANGUAGES.map(l => { const c = L(l); return `<li><div class="lang-row"><b>${c.n}</b><span>${c.l}</span></div><span class="bar"><i style="--w:${l.level}%"></i></span></li>`; }).join('');
  }

  function renderPosts() {
    const url = 'https://www.linkedin.com/in/repontes/recent-activity/all/';
    $('#posts').innerHTML = POSTS.map((p) => {
      const c = L(p);
      return `<article class="post card reveal"><span class="post__q" aria-hidden="true">”</span>
        <h3>${esc(c.t)}</h3><p>${c.d}</p>
        <ul class="post__tags">${c.tags.map(x => `<li>#${x.split(/\s+/).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('')}</li>`).join('')}</ul>
        <a class="post__link" href="${url}" target="_blank" rel="noopener">${t('writing.read')} ↗</a></article>`;
    }).join('');
  }

  function renderHobbies() {
    $('#hobbies').innerHTML = HOBBIES.map(h => `<li class="hobby card reveal"><span class="hobby__e" aria-hidden="true">${h.e}</span><span class="hobby__t">${esc(h[lang] || h.pt)}</span></li>`).join('');
  }

  function renderContact() {
    $('#contact-links').innerHTML = SOCIAL.filter(s => s.id !== 'mail').map(s =>
      `<li><a class="lcard" href="${s.url}" target="_blank" rel="noopener"><span class="lcard__ico">${ICONS[s.id] || ''}</span><span><span class="lcard__k">${esc(s.label)}</span><span class="lcard__v">${esc(s.handle)}</span></span></a></li>`).join('');
    const sel = $('#form-topic'), keep = sel.selectedIndex;
    sel.innerHTML = t('form.topics').map(x => `<option>${esc(x)}</option>`).join('');
    if (keep > 0) sel.selectedIndex = keep;
  }

  /* ══════════════════════════ GitHub (live, cached, with fallback) ══════════════════════════ */

  const LANG_COLORS = { TypeScript: '#3178c6', JavaScript: '#f1e05a', Python: '#3572A5', HTML: '#e34c26', CSS: '#663399', Go: '#00ADD8', C: '#9e9e9e', Shell: '#89e051' };
  let ghData = null;
  function relTime(iso) {
    const diff = (new Date(iso) - Date.now()) / 1000;
    const rtf = new Intl.RelativeTimeFormat(lang === 'pt' ? 'pt-BR' : 'en', { numeric: 'auto' });
    const steps = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
    for (const [u, s] of steps) if (Math.abs(diff) >= s || u === 'minute') return rtf.format(Math.round(diff / s), u);
    return '';
  }
  function renderRepos() {
    const curated = (name) => { const f = GITHUB_FALLBACK.find(x => x.name === name); return f ? (f.desc[lang] || f.desc.pt) : ''; };
    const list = ghData && ghData.repos && ghData.repos.length ? ghData.repos : GITHUB_FALLBACK.map(f => ({ name: f.name, language: f.lang, description: '', pushed_at: null }));
    $('#gh-repos').innerHTML = list.map(r => {
      const desc = curated(r.name) || r.description || '';
      return `<li><a class="repo" href="https://github.com/${SITE.github}/${r.name}" target="_blank" rel="noopener">
        <span class="repo__name">${esc(r.name)}</span>${desc ? `<p class="repo__desc">${esc(desc)}</p>` : ''}
        <span class="repo__meta"><i class="lang-dot" style="--c:${LANG_COLORS[r.language] || 'var(--acc)'}"></i>${r.language || '—'}${r.pushed_at ? ` · ${relTime(r.pushed_at)}` : ''}</span></a></li>`;
    }).join('');
  }
  function loadGitHub() {
    $('#gh-repos').innerHTML = '<li class="repo--skel"></li>'.repeat(4);
    const KEY = 'gh-cache-v2';
    try { const c = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (c && Date.now() - c.at < 30 * 60 * 1000) { ghData = c; applyGitHub(); return; } } catch (e) { /* ignore */ }
    const api = 'https://api.github.com/users/' + SITE.github;
    Promise.all([fetch(api).then(r => r.ok ? r.json() : Promise.reject(r.status)), fetch(api + '/repos?per_page=100&sort=pushed').then(r => r.ok ? r.json() : Promise.reject(r.status))])
      .then(([u, repos]) => {
        const skip = new Set([SITE.github, SITE.github + '.github.io']);
        ghData = { at: Date.now(), user: { public_repos: u.public_repos, followers: u.followers, created_at: u.created_at },
          repos: repos.filter(r => !r.fork && !r.archived && !skip.has(r.name) && (r.description || GITHUB_FALLBACK.some(f => f.name === r.name)))
            .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at)).slice(0, 6)
            .map(r => ({ name: r.name, language: r.language, description: r.description, pushed_at: r.pushed_at })) };
        try { sessionStorage.setItem(KEY, JSON.stringify(ghData)); } catch (e) { /* ignore */ }
        applyGitHub();
      }).catch(() => { ghData = null; renderRepos(); });
  }
  function applyGitHub() {
    if (ghData && ghData.user) {
      $('#gh-repos-n').textContent = ghData.user.public_repos;
      $('#gh-followers').textContent = ghData.user.followers;
      $('#gh-since').textContent = new Date(ghData.user.created_at).getFullYear();
    }
    renderRepos();
  }

  /* ══════════════════════════ i18n ══════════════════════════ */

  function applyLang() {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = t('meta.title');
    $$('[data-i18n]').forEach(el => { if (el.closest('#hero-ghost')) return; const v = t(el.dataset.i18n); if (typeof v === 'string') el.innerHTML = v; });
    $$('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    $$('[data-cv]').forEach(a => { a.href = SITE.cv[lang]; });
    $$('.lang__btn').forEach(b => { const on = b.dataset.lang === lang; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on); });
    const av = $('.portrait__img'); if (av) av.alt = lang === 'pt' ? 'Foto de Renan Pontes' : 'Photo of Renan Pontes';
    if (!FINE_POINTER) { const cap = $('#hero-stage .portrait__cap'); if (cap) cap.textContent = t('hero.lensHintTouch'); }
    renderSpecialties(); renderVenture(); renderTimeline(); renderGrid(); renderStack();
    renderEducation(); renderPosts(); renderHobbies(); renderContact();
    if (ghData !== undefined) renderRepos();
    syncGhostText();
    paintForm();
    startTyping();
    termOnLang();
    observeReveals();
    store('lang', lang);
  }
  // the hero clone is static: copy translated text into it after a language change
  function syncGhostText() {
    const ghost = $('#hero-ghost'), stage = $('#hero-stage');
    if (!ghost || !ghost.firstElementChild) return;
    const a = $$('[data-i18n]', stage), b = $$('[data-i18n]', ghost);
    a.forEach((el, i) => { if (b[i]) b[i].innerHTML = el.innerHTML; });
  }

  /* ══════════════════════════ text motion ══════════════════════════ */

  const CHARS = '!<>-_\\/[]{}—=+*^?#01';
  function scramble(el, text, duration) {
    if (REDUCED) { el.textContent = text; return; }
    const token = (el._scr = (el._scr || 0) + 1);
    const total = duration || 900, start = performance.now();
    const seeds = text.split('').map((_, i) => (i / text.length) * 0.55 + Math.random() * 0.2);
    (function frame(now) {
      if (el._scr !== token) return;
      const p = Math.min(1, (now - start) / total);
      el.textContent = text.split('').map((ch, i) => (ch === ' ' || p >= seeds[i] + 0.28) ? ch : p < seeds[i] ? ' ' : CHARS[(Math.random() * CHARS.length) | 0]).join('');
      if (p < 1) requestAnimationFrame(frame); else { el.textContent = text; el._scr = 0; }
    })(start);
  }

  let typeTimer = null;
  function startTyping() {
    const el = $('#hero-stage [data-typed]');
    if (!el) return;
    clearTimeout(typeTimer);
    const roles = t('hero.roles');
    if (REDUCED) { el.textContent = roles[0]; return; }
    let ri = 0, ci = 0, deleting = false;
    (function tick() {
      const word = roles[ri % roles.length];
      ci += deleting ? -1 : 1;
      el.textContent = word.slice(0, ci);
      let wait = deleting ? 26 : 52;
      if (!deleting && ci === word.length) { wait = 1900; deleting = true; }
      else if (deleting && ci === 0) { deleting = false; ri++; wait = 300; }
      typeTimer = setTimeout(tick, wait);
    })();
  }

  /* ══════════════════════════ scroll ══════════════════════════ */

  let io;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) { $$('.reveal').forEach(el => el.classList.add('is-in')); return; }
    if (!io) io = new IntersectionObserver((entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    $$('.reveal:not(.is-in)').forEach(el => { if (!el.closest('#hero-ghost')) io.observe(el); });
  }

  function initScroll() {
    const nav = $('#nav'), bar = $('.progress span'), tl = $('#timeline');
    let ticking = false, lastY = window.scrollY;
    function update() {
      ticking = false;
      const y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight, dy = y - lastY;
      lastY = y;
      nav.classList.toggle('is-stuck', y > 24);
      if (!nav.classList.contains('is-open')) nav.classList.toggle('is-hidden', dy > 4 && y > 500 ? true : dy < -4 ? false : nav.classList.contains('is-hidden'));
      bar.style.setProperty('--p', h > 0 ? (y / h).toFixed(4) : 0);
      if (tl) { const r = tl.getBoundingClientRect(); tl.style.setProperty('--tl', clamp((window.innerHeight * 0.6 - r.top) / r.height, 0, 1).toFixed(3)); }
    }
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
    if ('IntersectionObserver' in window) {
      const links = $$('.nav__links a'), map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
      const spy = new IntersectionObserver((es) => es.forEach(e => {
        if (!e.isIntersecting) return;
        links.forEach(a => a.classList.remove('is-active'));
        const a = map.get(e.target.id); if (a) a.classList.add('is-active');
      }), { rootMargin: '-45% 0px -50% 0px' });
      $$('main section[id]').forEach(s => spy.observe(s));
    }
  }

  function initClock() {
    let fmt;
    try { fmt = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', hour12: false }); } catch (e) { fmt = null; }
    const tick = () => { const v = fmt ? fmt.format(new Date()) : new Date().toTimeString().slice(0, 5); $$('[data-clock]').forEach(el => { el.textContent = v; }); };
    tick(); setInterval(tick, 15000);
  }

  /* Zoroark's mane: tapered strands fanning out from behind the portrait (original drawing). */
  function buildMane() {
    const g = $('.mane');
    if (!g) return;
    const P = (r, deg) => { const a = deg * Math.PI / 180; return [(100 + r * Math.cos(a)).toFixed(1), (100 + r * Math.sin(a)).toFixed(1)]; };
    const strand = (deg, len, bend, w, cls, d) => {
      const r0 = 60, r1 = r0 + len;
      const b1 = P(r0, deg - w), b2 = P(r0, deg + w), tip = P(r1, deg + bend);
      const c1 = P(r0 + len * 0.55, deg - w * 0.4 + bend * 0.35), c2 = P(r0 + len * 0.5, deg + w * 0.9 + bend * 0.6);
      return `<path class="${cls}" style="--d:${d}s;--sw:${bend > 0 ? 2 : -2}deg" d="M${b1} Q${c1} ${tip} Q${c2} ${b2} Z"/>`;
    };
    let h = '';
    // back layer (darker, longer), then front layer
    [[-150, 36, -16], [-122, 44, -14], [-96, 40, -6], [-70, 46, 12], [-44, 38, 16], [-20, 30, 18]].forEach(([a, l, b], i) => { h += strand(a, l + 8, b, 11, 'deep', -i * .4); });
    [[-160, 26, -18], [-135, 34, -14], [-110, 30, -8], [-84, 36, 6], [-58, 32, 12], [-32, 26, 16]].forEach(([a, l, b], i) => { h += strand(a, l, b, 9, '', -i * .5 - .2); });
    // the long tail sweeping down the right side
    h += strand(18, 52, 26, 10, 'deep', -1.1) + strand(30, 40, 30, 8, '', -1.6);
    g.innerHTML = h;
  }

  /* N's hair in the wind: tapered lime strands streaming right from behind the portrait */
  function buildHair() {
    const g = $('.hair');
    if (!g) return;
    let h = '';
    [[70, 40, 0], [92, 34, -1.2], [118, 46, -2.1], [140, 30, -.6], [162, 38, -3]].forEach(([y, w, d], i) => {
      const x0 = 60, x1 = 290, dy = (i % 2 ? 1 : -1) * 18;
      h += `<path style="--d:${d}s" d="M${x0} ${y} C ${x0 + 70} ${y - w * .6 + dy}, ${x0 + 140} ${y + w * .5}, ${x1} ${y + dy - 10}
        C ${x0 + 150} ${y + w * .9}, ${x0 + 80} ${y + w * .2 + dy}, ${x0} ${y + w * .35} Z"/>`;
    });
    g.innerHTML = h;
  }

  /* hero ground: a night meadow with blue flowers (Zorua) or a cloud bank (N) */
  function buildGround() {
    const night = $('.ground--night'), sky = $('.ground--sky');
    if (!night) return;
    let blades = 'M0 200 L0 150', flowers = '';
    for (let x = 0; x <= 1440; x += 12) {
      const top = 120 + Math.sin(x / 90) * 14 + Math.random() * 22;
      blades += ` L${x} ${(150 + Math.sin(x / 60) * 8).toFixed(0)} L${x + 5} ${top.toFixed(0)} L${x + 9} ${(152 + Math.cos(x / 70) * 6).toFixed(0)}`;
    }
    blades += ' L1440 200 Z';
    for (let i = 0; i < 70; i++) {
      const x = Math.random() * 1440, y = 135 + Math.random() * 60, r = 1.6 + Math.random() * 3.4;
      flowers += `<circle class="fl${Math.random() < .3 ? ' w' : ''}" style="--d:${(Math.random() * 4).toFixed(1)}s" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}"/>`;
    }
    night.innerHTML = `<path class="grass" d="${blades}"/>${flowers}`;
    let clouds = '';
    for (let i = 0; i < 16; i++) {
      const x = i * 100 - 40 + Math.random() * 40, r = 60 + Math.random() * 70;
      clouds += `<circle class="cl" cx="${x.toFixed(0)}" cy="${(200 + r * .25).toFixed(0)}" r="${r.toFixed(0)}"/>`;
    }
    sky.innerHTML = clouds;
  }

  /* atmosphere: red petals + wind streaks under N's sky, fireflies in Zorua's night */
  function initAtmos() {
    const cv = $('#atmos');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    let W = 0, H = 0, dpr = 1, raf = null, last = 0;
    const petals = [], flies = [], streaks = [];
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = W < 700 ? 14 : 26;
      petals.length = 0; flies.length = 0;
      for (let i = 0; i < n; i++) petals.push({ x: Math.random() * W, y: Math.random() * H, s: 5 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - .5) * .04, vx: .4 + Math.random() * .9, vy: .25 + Math.random() * .5, ph: Math.random() * 6, c: Math.random() < .25 ? '#f39a3a' : (Math.random() < .5 ? '#e8512f' : '#d8324a') });
      for (let i = 0; i < n + 8; i++) flies.push({ x: Math.random() * W, y: H * .3 + Math.random() * H * .7, a: Math.random() * 6, sp: .2 + Math.random() * .5, ph: Math.random() * 6, r: 1.2 + Math.random() * 2 });
    }
    function draw(now) {
      raf = null;
      const dt = Math.min(3, (now - last) / 16.7 || 1); last = now;
      ctx.clearRect(0, 0, W, H);
      const n = document.body.dataset.theme === 'n';
      if (n) {
        if (Math.random() < .02 * dt && streaks.length < 5) streaks.push({ x: -300, y: Math.random() * H * .8, w: 160 + Math.random() * 260, v: 9 + Math.random() * 7, a: .5 + Math.random() * .4 });
        ctx.lineCap = 'round';
        for (let i = streaks.length - 1; i >= 0; i--) {
          const s = streaks[i]; s.x += s.v * dt;
          const g = ctx.createLinearGradient(s.x - s.w, 0, s.x, 0);
          g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, `rgba(255,255,255,${s.a})`);
          ctx.strokeStyle = g; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(s.x - s.w, s.y + 10); ctx.quadraticCurveTo(s.x - s.w / 2, s.y - 14, s.x, s.y); ctx.stroke();
          if (s.x - s.w > W) streaks.splice(i, 1);
        }
        for (const p of petals) {
          p.ph += .02 * dt; p.x += (p.vx + Math.sin(p.ph) * .6) * dt; p.y += p.vy * dt; p.r += p.vr * dt;
          if (p.x > W + 20) p.x = -20; if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(1, .55 + Math.sin(p.ph * 2) * .3);
          ctx.fillStyle = p.c; ctx.globalAlpha = .75;
          ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * .5, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        }
      } else {
        for (const f of flies) {
          f.a += (Math.random() - .5) * .3 * dt; f.ph += .04 * dt;
          f.x += Math.cos(f.a) * f.sp * dt; f.y += Math.sin(f.a) * f.sp * dt - .05 * dt;
          if (f.x < -10) f.x = W + 10; if (f.x > W + 10) f.x = -10; if (f.y < H * .15) f.y = H + 10; if (f.y > H + 10) f.y = H * .4;
          const glow = .35 + (Math.sin(f.ph) + 1) * .3;
          const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 7);
          g.addColorStop(0, `rgba(236,246,170,${glow})`); g.addColorStop(.25, `rgba(190,230,120,${glow * .5})`); g.addColorStop(1, 'rgba(190,230,120,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 7, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (!REDUCED && !document.hidden) raf = requestAnimationFrame(draw);
    }
    size();
    window.addEventListener('resize', size, { passive: true });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && !raf && !REDUCED) raf = requestAnimationFrame(draw); });
    if (REDUCED) draw(16.7); else raf = requestAnimationFrame(draw);
  }

  function buildWheel() {
    const spokes = $('.w-spokes'), cars = $('.w-cars');
    if (!spokes) return;
    let s = '', c = '';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2, x = Math.cos(a), y = Math.sin(a);
      s += `<line x1="${(x * 9).toFixed(1)}" y1="${(y * 9).toFixed(1)}" x2="${(x * 52).toFixed(1)}" y2="${(y * 52).toFixed(1)}"/>`;
      c += `<rect x="${(x * 52 - 3.5).toFixed(1)}" y="${(y * 52 - 2.5).toFixed(1)}" width="7" height="5" rx="1.4"/>`;
    }
    spokes.innerHTML = s; cars.innerHTML = c;
  }

  /* ══════════════════════════ interactive terminal ══════════════════════════ */

  const FLAG_B64 = 'ZmxhZ3tkMF9oNGNrM3JfM3QxYzBfYTBfYzMwfQ==';
  const term = { log: null, body: null, form: null, input: null, ready: false, typing: false, used: false, history: [], hIdx: 0 };

  const SECTIONS = {
    about: 'about', sobre: 'about', venture: 'venture', request: 'venture', empresa: 'venture',
    journey: 'journey', trajetoria: 'journey', 'trajetória': 'journey', experience: 'journey', exp: 'journey',
    projects: 'projects', projetos: 'projects', skills: 'skills', stack: 'skills',
    education: 'education', formacao: 'education', 'formação': 'education', writing: 'writing', linkedin: 'writing',
    github: 'github', offline: 'offline', hobbies: 'offline', contact: 'contact', contato: 'contact'
  };

  function tline(html, cls) {
    const d = document.createElement('div');
    if (cls) d.className = cls;
    d.innerHTML = html;
    term.log.appendChild(d);
    term.body.scrollTop = term.body.scrollHeight;
    return d;
  }
  const PS = '<span class="t-ps"><span class="u">renan@request</span>:<span class="p">~</span>$ </span>';
  const kv = (k, v) => `<span class="t-k">${k}:</span> <span class="t-v">${v}</span>`;
  const link = (href, label) => `<a href="${href}" ${href.startsWith('mailto') || href.startsWith('#') ? '' : 'target="_blank" rel="noopener"'}>${label}</a>`;

  function typeCmd(text, cb) {
    const d = tline(PS + '<span class="t-cmd"></span><span class="term__cursor"></span>');
    const span = $('.t-cmd', d), cur = $('.term__cursor', d);
    let i = 0;
    (function step() {
      if (i <= text.length) { span.textContent = text.slice(0, i++); setTimeout(step, 38 + Math.random() * 40); }
      else { cur.remove(); setTimeout(cb, 180); }
    })();
  }

  function printIntro(instant) {
    term.log.innerHTML = '';
    const lines = TERMINAL_INTRO[lang];
    const render = (l) => l[0] === 'kv' ? tline(kv(l[1], l[2])) : tline(esc(l[1]), 't-out');
    if (instant || REDUCED) {
      lines.forEach(l => l[0] === 'cmd' ? tline(PS + `<span class="t-cmd">${esc(l[1])}</span>`) : render(l));
      finishIntro();
      return;
    }
    term.typing = true;
    let i = 0;
    (function next() {
      if (i >= lines.length) { term.typing = false; finishIntro(); return; }
      const l = lines[i++];
      if (l[0] === 'cmd') typeCmd(l[1], next);
      else { render(l); setTimeout(next, 90); }
    })();
  }
  function finishIntro() {
    tline(lang === 'pt' ? '<span class="t-dim">// digite <span class="t-hot">help</span> para ver os comandos</span>' : '<span class="t-dim">// type <span class="t-hot">help</span> to see the commands</span>');
    term.form.hidden = false;
    term.ready = true;
  }

  function termOnLang() {
    if (!term.log) return;
    if (term.ready && !term.used) printIntro(true);
  }

  function cmdHelp() {
    const pt = lang === 'pt';
    const rows = [
      ['whoami', pt ? 'quem sou eu' : 'who am I'],
      ['about', pt ? 'resumo da minha trajetória' : 'short bio'],
      ['experience', pt ? 'onde já trabalhei' : 'where I have worked'],
      ['projects', pt ? 'projetos públicos com links' : 'public projects with links'],
      ['skills', pt ? 'stack e especialidades' : 'stack and specialties'],
      ['education', pt ? 'formação' : 'education'],
      ['request', pt ? 'sobre a Request.Coffee' : 'about Request.Coffee'],
      ['contact', pt ? 'como falar comigo' : 'how to reach me'],
      ['cv', pt ? 'baixar meu currículo' : 'download my résumé'],
      ['goto <seção>', pt ? 'rolar até uma seção (ex.: goto projetos)' : 'scroll to a section (e.g. goto projects)'],
      ['lang pt|en', pt ? 'trocar idioma' : 'switch language'],
      ['zorua', pt ? 'troca a forma: N ↔ Zoroark' : 'switch form: N ↔ Zoroark'],
      ['ls · cat · echo · date · history · clear', pt ? 'o básico de sempre' : 'the usual basics']
    ];
    rows.forEach(([c, d]) => tline(`<span class="t-hot">${c.padEnd(12, ' ')}</span> <span class="t-out">${d}</span>`));
    tline(`<span class="t-dim">${pt ? '// tem uma flag escondida por aqui. boa caça.' : '// there is a flag hidden around here. happy hunting.'}</span>`);
  }

  const FILES = ['sobre.md', 'projetos/', 'trajetoria.log', 'contato.txt', 'cv.pdf'];

  function runCommand(raw, quiet) {
    const line = raw.trim();
    if (!quiet) {
      tline(PS + `<span class="t-cmd">${esc(line)}</span>`);
      if (!line) return;
      term.history.push(line); term.hIdx = term.history.length;
    }
    term.used = true;
    const [cmd0, ...args] = line.split(/\s+/);
    const cmd = cmd0.toLowerCase();
    const pt = lang === 'pt';
    const arg = args.join(' ');

    switch (cmd) {
      case 'help': case 'ajuda': case '?': cmdHelp(); break;
      case 'whoami':
        tline(esc(TERMINAL_INTRO[lang][1][1]), 't-out'); break;
      case 'about': case 'sobre':
        tline(I18N[lang]['about.p1'].replace(/<\/?strong>/g, ''), 't-out');
        tline(I18N[lang]['about.p3'].replace(/<\/?strong>/g, ''), 't-out'); break;
      case 'experience': case 'exp': case 'trajetoria': case 'trajetória':
        EXPERIENCE.forEach(x => tline(`<span class="t-k">${fmtYM(x.start)} → ${x.end ? fmtYM(x.end) : t('journey.present')}</span>  <span class="t-v">${L(x).role}</span> <span class="t-dim">@ ${x.company}</span>`)); break;
      case 'projects': case 'projetos': case 'ls-projects': {
        const pub = PROJECTS.filter(p => !p.private);
        pub.forEach(p => tline(`<span class="t-ok">●</span> <span class="t-v">${L(p).title}</span> ${p.repo ? link(`https://github.com/${SITE.github}/${p.repo}`, 'repo') : ''} ${p.live ? link(p.live, 'live') : ''}`));
        tline(`<span class="t-dim">${pt ? `+ ${PROJECTS.length - pub.length} projetos confidenciais — ` : `+ ${PROJECTS.length - pub.length} confidential projects — `}</span>${link('#projects', pt ? 'ver todos' : 'see all')}`);
        break;
      }
      case 'skills': case 'stack':
        tline(kv(pt ? 'segurança' : 'security', 'Ethical Hacking, Pentest, DFIR, OSINT, Threat Intel, Malware Analysis, Secure Coding'));
        STACK.forEach(g => tline(kv(t('skills.' + g.key).toLowerCase(), g.icons.map(x => x[1]).join(', '))));
        tline(kv(pt ? 'forense' : 'forensics', 'IPED, Magnet AXIOM, Kali Linux, AWS CloudTrail')); break;
      case 'education': case 'formacao': case 'formação':
        EDUCATION.forEach(e => tline(`<span class="t-k">${e.start}${e.end !== e.start ? '–' + e.end : ''}</span>  <span class="t-v">${L(e).degree}</span> <span class="t-dim">@ ${e.school}</span>`)); break;
      case 'request': case 'coffee': case 'request.coffee':
        tline(`<span class="t-hot">   ( (</span>`); tline(`<span class="t-hot">    ) )</span>`); tline(`<span class="t-hot">  ........</span>`); tline(`<span class="t-hot">  |      |]</span>  <span class="t-v">Request.Coffee</span>`); tline(`<span class="t-hot">  \\      /</span>   <span class="t-out">${pt ? 'Top 5 cyber no Brasil · The Manifest' : 'Top 5 cyber in Brazil · The Manifest'}</span>`); tline(`<span class="t-hot">   \`----'</span>    ${link('https://request.coffee', 'request.coffee')}`); break;
      case 'contact': case 'contato': case 'social': case 'redes':
        SOCIAL.forEach(s => tline(`${kv(s.label.toLowerCase(), link(s.url, esc(s.handle)))}`)); break;
      case 'cv': case 'resume': case 'curriculo': case 'currículo':
        tline(`${pt ? 'baixando…' : 'downloading…'} ${link(SITE.cv[lang], SITE.cv[lang].split('/').pop())}`, 't-out');
        window.open(SITE.cv[lang], '_blank', 'noopener'); break;
      case 'goto': case 'cd': {
        const key = (args[0] || '').toLowerCase().replace(/^[#/~.]+/, '');
        if (cmd === 'cd' && (key === '' || key === '~')) { tline('', ''); break; }
        if (cmd === 'cd' && key === 'projetos') { tline(pt ? 'abrindo projetos/…' : 'opening projetos/…', 't-out'); }
        const id = SECTIONS[key];
        if (id) { document.getElementById(id).scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' }); }
        else tline(`${cmd}: ${esc(args[0] || '')}: ${pt ? 'seção não encontrada' : 'no such section'}`, 't-err');
        break;
      }
      case 'lang': case 'idioma':
        if (args[0] === 'pt' || args[0] === 'en') { if (args[0] !== lang) { lang = args[0]; applyLang(); } tline(args[0] === 'pt' ? 'idioma: português' : 'language: english', 't-ok'); }
        else tline('usage: lang pt|en', 't-err');
        break;
      case 'ls': case 'dir': {
        const all = args.some(a => /^-[a-z]*a/.test(a));
        tline((all ? ['.', '..', '.flag'].concat(FILES) : FILES).map(f => f.endsWith('/') ? `<span class="t-k">${f}</span>` : f === '.flag' ? `<span class="t-hot">${f}</span>` : `<span class="t-v">${f}</span>`).join('   '));
        break;
      }
      case 'cat': case 'type': {
        const f = (args[0] || '').replace(/^\.\//, '');
        if (!f) { tline('cat: missing operand', 't-err'); break; }
        if (f === '.flag') { tline(FLAG_B64, 't-hot'); tline(pt ? '// hmm… isso parece base64. decodifique e use: submit <flag>' : '// hmm… looks like base64. decode it and run: submit <flag>', 't-dim'); }
        else if (f === 'sobre.md') runSilently('about');
        else if (f === 'trajetoria.log') runSilently('experience');
        else if (f === 'contato.txt') runSilently('contact');
        else if (f === 'cv.pdf') tline(pt ? 'cat: cv.pdf: arquivo binário — use o comando cv' : 'cat: cv.pdf: binary file — use the cv command', 't-err');
        else if (f.startsWith('projetos')) tline(`cat: ${esc(f)}: ${pt ? 'é um diretório' : 'is a directory'}`, 't-err');
        else tline(`cat: ${esc(f)}: ${pt ? 'arquivo não encontrado' : 'no such file'}`, 't-err');
        break;
      }
      case 'submit': {
        let ok = false;
        try { ok = arg.trim() === atob(FLAG_B64); } catch (e) { ok = false; }
        if (ok) {
          tline(pt ? '🏁 flag correta! você pensa como atacante — exatamente o que a gente treina na Request Labs.' : '🏁 correct flag! you think like an attacker — exactly what we train at Request Labs.', 't-ok');
          tline(`${pt ? 'manda um print pra mim:' : 'send me a screenshot:'} ${link('mailto:' + SITE.email + '?subject=' + encodeURIComponent('🏁 Flag capturada no portfólio'), SITE.email)}`, 't-out');
          toast(pt ? '🏁 Flag capturada!' : '🏁 Flag captured!');
        } else tline(pt ? '✗ flag incorreta. tente de novo.' : '✗ wrong flag. try again.', 't-err');
        break;
      }
      case 'echo': tline(esc(arg), 't-out'); break;
      case 'date': tline(new Date().toLocaleString(lang === 'pt' ? 'pt-BR' : 'en-US'), 't-out'); break;
      case 'history': term.history.forEach((h, i) => tline(`<span class="t-dim">${String(i + 1).padStart(3, ' ')}</span>  ${esc(h)}`)); break;
      case 'clear': case 'cls': term.log.innerHTML = ''; break;
      case 'pwd': tline('/home/renan', 't-out'); break;
      case 'uname': tline('RequestOS 2026.11 x86_64 ☕', 't-out'); break;
      case 'sudo': {
        if (/^(hire-me|contratar|hire)$/i.test(args[0] || '')) {
          tline(pt ? '[sudo] senha para visitante: ********' : '[sudo] password for guest: ********', 't-dim');
          tline(pt ? 'acesso concedido. abrindo canal seguro…' : 'access granted. opening secure channel…', 't-ok');
          setTimeout(() => document.getElementById('contact').scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' }), 500);
        } else tline(pt ? 'visitante não está no arquivo sudoers. este incidente será reportado. 👀' : 'guest is not in the sudoers file. This incident will be reported. 👀', 't-err');
        break;
      }
      case 'rm':
        tline(pt ? 'boa tentativa. 😏 aqui é ambiente de produção.' : 'nice try. 😏 this is production.', 't-err'); break;
      case 'exit': case 'logout': case 'quit':
        tline(pt ? 'não dá pra sair agora — o café acabou de passar ☕' : "can't leave now — the coffee just finished brewing ☕", 't-out'); break;
      case 'zorua':
        tline(pt ? 'zorua usou ilusão. ...ou será que foi você?' : 'zorua used illusion. ...or was it you?', 't-hot');
        setTimeout(() => swapForm(OTHER[form]), 350); break;
      case 'zoroark':
        if (form === 'zoroark') tline(pt ? 'já tá na forma do Zoroark. olha a juba.' : 'already in Zoroark form. check the mane.', 't-hot');
        else { tline(pt ? 'a ilusão caiu.' : 'the illusion breaks.', 't-hot'); setTimeout(() => swapForm('zoroark'), 300); }
        break;
      case 'n': case 'harmonia':
        if (form === 'n') tline(pt ? 'já tá do lado do N. verde, branco e uma roda-gigante.' : "already on N's side. green, white and a ferris wheel.", 't-n');
        else { tline(pt ? 'verdade ou ideais? por enquanto, verdade.' : 'truth or ideals? truth, for now.', 't-n'); setTimeout(() => swapForm('n'), 300); }
        break;
      case 'ilusao': case 'ilusão': case 'illusion':
        tline(pt ? `forma atual: ${FORM_NAME[form]}. use zorua pra trocar.` : `current form: ${FORM_NAME[form]}. use zorua to switch.`, 't-out'); break;
      case 'hack': case 'nmap':
        tline(pt ? 'escaneando… 1 host ativo: renan-pontes.github.io (porta 443: portfolio)' : 'scanning… 1 host up: renan-pontes.github.io (port 443: portfolio)', 't-ok'); break;
      default:
        tline(`${esc(cmd0)}: ${pt ? 'comando não encontrado. digite' : 'command not found. type'} <span class="t-hot">help</span>`, 't-err');
    }
  }
  function runSilently(c) { runCommand(c, true); }

  function initTerminal() {
    term.log = $('#term-log'); term.body = $('#term-body'); term.form = $('#term-form'); term.input = $('#term-input');
    if (!term.log) return;
    const ALL = ['zorua', 'zoroark', 'help', 'whoami', 'about', 'experience', 'projects', 'skills', 'education', 'request', 'contact', 'cv', 'goto', 'lang', 'ls', 'cat', 'echo', 'date', 'history', 'clear', 'submit', 'sudo'];

    term.form.addEventListener('submit', (e) => { e.preventDefault(); const v = term.input.value; term.input.value = ''; runCommand(v); });
    term.input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') { e.preventDefault(); if (term.hIdx > 0) term.input.value = term.history[--term.hIdx] || ''; }
      else if (e.key === 'ArrowDown') { e.preventDefault(); if (term.hIdx < term.history.length) term.input.value = term.history[++term.hIdx] || ''; }
      else if (e.key === 'Tab') {
        const v = term.input.value.trim().toLowerCase();
        if (!v || v.includes(' ')) {
          if (/^cat\s+\S*$/.test(v)) { e.preventDefault(); const part = v.split(/\s+/)[1] || ''; const m = ['.flag'].concat(FILES).filter(f => f.startsWith(part)); if (m.length === 1) term.input.value = 'cat ' + m[0]; }
          return;
        }
        e.preventDefault();
        const m = ALL.filter(c => c.startsWith(v));
        if (m.length === 1) term.input.value = m[0] + ' ';
        else if (m.length > 1) tline(m.join('   '), 't-dim');
      } else if (e.key === 'l' && e.ctrlKey) { e.preventDefault(); term.log.innerHTML = ''; }
    });
    term.body.addEventListener('click', (e) => { if (!e.target.closest('a') && term.ready && !window.getSelection().toString()) term.input.focus({ preventScroll: true }); });

    // global shortcut: "/" or Ctrl+K jumps to the terminal
    document.addEventListener('keydown', (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
      if ((e.key === '/' && !typing) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) {
        e.preventDefault();
        $('#term').scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'center' });
        if (term.ready) setTimeout(() => term.input.focus({ preventScroll: true }), 350);
      }
    });

    // start the intro the first time the terminal scrolls into view
    if ('IntersectionObserver' in window && !REDUCED) {
      const once = new IntersectionObserver((es) => {
        if (es.some(e => e.isIntersecting)) { once.disconnect(); printIntro(false); }
      }, { threshold: 0.35 });
      once.observe($('#term'));
    } else printIntro(true);
  }

  /* ══════════════════════════ contact ══════════════════════════ */

  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 2400);
  }

  function initContact() {
    $('#copy-mail').addEventListener('click', () => {
      const done = () => toast(t('contact.copied'));
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(SITE.email).then(done, () => fallbackCopy(done));
      else fallbackCopy(done);
    });
    function fallbackCopy(done) {
      const ta = document.createElement('textarea');
      ta.value = SITE.email; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ }
      ta.remove();
    }

    const form = $('#contact-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim(), msg = form.msg.value.trim(), topic = form.topic.value;
      let ok = true;
      [[form.name, name], [form.msg, msg]].forEach(([el, v]) => { const bad = !v; el.closest('.field').classList.toggle('is-invalid', bad); if (bad) ok = false; });
      if (!ok) { (name ? form.msg : form.name).focus(); return; }
      const subject = `[${lang === 'pt' ? 'Portfólio' : 'Portfolio'}] ${topic} — ${name}`;
      const body = `${msg}\n\n— ${name}`;
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
    form.addEventListener('input', (e) => { const f = e.target.closest('.field'); if (f) f.classList.remove('is-invalid'); });
  }


  /* ══════════════════════════ chrome ══════════════════════════ */

  function initChrome() {
    const nav = $('#nav'), burger = $('.nav__burger');
    burger.addEventListener('click', () => { const open = nav.classList.toggle('is-open'); burger.setAttribute('aria-expanded', String(open)); });
    $$('.nav__links a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); }));
    document.addEventListener('click', (e) => { if (nav.classList.contains('is-open') && !e.target.closest('#nav')) nav.classList.remove('is-open'); });
    $$('.lang__btn').forEach(b => b.addEventListener('click', () => { if (b.dataset.lang !== lang) { lang = b.dataset.lang; applyLang(); } }));
    $$('.chip').forEach(c => c.addEventListener('click', () => {
      $$('.chip').forEach(x => { x.classList.remove('is-active'); x.setAttribute('aria-pressed', 'false'); });
      c.classList.add('is-active'); c.setAttribute('aria-pressed', 'true');
      filter = c.dataset.filter; renderGrid();
    }));
    $$('.view').forEach(v => v.addEventListener('click', () => { view = v.dataset.view; store('view', view); renderGrid(); }));
    const grid = $('#grid');
    grid.addEventListener('click', (e) => { if (e.target.closest('a')) return; const it = e.target.closest('[data-id]'); if (it) openProject(it.dataset.id); });
    grid.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset && e.target.dataset.id) { e.preventDefault(); openProject(e.target.dataset.id); } });
    const name = $('#hero-stage .hero__name');
    name.addEventListener('pointerenter', () => $$('.hero__line', name).forEach(l => scramble(l, l.dataset.scramble, 650)));
    $('#year').textContent = new Date().getFullYear();
    const m = location.hash.match(/^#p\/([\w-]+)/);
    if (m) setTimeout(() => { document.getElementById('projects').scrollIntoView(); openProject(m[1]); }, 300);
  }

  function consoleHello() {
    try {
      console.log('%c renan@request:~$ %c whoami ', 'background:#e0344c;color:#fff;padding:4px 6px;font-weight:700', 'background:#15241b;color:#8fdaa6;padding:4px 6px');
      console.log('%cnada aqui é o que parece. tenta `zorua` no terminal da seção Sobre.\nnothing here is what it seems. try `zorua` in the About terminal.', 'color:#36c7c0');
    } catch (e) { /* ignore */ }
  }

  document.addEventListener('DOMContentLoaded', () => {
    buildWheel();
    buildMane();
    buildHair();
    buildGround();
    initAtmos();
    renderSocial();
    renderChipCounts();
    initChrome();
    initContact();
    initTerminal();
    applyLang();
    initForms();
    initScroll();
    initClock();
    initPeek();
    loadGitHub();
    consoleHello();
    $$('#hero-stage .hero__line').forEach((l, i) => setTimeout(() => scramble(l, l.dataset.scramble, 1100), i * 160));
    setTimeout(initLens, 1500);
  });
})();
