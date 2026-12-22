/* =====================================================================
   Alex & Angela — logica del sito
   ===================================================================== */
(function () {
  'use strict';

  const W = window.WEDDING;
  const I18N = window.I18N;
  const STORE_KEY = 'aa-wedding-config-v1';
  const LANG_KEY = 'aa-wedding-lang';
  const CONFIG_VERSION = 2;

  /* ---------------- Mockup: palette e font predefiniti ---------------- */
  const FONT_PAIRS = {
    romantico: { label: 'Romantico', display: "'Cormorant Garamond', Georgia, serif", script: "'Parisienne', cursive", body: "'Jost', system-ui, sans-serif" },
    editoriale: { label: 'Editoriale', display: "'Playfair Display', Georgia, serif", script: "'Playfair Display', Georgia, serif", body: "'EB Garamond', Georgia, serif" },
    moderno: { label: 'Moderno', display: "'Bodoni Moda', Didot, serif", script: "'Bodoni Moda', Didot, serif", body: "'Jost', system-ui, sans-serif" }
  };

  const THEMES = {
    girasole: {
      label: 'Girasole', desc: 'Solare e romantico · foto a tutto schermo',
      colors: { accent: '#F2B705', accent2: '#D9B77E', bg: '#FFFBF2', ink: '#2A2118', metal: '#B8B8C0' },
      fonts: 'romantico'
    },
    grano: {
      label: 'Grano', desc: 'Rustico ed elegante · archi della masseria',
      colors: { accent: '#E9B23C', accent2: '#C9A066', bg: '#F6EEDF', ink: '#2B2219', metal: '#AFAFB6' },
      fonts: 'editoriale'
    },
    argento: {
      label: 'Argento', desc: 'Minimal e moderno · bianco, nero e argento',
      colors: { accent: '#F5C21B', accent2: '#D8C39A', bg: '#FFFFFF', ink: '#111113', metal: '#B4B4BC' },
      fonts: 'moderno'
    },
    rosa: {
      label: 'Rosa Moldava', desc: 'Ricamo moldavo · malva, bianco e panna',
      colors: { accent: '#7A464B', accent2: '#FFFFFF', bg: '#F6F4EF', ink: '#232220', metal: '#B9B4AE' },
      fonts: 'romantico'
    }
  };

  const PALETTES = [
    { name: 'Girasole classico', colors: { accent: '#F2B705', accent2: '#D9B77E', bg: '#FFFBF2', ink: '#2A2118', metal: '#B8B8C0' } },
    { name: 'Spiga dorata', colors: { accent: '#E9B23C', accent2: '#C9A066', bg: '#F6EEDF', ink: '#2B2219', metal: '#AFAFB6' } },
    { name: 'Argento & nero', colors: { accent: '#F5C21B', accent2: '#D8C39A', bg: '#FFFFFF', ink: '#111113', metal: '#B4B4BC' } },
    { name: 'Uliveto', colors: { accent: '#E8B931', accent2: '#A9B27C', bg: '#FAF8F0', ink: '#2F3424', metal: '#B9BBB2' } },
    { name: 'Pietra di Murgia', colors: { accent: '#E3A72F', accent2: '#CDB89A', bg: '#F3EFE8', ink: '#3A3128', metal: '#BDB7AE' } },
    { name: 'Rosa moldava · malva', colors: { accent: '#7A464B', accent2: '#FFFFFF', bg: '#F6F4EF', ink: '#232220', metal: '#B9B4AE' } },
    { name: 'Rosa moldava · rosso', colors: { accent: '#A3192E', accent2: '#C9A46A', bg: '#FBF6EE', ink: '#2A2118', metal: '#B9B4AE' } },
    { name: 'Rosa antico', colors: { accent: '#B0485A', accent2: '#D4B48C', bg: '#FFFFFF', ink: '#2A2118', metal: '#C4BDB6' } },
    { name: 'Tramonto', colors: { accent: '#F0A830', accent2: '#E2B48E', bg: '#FFF7EE', ink: '#3B2418', metal: '#C3B9B3' } }
  ];

  const PHOTO_SLOTS = {
    hero:        { label: 'Copertina',             src: 'assets/foto/coppia/copertina.jpg',  focus: '50% 45%' },
    video:       { label: 'Copertina del video',   src: 'assets/foto/coppia/video.jpg',      focus: '50% 50%' },
    coppia1:     { label: 'Galleria · foto 1',     src: 'assets/foto/coppia/galleria-1.jpg', focus: '50% 40%' },
    coppia2:     { label: 'Galleria · foto 2',     src: 'assets/foto/coppia/galleria-2.jpg', focus: '50% 40%' },
    coppia3:     { label: 'Galleria · foto 3',     src: 'assets/foto/coppia/galleria-3.jpg', focus: '50% 40%' },
    coppia4:     { label: 'Galleria · foto 4',     src: 'assets/foto/coppia/galleria-4.jpg', focus: '50% 40%' },
    coppia5:     { label: 'Galleria · foto 5',     src: 'assets/foto/coppia/galleria-5.jpg', focus: '50% 40%' },
    coppia6:     { label: 'Galleria · foto 6',     src: 'assets/foto/coppia/galleria-6.jpg', focus: '50% 40%' },
    pasticceria: { label: 'Pasticceria Reale',     src: 'assets/luoghi/pasticceria.jpg',     focus: '50% 45%' },
    cattedrale:  { label: 'Cattedrale',            src: 'assets/luoghi/cattedrale.jpg',      focus: '30% 50%' },
    masseria:    { label: 'Masseria',              src: 'assets/luoghi/masseria.jpg',        focus: '50% 60%' }
  };


  const SECTIONS = {
    countdown: { label: 'Conto alla rovescia', def: true },
    video:     { label: 'Video save the date', def: true },
    tavola:    { label: 'Tavola bianca (ore 12)', def: true },
    bus:       { label: 'Box pulmino', def: true },
    gallery:   { label: 'Galleria foto coppia', def: true },
    rsvp:      { label: 'Conferma la partecipazione', def: true },
    hotels:    { label: 'Dove dormire', def: true },
    puglia:    { label: 'Puglia & chicche di Altamura', def: true },
    info:      { label: 'Consigli utili', def: true },
    gift:      { label: 'Un pensiero per noi (IBAN)', def: true }
  };


  const LANGS = {
    it: { label: 'Italiano', code: 'IT' },
    en: { label: 'English', code: 'EN' },
    ro: { label: 'Română', code: 'RO' }
  };

  /* ---------------- Utilità ---------------- */
  let lang = 'it';
  function L(obj, l) { return obj == null ? '' : typeof obj === 'string' ? obj : (obj[l || lang] ?? obj.it ?? ''); }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’`]/g, ' ').replace(/\s+/g, ' ').trim(); }

  /* ---------------- Stato ---------------- */
  function defaultConfig() {
    const sections = {};
    Object.keys(SECTIONS).forEach(k => (sections[k] = SECTIONS[k].def));
    return {
      v: CONFIG_VERSION,
      theme: 'rosa',
      colors: {},      // override per tema: { girasole: {...}, ... }
      fonts: {},       // override per tema: { girasole: 'romantico' }
      photos: {},      // slot -> dataURL
      focus: {},       // slot -> 'x% y%'
      sections,
      hidden: [],      // id elementi predefiniti nascosti
      extra: { tips: [], hotels: [], trips: [] },
      gift: {},        // override dati IBAN
      rsvp: {}
    };
  }

  function loadConfig() {
    const base = defaultConfig();
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
      if (saved && typeof saved === 'object') return migrate(deepMerge(base, saved), saved.v || 1);
    } catch (e) { /* ignore */ }
    return base;
  }
  // Aggiorna le scelte già salvate dagli sposi senza perdere nulla:
  // v1 -> v2: passa alla Rosa Moldava (il Girasole resta com'era, basta premere 1),
  // accende Conferma e IBAN, usa la scadenza tradotta se è quella di default.
  function migrate(c, from) {
    if (from < 2) {
      c.theme = 'rosa';
      c.sections.rsvp = true;
      c.sections.gift = true;
      if (c.rsvp) {
        if (typeof c.rsvp.deadline === 'string' && norm(c.rsvp.deadline) === norm(L(W.rsvp.deadline, 'it'))) delete c.rsvp.deadline;
        delete c.rsvp.contacts;
      }
      c.v = 2;
      setTimeout(save, 0);
    }
    return c;
  }
  function deepMerge(a, b) {
    const out = Array.isArray(a) ? a.slice() : Object.assign({}, a);
    Object.keys(b || {}).forEach(k => {
      if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object' && !Array.isArray(a[k])) out[k] = deepMerge(a[k], b[k]);
      else out[k] = b[k];
    });
    return out;
  }

  let config = loadConfig();
  // link diretto a un mockup: index.html?mockup=grano
  const qMock = new URLSearchParams(location.search).get('mockup');
  if (qMock && THEMES[qMock]) config.theme = qMock;

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(config));
      return true;
    } catch (e) {
      console.warn('Salvataggio non riuscito', e);
      return false;
    }
  }

  /* ---------------- Lingua ---------------- */
  function detectLang() {
    const q = new URLSearchParams(location.search).get('lang');
    if (q && I18N[q]) return q;
    const s = localStorage.getItem(LANG_KEY);
    if (s && I18N[s]) return s;
    const n = (navigator.language || 'it').slice(0, 2).toLowerCase();
    return I18N[n] ? n : (n === 'it' ? 'it' : 'en');
  }
  lang = detectLang();
  const t = key => (I18N[lang] && I18N[lang][key]) ?? I18N.it[key] ?? key;

  let flagSeq = 0;
  function flagSVG(code) {
    if (code === 'it') return '<svg viewBox="0 0 3 2" preserveAspectRatio="xMidYMid slice"><rect width="1" height="2" fill="#009246"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#CE2B37"/></svg>';
    if (code === 'ro') return '<svg viewBox="0 0 3 2" preserveAspectRatio="xMidYMid slice"><rect width="1" height="2" fill="#002B7F"/><rect x="1" width="1" height="2" fill="#FCD116"/><rect x="2" width="1" height="2" fill="#CE1126"/></svg>';
    const id = 'uk' + (++flagSeq);
    return `<svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice"><clipPath id="${id}t"><path d="M30,15h30v15zv15h-30zh-30v-15zv-15h30z"/></clipPath><path d="M0,0v30h60v-30z" fill="#012169"/><path d="M0,0L60,30M60,0L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0L60,30M60,0L0,30" clip-path="url(#${id}t)" stroke="#C8102E" stroke-width="4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#C8102E" stroke-width="6"/></svg>`;
  }

  function setupLang() {
    const box = document.getElementById('lang');
    const btn = document.getElementById('langBtn');
    const menu = document.getElementById('langMenu');
    menu.innerHTML = Object.keys(LANGS).map(k =>
      `<li><button type="button" role="option" data-lang="${k}"><span class="flag">${flagSVG(k)}</span>${LANGS[k].label}</button></li>`).join('');
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const open = box.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
    menu.addEventListener('click', e => {
      const b = e.target.closest('[data-lang]');
      if (!b) return;
      setLang(b.dataset.lang);
      box.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
    document.addEventListener('click', () => { box.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); });
  }

  function setLang(l) {
    lang = l;
    localStorage.setItem(LANG_KEY, l);
    renderText();
    renderLists();
  }

  function renderText() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.getElementById('langFlag').innerHTML = flagSVG(lang);
    document.getElementById('langCode').textContent = LANGS[lang].code;
    document.querySelectorAll('#langMenu [data-lang]').forEach(b => b.setAttribute('aria-selected', b.dataset.lang === lang));
    document.querySelectorAll('[data-name="a"]').forEach(el => (el.textContent = W.couple.a));
    document.querySelectorAll('[data-name="b"]').forEach(el => (el.textContent = W.couple.b));
    Object.keys(W.places).forEach(p => {
      const pl = W.places[p];
      document.querySelectorAll(`[data-pname="${p}"]`).forEach(el => (el.textContent = L(pl.name)));
      document.querySelectorAll(`[data-ptext="${p}"]`).forEach(el => (el.textContent = L(pl.text)));
      document.querySelectorAll(`[data-paddr="${p}"]`).forEach(el => (el.textContent = pl.address));
      document.querySelectorAll(`[data-pmaps="${p}"]`).forEach(el => (el.href = pl.maps));
    });
    // Conferma partecipazione & regalo
    const r = Object.assign({}, W.rsvp, config.rsvp);
    document.getElementById('rsvpDeadline').textContent = L(r.deadline);
    const rc = document.getElementById('rsvpClose');
    if (rc) rc.setAttribute('aria-label', t('rsvp.close'));
    const g = Object.assign({}, W.gift, config.gift);
    document.getElementById('giftHolder').textContent = g.holder;
    document.getElementById('giftIban').textContent = g.iban;
    document.getElementById('giftBank').textContent = g.bank;
    document.getElementById('giftReason').textContent = g.reason;
  }

  /* ---------------- Liste dinamiche ---------------- */
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const icon = (id, cls = 'ic') => `<svg class="${cls}"><use href="#i-${id}"/></svg>`;
  // motivo decorativo: girasole/spiga negli altri mockup, rosa/bocciolo nella Rosa Moldava
  const motif = (kind, cls = 'ic') => kind === 'flower'
    ? `<svg class="${cls}"><use class="m-sun" href="#i-sunflower"/><use class="m-rose" href="#i-rose"/></svg>`
    : `<svg class="${cls}"><use class="m-sun" href="#i-wheat"/><use class="m-rose" href="#i-rosebud"/></svg>`;
  const isHidden = id => config.hidden.includes(id);
  const removeBtn = (kind, id, also) => `<button class="ed-remove" data-remove="${kind}" data-id="${esc(id)}"${also ? ` data-also="${esc(also)}"` : ''} title="Nascondi / elimina" aria-label="Elimina">×</button>`;

  // Unisce elementi predefiniti e aggiunti dal pannello.
  // Se un elemento aggiunto corrisponde a uno predefinito (es. "Monopoli"),
  // i campi vuoti si completano con quelli predefiniti e il doppione sparisce.
  function mergeList(defaults, extras, nameKey, fields) {
    const used = new Set();
    const extraOut = extras.map(x => {
      const n = norm(L(x[nameKey]));
      const d = defaults.find(d => !used.has(d.id) && (d.match || []).some(k => (' ' + n + ' ').includes(' ' + norm(k) + ' ')));
      if (!d) return { ...x, custom: true };
      used.add(d.id);
      const out = { ...x, custom: true, matched: d.id, [nameKey]: d[nameKey] };
      fields.forEach(f => { if (!L(out[f])) out[f] = d[f]; });
      return out;
    });
    return defaults.filter(d => !isHidden(d.id) && !used.has(d.id)).map(d => ({ ...d, custom: false })).concat(extraOut);
  }

  function renderTimeline() {
    const items = W.timeline.filter(it => !(it.id === 'tavola' && !config.sections.tavola));
    const ol = document.getElementById('timeline');
    ol.style.setProperty('--tl-count', items.length);
    ol.innerHTML = items.map(it => {
      const pl = it.place ? W.places[it.place] : null;
      return `<li class="tl-item">
        <div class="tl-icon">${icon(it.icon === 'glass' && it.id === 'tavola' ? 'home' : it.icon)}</div>
        <div class="tl-content">
          <div class="tl-time">${esc(it.time)}</div>
          <h3 class="tl-title">${esc(L(it.title))}${it.optional ? `<span class="tl-badge">${esc(t('program.optional'))}</span>` : ''}</h3>
          <p class="tl-text">${esc(L(it.text))}</p>
          ${pl ? `<a class="tl-place" href="${pl.maps}" target="_blank" rel="noopener">${icon('pin')}${esc(pl.address)}</a>` : ''}
        </div>
      </li>`;
    }).join('');
  }

  function renderHotels() {
    document.getElementById('stayTips').innerHTML = (W.stayTips || []).map(s => `
      <article class="stay-tip">
        <div class="stay-tip-icon">${icon(s.icon)}</div>
        <h3>${esc(L(s.title))}</h3>
        <p>${esc(L(s.text))}</p>
      </article>`).join('');
    const list = W.hotels.filter(h => !isHidden(h.id)).map(h => ({ ...h, custom: false }))
      .concat(config.extra.hotels.map(h => ({ ...h, custom: true })));
    const grid = document.getElementById('hotelGrid');
    grid.hidden = !list.length;
    grid.innerHTML = list.map(h => `
      <article class="hotel-card">
        ${removeBtn(h.custom ? 'x-hotel' : 'hide', h.id)}
        ${h.tag ? `<span class="hotel-tag">${esc(L(h.tag))}</span>` : ''}
        <h3>${icon('bed')}${esc(h.name)}</h3>
        <p>${esc(L(h.text))}</p>
        ${h.url ? `<a class="link-arrow" href="${esc(h.url)}" target="_blank" rel="noopener">${esc(t('stay.open'))}${icon('arrow')}</a>` : ''}
      </article>`).join('');
  }

  function renderTrips() {
    const list = mergeList(W.trips, config.extra.trips, 'title', ['text', 'img', 'dist']);
    document.getElementById('tripGrid').innerHTML = list.map(x => `
      <article class="trip-card">
        ${removeBtn(x.custom ? 'x-trip' : 'hide', x.id, x.matched)}
        ${x.img ? `<img src="${esc(x.img)}" alt="${esc(L(x.title))}" loading="lazy">` : `<div class="trip-ph">${motif('sprig', 'ph')}</div>`}
        <div class="trip-body">
          ${x.dist ? `<span class="trip-dist">${esc(x.dist)}</span>` : ''}
          <h3>${esc(L(x.title))}</h3>
          <p>${esc(L(x.text))}</p>
        </div>
      </article>`).join('');
  }

  let tipFilter = 'all';
  function renderTips() {
    const cats = ['all', 'food', 'drink', 'see'];
    const allLbl = { it: 'Tutto', en: 'All', ro: 'Toate' }[lang];
    document.getElementById('tipFilters').innerHTML = cats.map(c =>
      `<button class="tip-filter" data-cat="${c}" aria-pressed="${c === tipFilter}">${esc(c === 'all' ? allLbl : t('tips.cat.' + c))}</button>`).join('');
    const list = mergeList(W.tips, config.extra.tips, 'name', ['text', 'url', 'cat'])
      .filter(x => tipFilter === 'all' || x.cat === tipFilter);
    document.getElementById('tipGrid').innerHTML = list.map(x => `
      <article class="tip-card">
        ${removeBtn(x.custom ? 'x-tip' : 'hide', x.id, x.matched)}
        <span class="tip-cat">${esc(t('tips.cat.' + x.cat))}</span>
        <h4>${esc(x.name)}</h4>
        <p>${esc(L(x.text))}</p>
        ${x.url ? `<a class="link-arrow" href="${esc(x.url)}" target="_blank" rel="noopener">Maps${icon('arrow')}</a>` : ''}
      </article>`).join('');
  }

  function renderLists() {
    renderTimeline(); renderHotels(); renderTrips(); renderTips();
    observeReveal();
  }

  /* ---------------- Aspetto: tema, colori, font, foto, sezioni ---------------- */
  function currentColors() { return Object.assign({}, THEMES[config.theme].colors, config.colors[config.theme] || {}); }
  function currentFonts() { return config.fonts[config.theme] || THEMES[config.theme].fonts; }

  function applyTheme() {
    document.body.dataset.theme = config.theme;
    const c = currentColors();
    const s = document.body.style;
    s.setProperty('--accent', c.accent);
    s.setProperty('--accent-2', c.accent2);
    s.setProperty('--bg', c.bg);
    s.setProperty('--ink', c.ink);
    s.setProperty('--metal', c.metal);
    const f = FONT_PAIRS[currentFonts()] || FONT_PAIRS.romantico;
    s.setProperty('--font-display', f.display);
    s.setProperty('--font-script', f.script);
    s.setProperty('--font-body', f.body);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = c.accent;
  }

  function applyPhotos() {
    Object.keys(PHOTO_SLOTS).forEach(slot => {
      const src = config.photos[slot] || PHOTO_SLOTS[slot].src;
      const focus = config.focus[slot] || PHOTO_SLOTS[slot].focus;
      document.querySelectorAll(`img[data-slot="${slot}"]`).forEach(img => {
        if (img.getAttribute('src') !== src) img.src = src;
        img.style.objectPosition = focus;
      });
    });
    const v = document.getElementById('stdVideo');
    if (v) v.poster = config.photos.video || PHOTO_SLOTS.video.src;
  }

  function applySections() {
    Object.keys(SECTIONS).forEach(k => {
      document.querySelectorAll(`[data-section="${k}"]`).forEach(el => el.classList.toggle('is-hidden', !config.sections[k]));
    });
    renderTimeline();
  }

  function applyAll() { applyTheme(); applyPhotos(); applySections(); renderText(); renderLists(); }

  /* ---------------- Countdown ---------------- */
  function setupCountdown() {
    const target = new Date(W.date).getTime();
    const $id = id => document.getElementById(id);
    const el = { d: $id('cdD'), h: $id('cdH'), m: $id('cdM'), s: $id('cdS') };
    const box = document.getElementById('countdown');
    function tick() {
      let diff = Math.max(0, target - Date.now());
      if (diff === 0) { box.innerHTML = `<p class="lead" style="grid-column:1/-1">${esc(t('count.done'))}</p>`; return; }
      const d = Math.floor(diff / 864e5); diff -= d * 864e5;
      const h = Math.floor(diff / 36e5); diff -= h * 36e5;
      const m = Math.floor(diff / 6e4); diff -= m * 6e4;
      const s = Math.floor(diff / 1e3);
      el.d.textContent = d; el.h.textContent = String(h).padStart(2, '0');
      el.m.textContent = String(m).padStart(2, '0'); el.s.textContent = String(s).padStart(2, '0');
      setTimeout(tick, 1000);
    }
    tick();
  }

  /* ---------------- Video ---------------- */
  function setupVideo() {
    const v = document.getElementById('stdVideo');
    const frame = v.closest('.video-frame');
    const btn = document.getElementById('videoPlay');
    v.removeAttribute('controls');
    btn.addEventListener('click', () => { v.controls = true; v.play(); });
    v.addEventListener('play', () => frame.classList.add('playing'));
    v.addEventListener('pause', () => { if (v.currentTime === 0 || v.ended) frame.classList.remove('playing'); });
    v.addEventListener('ended', () => { frame.classList.remove('playing'); v.controls = false; });
  }

  /* ---------------- Mappa ---------------- */
  function setupMap() {
    const frame = document.getElementById('mapFrame');
    const iframe = document.getElementById('mapIframe');
    let current = null;
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-showmap]');
      if (!b) return;
      const p = b.dataset.showmap;
      if (current === p && !frame.hidden) { frame.hidden = true; current = null; return; }
      current = p;
      iframe.src = W.places[p].embed;
      frame.hidden = false;
      frame.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* ---------------- Calendario (.ics) ---------------- */
  function setupCalendar() {
    document.getElementById('addCal').addEventListener('click', () => {
      const lines = W.timeline
        .filter(it => !(it.id === 'tavola' && !config.sections.tavola))
        .map(it => `${it.time} — ${L(it.title)}${it.place ? ' (' + W.places[it.place].address + ')' : ''}`);
      const escIcs = s => s.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;').replace(/\n/g, '\\n');
      const start = config.sections.tavola ? '20270703T100000Z' : '20270703T130000Z';
      const ics = [
        'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AlexAngela//Wedding//IT', 'CALSCALE:GREGORIAN',
        'BEGIN:VEVENT',
        'UID:alex-angela-20270703@wedding',
        'DTSTAMP:20261201T000000Z',
        'DTSTART:' + start,
        'DTEND:20270704T010000Z',
        'SUMMARY:' + escIcs(t('cal.title')),
        'LOCATION:' + escIcs(L(W.places.cattedrale.name) + ', ' + W.places.cattedrale.address),
        'DESCRIPTION:' + escIcs(lines.join('\n')),
        'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:' + escIcs(t('cal.title')), 'END:VALARM',
        'END:VEVENT', 'END:VCALENDAR'
      ].join('\r\n');
      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'matrimonio-alex-angela.ics';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    });
  }

  /* ---------------- Varie UI ---------------- */
  function setupNav() {
    const bar = document.getElementById('topbar');
    const onScroll = () => bar.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function setupTips() {
    document.getElementById('tipFilters').addEventListener('click', e => {
      const b = e.target.closest('[data-cat]');
      if (!b) return;
      tipFilter = b.dataset.cat;
      renderTips();
    });
  }

  function setupCopy() {
    document.getElementById('copyIban').addEventListener('click', async e => {
      const iban = document.getElementById('giftIban').textContent.trim();
      try { await navigator.clipboard.writeText(iban); }
      catch (_) {
        const ta = document.createElement('textarea'); ta.value = iban; document.body.appendChild(ta); ta.select();
        document.execCommand('copy'); ta.remove();
      }
      const span = e.currentTarget.querySelector('span');
      span.textContent = t('gift.copied');
      setTimeout(() => (span.textContent = t('gift.copy')), 1800);
    });
  }

  /* ---------------- Conferma partecipazione (RSVP) ---------------- */
  // Le risposte arrivano per email tramite FormSubmit (https://formsubmit.co).
  // La prima volta FormSubmit manda una mail di attivazione all'indirizzo indicato.
  function setupRsvp() {
    const dlg = document.getElementById('rsvpDialog');
    const form = document.getElementById('rsvpForm');
    const done = document.getElementById('rsvpDone');
    const err = document.getElementById('rsvpError');
    const submit = document.getElementById('rsvpSubmit');
    if (!dlg || !form) return;
    const yes = document.getElementById('rfYes');
    const time = document.getElementById('rfTime');
    const show = (el, on) => { el.hidden = !on; el.disabled = !on; };
    const val = n => (form.querySelector(`[name="${n}"]:checked`) || {}).value;
    function sync() {
      const y = val('attend') === 'yes';
      show(yes, y);
      show(time, y && val('bus') === 'yes');
    }
    function reset() {
      form.reset(); sync();
      form.hidden = false; done.hidden = true; err.hidden = true;
      submit.disabled = false; submit.querySelector('span').textContent = t('rsvp.send');
    }
    function close() { if (dlg.open) dlg.close(); }
    document.getElementById('rsvpOpen').addEventListener('click', () => {
      if (!done.hidden) reset();
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
      setTimeout(() => form.querySelector('[name="name"]').focus(), 60);
    });
    document.getElementById('rsvpClose').addEventListener('click', close);
    document.getElementById('rsvpDoneClose').addEventListener('click', close);
    dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
    form.addEventListener('change', sync);

    form.addEventListener('submit', async e => {
      e.preventDefault();
      err.hidden = true;
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const fd = new FormData(form);
      const attending = fd.get('attend') === 'yes';
      const name = String(fd.get('name') || '').trim();
      const it = I18N.it;
      const data = {
        _subject: `RSVP matrimonio: ${name} — ${attending ? 'SÌ' : 'NO'}`,
        _template: 'table',
        'Nome': name,
        'Partecipa': attending ? it['rsvp.m.yes'] : it['rsvp.m.no']
      };
      if (attending) {
        data['Persone'] = fd.get('people');
        data['Pulmino per il rientro'] = fd.get('bus') === 'yes' ? 'Sì' : 'No';
        if (fd.get('bus') === 'yes') data['Orario rientro'] = fd.get('time');
      }
      data['Note'] = String(fd.get('notes') || '').trim() || '—';
      data['Lingua'] = LANGS[lang].label;

      submit.disabled = true;
      submit.querySelector('span').textContent = t('rsvp.sending');
      try {
        const email = (config.rsvp && config.rsvp.email) || W.rsvp.email;
        const res = await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(email), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data)
        });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || String(out.success) !== 'true') throw new Error(out.message || res.status);
        document.getElementById('rsvpDoneTitle').textContent = t(attending ? 'rsvp.yes.title' : 'rsvp.no.title');
        document.getElementById('rsvpDoneText').textContent = t(attending ? 'rsvp.yes.text' : 'rsvp.no.text');
        done.classList.toggle('is-no', !attending);
        form.hidden = true; done.hidden = false;
        document.getElementById('rsvpDoneTitle').focus();
      } catch (ex) {
        console.warn('RSVP non inviato', ex);
        const email = W.rsvp.email;
        const body = Object.keys(data).filter(k => k[0] !== '_').map(k => `${k}: ${data[k]}`).join('\n');
        err.innerHTML = `${esc(t('rsvp.error'))} <a href="mailto:${esc(email)}?subject=${encodeURIComponent(data._subject)}&body=${encodeURIComponent(body)}">${esc(email)}</a>`;
        err.hidden = false;
        submit.disabled = false;
        submit.querySelector('span').textContent = t('rsvp.send');
      }
    });
  }

  let io;
  function observeReveal() {
    const sel = '.section-head, .intro .wrap > *, .video-frame, .tl-item, .place-card, .bus-card, .gallery-grid, .stay-tip, .hotel-card, .trip-card, .tip-card, .info-item, .gift-card, .rsvp .wrap > *';
    if (!('IntersectionObserver' in window)) return;
    io = io || new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll(sel).forEach(el => {
      if (el.classList.contains('reveal')) return;
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  /* ---------------- Avvio ---------------- */
  function init() {
    setupLang();
    applyAll();
    setupCountdown();
    setupVideo();
    setupMap();
    setupCalendar();
    setupNav();
    setupTips();
    setupCopy();
    setupRsvp();
  }

  // API usata dal pannello "Personalizza"
  window.App = {
    get config() { return config; },
    set config(c) { config = c; },
    get lang() { return lang; },
    defaultConfig, save, applyAll, applyTheme, applyPhotos, applySections, renderLists, renderText,
    currentColors, currentFonts, norm,
    THEMES, PALETTES, FONT_PAIRS, PHOTO_SLOTS, SECTIONS, STORE_KEY
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
