/* ============================================================================
   app.js — rendering, i18n, motion, toys and the interactive terminal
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

  /* ══════════════════════════ language ══════════════════════════ */

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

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
    lock: '<svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><rect x="4.5" y="11" width="15" height="9.5" rx="2.2" fill="currentColor"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ghSmall: '<svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><path fill="currentColor" d="M8 0a8 8 0 0 0-2.5 15.6c.4.1.5-.2.5-.4v-1.4c-2 .4-2.5-.5-2.7-1 0-.1-.5-.9-.9-1.1-.3-.2-.7-.6 0-.6.6 0 1 .6 1.2.9.7 1.2 1.9.9 2.4.7.1-.5.3-.9.5-1.1-1.8-.2-3.7-.9-3.7-4 0-.9.3-1.6.8-2.2 0-.2-.3-1 .1-2.1 0 0 .7-.2 2.2.8a7.4 7.4 0 0 1 4 0c1.5-1 2.2-.8 2.2-.8.4 1.1.2 1.9.1 2.1.5.6.8 1.3.8 2.2 0 3.1-1.9 3.8-3.7 4 .3.3.6.8.6 1.6v2.2c0 .2.1.5.5.4A8 8 0 0 0 8 0Z"/></svg>'
  };

  /* ══════════════════════════ generated cover art (projects without a screenshot) ══════════════════════════ */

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
    grid: () => {
      let cells = '';
      for (let i = 0; i < 32; i++) cells += `<i style="--d:${(i % 8) * 0.09 + Math.floor(i / 8) * 0.13}s"></i>`;
      return `<div class="art art--grid">${cells}</div>`;
    },
    flow: () => `<div class="art art--flow"><svg viewBox="0 0 200 90" aria-hidden="true">
      <path class="track" d="M4 70 C 50 70, 46 20, 100 20 S 150 70, 196 70"/>
      <circle class="pkt" r="3.2"><animateMotion dur="3.2s" repeatCount="indefinite" path="M4 70 C 50 70, 46 20, 100 20 S 150 70, 196 70"/></circle>
      <circle class="pkt" r="2.4"><animateMotion dur="3.2s" begin="-1.1s" repeatCount="indefinite" path="M4 70 C 50 70, 46 20, 100 20 S 150 70, 196 70"/></circle>
      </svg></div>`,
    stack: () => `<div class="art art--stack"><i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i><i style="--i:3"></i></div>`,
    shield: () => `<div class="art art--shield"><svg viewBox="0 0 100 90" aria-hidden="true">
      <path class="sh" d="M50 10 L80 22 V46 C80 64 66 74 50 80 C34 74 20 64 20 46 V22 Z"/><path class="tick" d="M38 46 l9 9 17-19"/></svg><span class="scanline"></span></div>`,
    terminal: () => {
      const w = [70, 44, 86, 32, 62, 50];
      return `<div class="art art--terminal">${w.map((x, i) => `<i style="--w:${x}%;--d:${i * 0.16}s"></i>`).join('')}<span class="cursor"></span></div>`;
    }
  };
  const artHTML = (p, eager) => p.image
    ? `<div class="art art--img"><img src="${p.image}" alt=""${eager ? '' : ' loading="lazy"'} decoding="async"></div>`
    : (ART[p.art] || ART.grid)().replace('class="art ', `style="--hue:${p.hue}" class="art `);

  /* ══════════════════════════ dates ══════════════════════════ */

  const MONTHS = {
    pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  };
  const ym = (s) => { const [y, m] = s.split('-').map(Number); return { y, m }; };
  const fmtYM = (s) => { const { y, m } = ym(s); return `${MONTHS[lang][m - 1]} ${y}`; };

  /* Inclusive month count, the way LinkedIn shows it (Aug 2025 → Nov 2026 = 1y 4m). */
  function monthsBetween(start, end) {
    const a = ym(start);
    const now = new Date();
    const b = end ? ym(end) : { y: now.getFullYear(), m: now.getMonth() + 1 };
    return (b.y - a.y) * 12 + (b.m - a.m) + 1;
  }
  function fmtDuration(n) {
    const y = Math.floor(n / 12), m = n % 12;
    const parts = [];
    if (lang === 'pt') {
      if (y) parts.push(`${y} ${y > 1 ? 'anos' : 'ano'}`);
      if (m) parts.push(`${m} ${m > 1 ? 'meses' : 'mês'}`);
    } else {
      if (y) parts.push(`${y} ${y > 1 ? 'yrs' : 'yr'}`);
      if (m) parts.push(`${m} ${m > 1 ? 'mos' : 'mo'}`);
    }
    return parts.join(' ');
  }

  /* ══════════════════════════ renderers ══════════════════════════ */

  const ext = (url) => url.startsWith('mailto') || url.startsWith('#') ? '' : ' target="_blank" rel="noopener"';

  function renderSocial() {
    const html = SOCIAL.map(s => `<li><a href="${s.url}"${ext(s.url)}>${esc(s.label.toLowerCase())}</a></li>`).join('');
    $('#hero-social').innerHTML = html;
    $('#foot-social').innerHTML = html;
  }

  function renderSpecialties() {
    $('#spec').innerHTML = SPECIALTIES.map((s, i) => {
      const c = L(s);
      return `<li class="spec__item reveal"><span class="spec__n">${pad2(i + 1)}</span><h3>${c.t}</h3><p>${c.d}</p></li>`;
    }).join('');
  }

  function renderMarquee() {
    const words = SPECIALTIES.map(s => L(s).t).concat(['Request.Coffee', 'CTF', 'São Paulo']);
    const one = words.map(w => `<span>${esc(w)}</span><b>✳</b>`).join('');
    const box = $('#marquee');
    box.innerHTML = `<div style="display:flex">${one}</div><div style="display:flex">${one}</div>`;
  }

  function renderVenture() {
    $('#pillars').innerHTML = VENTURE.pillars.map((p, i) => {
      const c = L(p);
      return `<li class="pillar"><span class="pillar__n">${pad2(i + 1)}</span><h4 class="pillar__t">${c.t}</h4><p class="pillar__d">${c.d}</p><span class="pillar__tag">${c.tag}</span></li>`;
    }).join('');

    $('#events').innerHTML = VENTURE.events.slice().reverse().map(e => {
      const c = L(e);
      const d = new Date(e.date + 'T12:00:00');
      const inner = `<strong>${c.t}</strong><p>${c.d}</p>`;
      return `<li class="ev"><time class="ev__date" datetime="${e.date}">${pad2(d.getDate())} ${MONTHS[lang][d.getMonth()]} ${String(d.getFullYear()).slice(2)}</time>
        <div>${e.url ? `<a href="${e.url}" target="_blank" rel="noopener">${inner}</a>` : inner}</div></li>`;
    }).join('');

    $('#venture-social').innerHTML = VENTURE.socials.map(s => `<li><a href="${s.url}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join('');
  }

  function renderTimeline() {
    $('#timeline').innerHTML = EXPERIENCE.map((x) => {
      const c = L(x);
      const now = !x.end;
      const period = `${fmtYM(x.start)} — ${now ? t('journey.present') : fmtYM(x.end)}`;
      const company = x.url ? `<a href="${x.url}" target="_blank" rel="noopener">${x.company}</a>` : x.company;
      return `<li class="tl reveal${now ? ' tl--now' : ''}">
        <div class="tl__when">
          <span class="tl__year">${ym(x.start).y}</span>
          <span class="tl__period">${period}</span>
          <span class="tl__dur">${fmtDuration(monthsBetween(x.start, x.end))}</span>${now ? `<span class="tl__now">${t('journey.now')}</span>` : ''}
        </div>
        <article>
          <h3 class="tl__role">${c.role}</h3>
          <p class="tl__co">${company} · <span>${c.place}</span></p>
          <p class="tl__sum">${c.summary}</p>
          <ul class="tl__pts">${c.points.map(p => `<li>${p}</li>`).join('')}</ul>
          <ul class="tl__tags">${x.tags.map(g => `<li>${g}</li>`).join('')}</ul>
        </article></li>`;
    }).join('');
  }

  /* ── projects: an index, not a card grid ── */

  let filter = 'all';

  function badgesHTML(p) {
    const b = [];
    if (p.private) b.push(`<span class="badge badge--lock">${ICONS.lock}${t('card.private')}</span>`);
    else {
      if (p.live) b.push(`<a class="badge badge--live" href="${p.live}" target="_blank" rel="noopener"><i class="badge__dot"></i>${t('card.live')}</a>`);
      if (p.repo) b.push(`<a class="badge" href="https://github.com/${SITE.github}/${p.repo}" target="_blank" rel="noopener">${ICONS.ghSmall}${t('card.source')}</a>`);
    }
    return b.join('');
  }

  function sortedProjects() {
    return PROJECTS.map((p, i) => ({ p, i })).sort((a, b) => (b.p.featured ? 1 : 0) - (a.p.featured ? 1 : 0) || a.i - b.i).map(x => x.p);
  }

  function renderGrid() {
    const list = sortedProjects().filter(p => filter === 'all' || p.cat === filter);
    const grid = $('#grid');
    grid.innerHTML = list.length ? list.map((p, i) => {
      const c = L(p);
      return `<li class="prow${p.featured ? ' is-feat' : ''}" style="--i:${i}" data-id="${p.id}" tabindex="0" role="button" aria-label="${esc(c.title)} — ${t('projects.open')}">
        <span class="prow__n">${pad2(i + 1)}</span>
        <span class="prow__thumb" aria-hidden="true">${FINE_POINTER ? '' : artHTML(p)}</span>
        <div class="prow__main"><h3 class="prow__title">${c.title}</h3><span class="prow__kick">${c.kicker}</span></div>
        <span class="prow__tags">${p.tags.join(' · ')}</span>
        <span class="prow__badges">${badgesHTML(p)}</span>
        <span class="prow__go" aria-hidden="true">→</span></li>`;
    }).join('') : `<li class="dim" style="padding:24px 0">${t('projects.empty')}</li>`;
    const show = () => $$('.prow', grid).forEach(el => el.classList.add('is-in'));
    if (REDUCED || grid.dataset.seen) requestAnimationFrame(show); else gridIO.observe(grid);
  }
  const gridIO = 'IntersectionObserver' in window ? new IntersectionObserver((es) => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.dataset.seen = '1';
      $$('.prow', e.target).forEach(el => el.classList.add('is-in'));
      gridIO.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -10% 0px' }) : { observe: (g) => $$('.prow', g).forEach(el => el.classList.add('is-in')), unobserve() {} };

  function renderChipCounts() {
    $$('.chip').forEach(chip => {
      const f = chip.dataset.filter;
      $('.chip__n', chip).textContent = f === 'all' ? PROJECTS.length : PROJECTS.filter(p => p.cat === f).length;
    });
  }

  /* floating preview that trails the cursor over the project list */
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
      if (e.pointerType !== 'mouse') return;
      x = e.clientX + 190; y = e.clientY;
      if (x + 180 > window.innerWidth) x = e.clientX - 190;
      const row = e.target.closest('.prow');
      const id = row && row.dataset.id;
      if (id !== cur) {
        cur = id;
        if (id) {
          const p = PROJECTS.find(q => q.id === id);
          inner.innerHTML = artHTML(p, true);
          if (!peek.classList.contains('is-on')) { px = x; py = y; }
        }
        peek.classList.toggle('is-on', !!id);
      }
      if (!raf) raf = requestAnimationFrame(loop);
    });
    grid.addEventListener('pointerleave', () => { cur = null; peek.classList.remove('is-on'); });
    window.addEventListener('scroll', () => { if (cur) { cur = null; peek.classList.remove('is-on'); } }, { passive: true });
  }

  /* ── modal ── */

  const modal = $('#modal');
  function openProject(id) {
    const p = PROJECTS.find(x => x.id === id);
    if (!p || !modal) return;
    const c = L(p);
    const actions = [];
    if (p.live) actions.push(`<a class="lnk" href="${p.live}" target="_blank" rel="noopener"><span>${t('card.live')}</span> <i>↗</i></a>`);
    if (p.repo) actions.push(`<a class="lnk" href="https://github.com/${SITE.github}/${p.repo}" target="_blank" rel="noopener"><span>${t('card.source')}</span> <i>↗</i></a>`);
    $('#modal-content').innerHTML = `
      <div class="modal__art">${artHTML(p, true)}</div>
      <div class="modal__body">
        <p class="modal__kick"><span>${c.kicker}</span>${badgesHTML(p)}</p>
        <h3 id="modal-title">${c.title}</h3>
        <p class="modal__desc">${c.desc}</p>
        <h4>${t('modal.highlights')}</h4>
        <ul class="modal__pts">${c.points.map(x => `<li>${x}</li>`).join('')}</ul>
        <h4>${t('modal.stack')}</h4>
        <ul class="tags">${p.tags.map(x => `<li>${x}</li>`).join('')}</ul>
        ${p.private ? `<p class="modal__note">${ICONS.lock}<span>${t('modal.confidential')}</span></p>` : ''}
        ${actions.length ? `<div class="modal__actions">${actions.join('')}</div>` : ''}
      </div>`;
    if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
    document.documentElement.style.overflow = 'hidden';
    if (history.replaceState) history.replaceState(null, '', '#p/' + id);
  }
  function closeModal() {
    if (!modal) return;
    if (modal.open && typeof modal.close === 'function') modal.close(); else modal.removeAttribute('open');
  }
  if (modal) {
    modal.addEventListener('close', () => {
      document.documentElement.style.overflow = '';
      if (location.hash.startsWith('#p/') && history.replaceState) history.replaceState(null, '', location.pathname + location.search + '#projects');
    });
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    $('#modal-close').addEventListener('click', closeModal);
  }

  /* ── skills / education / writing / offline ── */

  function renderStack() {
    $('#stack').innerHTML = STACK.map(g => `
      <div class="stack__group reveal">
        <h3 class="h3">${t('skills.' + g.key)}</h3>
        <ul class="stack__list">${g.icons.map(([id, name]) => `<li data-ico="${id}">${name}</li>`).join('')}</ul>
      </div>`).join('');
    $('#tools').innerHTML = TOOLS.map(x => `<li>${x}</li>`).join('');
    $('#soft').innerHTML = (SOFT[lang] || SOFT.pt).map(x => `<li>${x}</li>`).join('');
    $('#assess').innerHTML = ASSESSMENTS.map(x => `<b>${ICONS.check}${x}</b>`).join('') + `<span>${t('skills.assess')}</span>`;
  }

  function renderEducation() {
    $('#edu').innerHTML = EDUCATION.map((e) => {
      const c = L(e);
      const years = e.start === e.end ? e.start : `${e.start}–${e.end}`;
      return `<li class="edu__item reveal">
        <span class="edu__years">${years}</span>
        <h3>${c.degree}${e.current ? `<span class="edu__now">${t('edu.current')}</span>` : ''}</h3>
        <p class="edu__school">${e.school}</p><p class="edu__note">${c.note}</p></li>`;
    }).join('');
    $('#langs').innerHTML = LANGUAGES.map(l => {
      const c = L(l);
      return `<li><div class="lang-row"><b>${c.n}</b><span>${c.l}</span></div><span class="bar"><i style="--w:${l.level}%"></i></span></li>`;
    }).join('');
  }

  function renderPosts() {
    const url = 'https://www.linkedin.com/in/repontes/recent-activity/all/';
    $('#posts').innerHTML = POSTS.map((p) => {
      const c = L(p);
      return `<li class="post reveal">
        <h3><a href="${url}" target="_blank" rel="noopener">${esc(c.t)}</a></h3>
        <div><p>${c.d}</p><ul class="post__tags">${c.tags.map(x => `<li>#${x.split(/\s+/).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('')}</li>`).join('')}</ul></div></li>`;
    }).join('');
  }

  function renderHobbies() {
    $('#hobbies').innerHTML = HOBBIES.map((h) =>
      `<li class="hobby" tabindex="0"><span class="hobby__e" aria-hidden="true">${h.e}</span>${esc(h[lang] || h.pt)}</li>`).join('');
  }

  function renderContact() {
    $('#contact-links').innerHTML = SOCIAL.filter(s => s.id !== 'mail').map(s =>
      `<li><a href="${s.url}" target="_blank" rel="noopener"><span>${esc(s.label.toLowerCase())}</span><span>${esc(s.handle)}</span></a></li>`).join('');
    const sel = $('#form-topic');
    const keep = sel.selectedIndex;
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
    const box = $('#gh-repos');
    const curated = (name) => { const f = GITHUB_FALLBACK.find(x => x.name === name); return f ? (f.desc[lang] || f.desc.pt) : ''; };
    const list = ghData && ghData.repos && ghData.repos.length
      ? ghData.repos
      : GITHUB_FALLBACK.map(f => ({ name: f.name, language: f.lang, description: '', pushed_at: null }));
    box.innerHTML = list.map(r => {
      const desc = curated(r.name) || r.description || '';
      const meta = `<i class="lang-dot" style="--c:${LANG_COLORS[r.language] || '#9b6bff'}"></i>${r.language || '—'}${r.pushed_at ? ` · ${relTime(r.pushed_at)}` : ''}`;
      return `<li><a class="repo" href="https://github.com/${SITE.github}/${r.name}" target="_blank" rel="noopener">
        <span class="repo__ico">●</span><span class="repo__name">${esc(r.name)}</span><span class="repo__meta">${meta}</span>
        ${desc ? `<p class="repo__desc">${esc(desc)}</p>` : ''}</a></li>`;
    }).join('');
  }

  function loadGitHub() {
    const box = $('#gh-repos');
    box.innerHTML = '<li class="repo--skel"></li>'.repeat(4);
    const KEY = 'gh-cache-v2';
    try {
      const c = JSON.parse(sessionStorage.getItem(KEY) || 'null');
      if (c && Date.now() - c.at < 30 * 60 * 1000) { ghData = c; applyGitHub(); return; }
    } catch (e) { /* ignore */ }
    const api = 'https://api.github.com/users/' + SITE.github;
    Promise.all([fetch(api).then(r => r.ok ? r.json() : Promise.reject(r.status)),
                 fetch(api + '/repos?per_page=100&sort=pushed').then(r => r.ok ? r.json() : Promise.reject(r.status))])
      .then(([u, repos]) => {
        const skip = new Set([SITE.github, SITE.github + '.github.io']);
        ghData = {
          at: Date.now(),
          user: { public_repos: u.public_repos, followers: u.followers, created_at: u.created_at },
          repos: repos.filter(r => !r.fork && !r.archived && !skip.has(r.name) && (r.description || GITHUB_FALLBACK.some(f => f.name === r.name)))
                      .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
                      .slice(0, 6)
                      .map(r => ({ name: r.name, language: r.language, description: r.description, pushed_at: r.pushed_at }))
        };
        try { sessionStorage.setItem(KEY, JSON.stringify(ghData)); } catch (e) { /* ignore */ }
        applyGitHub();
      })
      .catch(() => { ghData = null; renderRepos(); });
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
    $$('.sh__t').forEach(el => { el._scr = 0; });
    $$('[data-i18n]').forEach(el => { const v = t(el.dataset.i18n); if (typeof v === 'string') el.innerHTML = v; });
    $$('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    $$('[data-i18n-alt]').forEach(el => { el.alt = t(el.dataset.i18nAlt); });
    $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    $$('[data-cv]').forEach(a => { a.href = SITE.cv[lang]; });
    $$('.lang__btn').forEach(b => { const on = b.dataset.lang === lang; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on); });
    const av = $('#avatar'); if (av) av.alt = lang === 'pt' ? 'Foto de Renan Pontes' : 'Photo of Renan Pontes';
    if (!FINE_POINTER) { const h = $('.ascii__cap span'); if (h) h.textContent = t('hero.asciiHintTouch'); }

    renderSpecialties();
    renderMarquee();
    renderVenture();
    renderTimeline();
    renderGrid();
    renderStack();
    renderEducation();
    renderPosts();
    renderHobbies();
    renderContact();
    if (ghData !== undefined) renderRepos();
    startTyping();
    termOnLang();
    observeReveals();
    updateWhere();
    store('lang', lang);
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
      el.textContent = text.split('').map((ch, i) => {
        if (ch === ' ') return ' ';
        if (p >= seeds[i] + 0.28) return ch;
        if (p < seeds[i]) return ch === '\n' ? ch : ' ';
        return CHARS[(Math.random() * CHARS.length) | 0];
      }).join('');
      if (p < 1) requestAnimationFrame(frame); else { el.textContent = text; el._scr = 0; }
    })(start);
  }

  let typeTimer = null;
  function startTyping() {
    const el = $('#typed');
    if (!el) return;
    clearTimeout(typeTimer);
    const roles = t('hero.roles');
    if (REDUCED) { el.textContent = roles[0]; return; }
    let ri = 0, ci = 0, deleting = false;
    (function tick() {
      const word = roles[ri % roles.length];
      ci += deleting ? -1 : 1;
      el.textContent = word.slice(0, ci);
      let wait = deleting ? 24 : 48;
      if (!deleting && ci === word.length) { wait = 1900; deleting = true; }
      else if (deleting && ci === 0) { deleting = false; ri++; wait = 300; }
      typeTimer = setTimeout(tick, wait);
    })();
  }

  /* ══════════════════════════ scroll: reveal, progress, nav ══════════════════════════ */

  let io;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) { $$('.reveal').forEach(el => el.classList.add('is-in')); return; }
    if (!io) {
      io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-in');
          io.unobserve(e.target);
          const h = $('.sh__t', e.target);
          if (h && !h.dataset.done) { h.dataset.done = '1'; scramble(h, h.textContent, 700); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    }
    $$('.reveal:not(.is-in)').forEach(el => io.observe(el));
  }

  let activeSection = '';
  const WHERE = { about: 'nav.about', venture: 'nav.venture', journey: 'nav.journey', projects: 'nav.projects', skills: 'nav.skills', education: 'nav.education', writing: 'writing.title', github: 'gh.title', offline: 'offline.title', contact: 'nav.contact' };
  function updateWhere() {
    const el = $('#nav-where');
    if (!el) return;
    const key = WHERE[activeSection];
    el.textContent = key ? 'renan/' + String(t(key)).toLowerCase().replace(/&amp;|&/g, '').replace(/\s+/g, '-').replace(/-+/g, '-') : 'renan';
  }

  let scrollVel = 0;
  function initScroll() {
    const nav = $('#nav'), bar = $('.progress span'), tl = $('#timeline');
    let ticking = false, lastY = window.scrollY;
    function update() {
      ticking = false;
      const y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
      const dy = y - lastY; lastY = y;
      scrollVel += dy;
      nav.classList.toggle('is-stuck', y > 24);
      if (!nav.classList.contains('is-open')) nav.classList.toggle('is-hidden', dy > 4 && y > 400 ? true : dy < -4 ? false : nav.classList.contains('is-hidden'));
      bar.style.setProperty('--p', h > 0 ? (y / h).toFixed(4) : 0);
      if (tl) {
        const r = tl.getBoundingClientRect();
        tl.style.setProperty('--tl', clamp((window.innerHeight * 0.6 - r.top) / r.height, 0, 1).toFixed(3));
      }
    }
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();

    if ('IntersectionObserver' in window) {
      const links = $$('.nav__links a');
      const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
      const spy = new IntersectionObserver((es) => {
        es.forEach(e => {
          if (!e.isIntersecting) return;
          activeSection = e.target.id === 'top' ? '' : e.target.id;
          links.forEach(a => a.classList.remove('is-active'));
          const a = map.get(e.target.id);
          if (a) a.classList.add('is-active');
          updateWhere();
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      $$('main section[id]').forEach(s => spy.observe(s));
    }
  }

  /* ══════════════════════════ marquee (reacts to scroll speed + direction) ══════════════════════════ */

  function initMarquee() {
    const track = $('#marquee');
    if (!track || REDUCED) return;
    let x = 0, dir = 1, speed = 0, last = performance.now(), visible = true, raf = null;
    function frame(now) {
      const dt = Math.min(64, now - last); last = now;
      if (Math.abs(scrollVel) > 1) dir = scrollVel > 0 ? 1 : -1;
      speed += (clamp(Math.abs(scrollVel) * 0.9, 0, 26) - speed) * 0.08;
      scrollVel *= 0.85;
      const half = track.scrollWidth / 2 || 1;
      x -= dir * (0.06 + speed * 0.012) * dt;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      track.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
      raf = visible ? requestAnimationFrame(frame) : null;
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }).observe(track.parentNode);
    } else raf = requestAnimationFrame(frame);
  }

  /* ══════════════════════════ clock ══════════════════════════ */

  function initClock() {
    const el = $('#clock');
    if (!el) return;
    let fmt;
    try { fmt = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }); } catch (e) { fmt = null; }
    const tick = () => { el.textContent = fmt ? fmt.format(new Date()) : new Date().toTimeString().slice(0, 8); };
    tick(); setInterval(tick, 1000);
  }

  /* ══════════════════════════ ASCII portrait ══════════════════════════
     The photo is sampled into a grid of glyphs. A lens follows the pointer
     and shows the real pixels; glyphs near the lens glitch. */

  function initAscii() {
    const fig = $('#ascii'), cv = $('#ascii-cv'), img = $('#avatar');
    if (!fig || !cv || !img) return;
    const ctx = cv.getContext('2d');
    const RAMP = ' .\'`:-~=+*cxo#%@';
    const GLITCH = '01<>/\\#$%&*+=?';
    let W = 0, H = 0, dpr = 1, cols = 0, rows = 0, cw = 0, ch = 0, lum = null, seed = null;
    let ready = false, raf = null, visible = true, born = 0;
    const lens = { x: 0, y: 0, tx: 0, ty: 0, r: 0, tr: 0 };
    let touchTimer = null;

    function sample() {
      const rect = fig.getBoundingClientRect();
      W = rect.width; H = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = W < 380 ? 52 : 70;
      cw = W / cols; ch = cw * 1.55; rows = Math.floor(H / ch);
      const off = document.createElement('canvas');
      off.width = cols; off.height = rows;
      const o = off.getContext('2d');
      o.drawImage(img, 0, 0, cols, rows);
      let data;
      try { data = o.getImageData(0, 0, cols, rows).data; } catch (e) { return false; }
      lum = new Float32Array(cols * rows);
      let lo = 1, hi = 0;
      for (let i = 0; i < cols * rows; i++) {
        const v = (0.2126 * data[i * 4] + 0.7152 * data[i * 4 + 1] + 0.0722 * data[i * 4 + 2]) / 255;
        lum[i] = v; if (v < lo) lo = v; if (v > hi) hi = v;
      }
      const span = Math.max(0.01, hi - lo);
      for (let i = 0; i < lum.length; i++) lum[i] = Math.pow((lum[i] - lo) / span, 0.72);
      seed = new Float32Array(cols * rows).map(() => Math.random());
      ctx.font = `500 ${(cw * 1.62).toFixed(2)}px "JetBrains Mono", monospace`;
      ctx.textBaseline = 'top';
      return true;
    }

    function draw(now) {
      if (!lum) return;
      ctx.clearRect(0, 0, W, H);
      const t0 = (now - born) / 1000;
      lens.x += (lens.tx - lens.x) * 0.18; lens.y += (lens.ty - lens.y) * 0.18;
      lens.r += (lens.tr - lens.r) * 0.14;
      const scanY = ((t0 * 0.18) % 1.3 - 0.15) * H;
      const R = lens.r, R2 = (R + 46) * (R + 46);
      for (let r = 0; r < rows; r++) {
        const y = r * ch;
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          let v = lum[i];
          const x = c * cw;
          // intro: glyphs resolve left to right
          const born_t = t0 * 1.6 - (c / cols) * 0.8 - seed[i] * 0.4;
          if (born_t < 0) continue;
          let glyph, alpha;
          const dx = x - lens.x, dy = y - lens.y, d2 = dx * dx + dy * dy;
          const nearScan = Math.abs(y - scanY) < ch * 1.2;
          if (born_t < 0.35 || (R > 2 && d2 < R2 && d2 > R * R * 0.82) || (nearScan && seed[i] > 0.9)) {
            glyph = GLITCH[(Math.random() * GLITCH.length) | 0];
            alpha = 0.55 + v * 0.45;
            ctx.fillStyle = '#c7adff';
          } else {
            if (v < 0.16) continue;
            glyph = RAMP[Math.min(RAMP.length - 1, (v * RAMP.length) | 0)];
            alpha = 0.18 + v * 0.82;
            ctx.fillStyle = v > 0.72 ? '#ece6f5' : '#9b6bff';
          }
          ctx.globalAlpha = alpha;
          ctx.fillText(glyph, x, y);
        }
      }
      ctx.globalAlpha = 1;
      if (R > 2) {
        ctx.save();
        ctx.beginPath(); ctx.arc(lens.x, lens.y, R, 0, Math.PI * 2); ctx.clip();
        ctx.fillStyle = '#0d0a12'; ctx.fillRect(lens.x - R, lens.y - R, R * 2, R * 2);
        ctx.drawImage(img, 0, 0, W, H);
        ctx.restore();
        ctx.strokeStyle = '#9b6bff'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(lens.x, lens.y, R, 0, Math.PI * 2); ctx.stroke();
        ctx.font = `500 11px "JetBrains Mono", monospace`;
        ctx.fillStyle = '#c7adff';
        ctx.fillText(`x:${(lens.x / W * 640) | 0} y:${(lens.y / H * 640) | 0}`, lens.x + R * 0.72, lens.y + R * 0.72);
        ctx.font = `500 ${(cw * 1.62).toFixed(2)}px "JetBrains Mono", monospace`;
      }
    }

    let lastDraw = 0;
    function loop(now) {
      raf = null;
      if (now - lastDraw > 33) { draw(now); lastDraw = now; }
      if (visible && !REDUCED) raf = requestAnimationFrame(loop);
    }
    const kick = () => { if (REDUCED) { requestAnimationFrame((n) => draw(n + 1e5)); return; } if (!raf && visible) raf = requestAnimationFrame(loop); };

    function start() {
      if (!sample()) { img.style.opacity = 1; cv.remove(); return; }
      ready = true; born = performance.now() - (REDUCED ? 1e5 : 0);
      kick();
    }
    const point = (e) => { const r = fig.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    fig.addEventListener('pointermove', (e) => {
      if (!ready || e.pointerType !== 'mouse') return;
      const [x, y] = point(e);
      if (lens.tr === 0) { lens.x = x; lens.y = y; }
      lens.tx = x; lens.ty = y; lens.tr = W * 0.2;
      kick();
    });
    fig.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { lens.tr = 0; kick(); } });
    fig.addEventListener('pointerdown', (e) => {
      if (!ready || e.pointerType === 'mouse') return;
      const [x, y] = point(e);
      lens.x = lens.tx = x; lens.y = lens.ty = y; lens.tr = W * 0.24;
      clearTimeout(touchTimer); touchTimer = setTimeout(() => { lens.tr = 0; kick(); }, 1800);
      kick();
    });
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }).observe(fig);
    let rz;
    window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (ready) { sample(); kick(); } }, 150); }, { passive: true });

    const go = () => (document.fonts && document.fonts.ready ? document.fonts.ready.then(start) : start());
    if (img.complete && img.naturalWidth) go(); else img.addEventListener('load', go, { once: true });
  }

  /* ══════════════════════════ the stack pit: tiny physics toy ══════════════════════════ */

  function initPit() {
    const pit = $('#pit');
    if (!pit) return;
    const items = [];
    STACK.forEach(g => g.icons.forEach(([id, name]) => items.push({ id, name })));
    let W = 0, H = 0, R = 26;
    const balls = items.map(it => {
      const el = document.createElement('div');
      el.className = 'ball';
      el.innerHTML = `<img src="assets/icons/${it.id}.svg" alt="" draggable="false"><span>${esc(it.name)}</span>`;
      el.setAttribute('aria-hidden', 'true');
      pit.appendChild(el);
      return { el, id: it.id, x: 0, y: 0, vx: 0, vy: 0, drag: false };
    });
    function size() {
      const r = pit.getBoundingClientRect();
      W = r.width; H = r.height;
      R = clamp(Math.sqrt((W * H * 0.44) / balls.length / Math.PI), 18, 34);
      balls.forEach(b => { b.el.style.width = b.el.style.height = (R * 2) + 'px'; b.x = clamp(b.x, R, W - R); b.y = clamp(b.y, R, H - R); });
    }
    function place() {
      balls.forEach(b => { b.x = R + Math.random() * (W - 2 * R); b.y = -R - Math.random() * H * 1.6; b.vx = (Math.random() - 0.5) * 4; b.vy = 0; });
    }
    function layoutStatic() {
      const per = Math.max(1, Math.floor(W / (R * 2.3)));
      balls.forEach((b, i) => { b.x = R * 1.3 + (i % per) * R * 2.3; b.y = H - R * 1.2 - Math.floor(i / per) * R * 2.2; render(b); });
    }
    function render(b) { b.el.style.transform = `translate(${(b.x - R).toFixed(1)}px,${(b.y - R).toFixed(1)}px)`; }

    const hot = (id, on) => { const li = $(`.stack__list li[data-ico="${id}"]`); if (li) li.classList.toggle('is-hot', on); };
    balls.forEach(b => {
      b.el.addEventListener('pointerenter', () => hot(b.id, true));
      b.el.addEventListener('pointerleave', () => { if (!b.drag) hot(b.id, false); });
    });

    size();
    if (REDUCED) { layoutStatic(); window.addEventListener('resize', () => { size(); layoutStatic(); }); return; }
    place(); balls.forEach(render);

    const mouse = { x: -999, y: -999, px: 0, py: 0 };
    let dragged = null, running = false, visible = false, started = false, raf = null, last = 0;
    pit.addEventListener('pointerdown', (e) => {
      const el = e.target.closest('.ball');
      if (!el) return;
      e.preventDefault();
      dragged = balls.find(b => b.el === el);
      dragged.drag = true; el.classList.add('is-drag');
      el.setPointerCapture(e.pointerId);
      const r = pit.getBoundingClientRect();
      mouse.x = mouse.px = e.clientX - r.left; mouse.y = mouse.py = e.clientY - r.top;
      wake();
    });
    pit.addEventListener('pointermove', (e) => {
      const r = pit.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      wake();
    });
    const release = () => {
      if (!dragged) return;
      dragged.drag = false; dragged.el.classList.remove('is-drag'); hot(dragged.id, false);
      dragged = null;
    };
    pit.addEventListener('pointerup', release);
    pit.addEventListener('pointercancel', release);
    pit.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
    $('#pit-shake').addEventListener('click', () => {
      balls.forEach(b => { b.vy -= 9 + Math.random() * 9; b.vx += (Math.random() - 0.5) * 16; });
      wake();
    });

    function step(dt) {
      const G = 0.55 * dt, damp = Math.pow(0.995, dt);
      let energy = 0;
      if (dragged) {
        const nx = clamp(mouse.x, R, W - R), ny = clamp(mouse.y, R, H - R);
        dragged.vx = (nx - dragged.x) / dt; dragged.vy = (ny - dragged.y) / dt;
        dragged.x = nx; dragged.y = ny;
      }
      for (const b of balls) {
        if (b.drag) continue;
        b.vy += G;
        // the cursor nudges things it passes through
        const mdx = b.x - mouse.x, mdy = b.y - mouse.y, md2 = mdx * mdx + mdy * mdy, rr = (R * 2.2) * (R * 2.2);
        if (!dragged && md2 < rr && md2 > 1) { const f = (1 - md2 / rr) * 1.1 * dt, d = Math.sqrt(md2); b.vx += mdx / d * f; b.vy += mdy / d * f; }
        b.vx *= damp; b.vy *= damp;
        b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.x < R) { b.x = R; b.vx = Math.abs(b.vx) * 0.55; }
        if (b.x > W - R) { b.x = W - R; b.vx = -Math.abs(b.vx) * 0.55; }
        if (b.y > H - R) { b.y = H - R; b.vy = -Math.abs(b.vy) * 0.42; b.vx *= 0.94; if (Math.abs(b.vy) < 0.8) b.vy = 0; }
      }
      for (let k = 0; k < 2; k++) {
        for (let i = 0; i < balls.length; i++) {
          const a = balls[i];
          for (let j = i + 1; j < balls.length; j++) {
            const b = balls[j];
            const dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy, min = R * 2;
            if (d2 >= min * min || d2 === 0) continue;
            const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, over = (min - d);
            const wa = a.drag ? 0 : b.drag ? 1 : 0.5, wb = 1 - wa;
            a.x -= nx * over * wa; a.y -= ny * over * wa;
            b.x += nx * over * wb; b.y += ny * over * wb;
            const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
            if (rv < 0) {
              const imp = -rv * 0.85;
              if (!a.drag) { a.vx -= nx * imp * (b.drag ? 1 : 0.5); a.vy -= ny * imp * (b.drag ? 1 : 0.5); }
              if (!b.drag) { b.vx += nx * imp * (a.drag ? 1 : 0.5); b.vy += ny * imp * (a.drag ? 1 : 0.5); }
            }
          }
        }
      }
      for (const b of balls) { render(b); energy += b.vx * b.vx + b.vy * b.vy; if (b.y < R) energy += 1; }
      return energy;
    }
    let calm = 0;
    function frame(now) {
      raf = null;
      const dt = clamp((now - last) / 16.67, 0.2, 2.5); last = now;
      const e = step(dt);
      calm = e < 0.4 && !dragged ? calm + 1 : 0;
      if (visible && calm < 40) raf = requestAnimationFrame(frame); else running = false;
    }
    function wake() { calm = 0; if (!running && visible && started) { running = true; last = performance.now(); raf = requestAnimationFrame(frame); } }

    const io2 = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !started) started = true;
      if (visible) wake();
    }, { threshold: 0.25 }) : null;
    if (io2) io2.observe(pit); else { visible = true; started = true; wake(); }
    window.addEventListener('resize', () => { size(); wake(); }, { passive: true });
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
    const ALL = ['help', 'whoami', 'about', 'experience', 'projects', 'skills', 'education', 'request', 'contact', 'cv', 'goto', 'lang', 'ls', 'cat', 'echo', 'date', 'history', 'clear', 'submit', 'sudo'];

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
    const nav = $('#nav');
    $('.nav__burger').addEventListener('click', function () {
      const open = nav.classList.toggle('is-open');
      this.setAttribute('aria-expanded', String(open));
    });
    $$('.nav__links a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('is-open'); $('.nav__burger').setAttribute('aria-expanded', 'false'); }));
    document.addEventListener('click', (e) => { if (nav.classList.contains('is-open') && !e.target.closest('#nav')) nav.classList.remove('is-open'); });

    $$('.lang__btn').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.lang === lang) return;
      lang = b.dataset.lang;
      applyLang();
    }));

    $$('.chip').forEach(c => c.addEventListener('click', () => {
      $$('.chip').forEach(x => { x.classList.remove('is-active'); x.setAttribute('aria-pressed', 'false'); });
      c.classList.add('is-active'); c.setAttribute('aria-pressed', 'true');
      filter = c.dataset.filter;
      renderGrid();
    }));

    const grid = $('#grid');
    grid.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      const row = e.target.closest('.prow');
      if (row) openProject(row.dataset.id);
    });
    grid.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('prow')) { e.preventDefault(); openProject(e.target.dataset.id); }
    });

    const name = $('.hero__name');
    const lines = $$('.hero__line', name);
    name.addEventListener('pointerenter', () => lines.forEach(l => scramble(l, l.dataset.scramble, 650)));

    $('.snake img').addEventListener('error', function () { this.closest('.snake').classList.add('is-broken'); });
    $('#year').textContent = new Date().getFullYear();

    const m = location.hash.match(/^#p\/([\w-]+)/);
    if (m) setTimeout(() => { document.getElementById('projects').scrollIntoView(); openProject(m[1]); }, 300);
  }

  function consoleHello() {
    try {
      console.log('%c renan@request:~$ %c whoami ', 'background:#9b6bff;color:#1a0f33;padding:4px 6px;font-weight:700', 'background:#1a0f33;color:#ece6f5;padding:4px 6px');
      console.log('%cCurioso(a)? O terminal da seção "Sobre" é de verdade — tente `ls -a`.\nCurious? The terminal in "About" is real — try `ls -a`.', 'color:#c7adff');
    } catch (e) { /* ignore */ }
  }

  /* ══════════════════════════ go ══════════════════════════ */

  document.addEventListener('DOMContentLoaded', () => {
    renderSocial();
    renderChipCounts();
    initChrome();
    initContact();
    initTerminal();
    applyLang();
    initScroll();
    initMarquee();
    initClock();
    initAscii();
    initPeek();
    initPit();
    loadGitHub();
    consoleHello();
    $$('.hero__line').forEach((l, i) => setTimeout(() => scramble(l, l.dataset.scramble, 1100), i * 160));
  });
})();
