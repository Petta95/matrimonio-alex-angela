/* =====================================================================
   Pannello "Personalizza" — solo per la fase di scelta di Alex & Angela.
   Nella versione finale per gli invitati questo file verrà rimosso.
   ===================================================================== */
(function () {
  'use strict';
  const A = window.App;
  if (!A) return;
  if (new URLSearchParams(location.search).has('ospite')) return; // anteprima pulita

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel, root = document) => root.querySelector(sel);
  const uid = p => p + '-' + Math.random().toString(36).slice(2, 8);
  const cfg = () => A.config;

  function commit(what) {
    const ok = A.save();
    if (!ok) toast('⚠️ Spazio del browser esaurito: prova con foto più leggere.');
    if (what === 'theme') A.applyTheme();
    else if (what === 'photos') A.applyPhotos();
    else if (what === 'sections') { A.applySections(); A.renderText(); }
    else if (what === 'lists') A.renderLists();
    else if (what === 'text') A.renderText();
    else A.applyAll();
  }

  /* ---------------- Markup ---------------- */
  const dock = document.createElement('div');
  dock.className = 'ed-dock';
  dock.innerHTML = `
    <span class="ed-dock-label">Mockup</span>
    <div class="ed-seg" role="tablist">
      ${Object.keys(A.THEMES).map((k, i) => `<button data-theme-btn="${k}" role="tab"><b>${i + 1}</b><span>${A.THEMES[k].label}</span></button>`).join('')}
    </div>
    <button class="ed-open" id="edOpen" aria-label="Personalizza">
      <svg viewBox="0 0 24 24" width="18" height="18"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="10" cy="17" r="2" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>
      <span>Personalizza</span>
    </button>`;
  document.body.appendChild(dock);

  const panel = document.createElement('aside');
  panel.className = 'ed-panel';
  panel.setAttribute('aria-label', 'Personalizza il sito');
  panel.innerHTML = `
    <header class="ed-head">
      <div>
        <p class="ed-kicker">Solo per gli sposi</p>
        <h2>Personalizza il sito</h2>
      </div>
      <button class="ed-x" id="edClose" aria-label="Chiudi">×</button>
    </header>
    <nav class="ed-tabs">
      <button data-tab="stile" class="on">Stile</button>
      <button data-tab="foto">Foto</button>
      <button data-tab="sezioni">Sezioni</button>
      <button data-tab="contenuti">Contenuti</button>
      <button data-tab="salva">Invia scelte</button>
    </nav>
    <div class="ed-body">
      <section data-pane="stile" class="on"></section>
      <section data-pane="foto"></section>
      <section data-pane="sezioni"></section>
      <section data-pane="contenuti"></section>
      <section data-pane="salva"></section>
    </div>`;
  document.body.appendChild(panel);

  const backdrop = document.createElement('div');
  backdrop.className = 'ed-backdrop';
  document.body.appendChild(backdrop);

  const guestBtn = document.createElement('button');
  guestBtn.className = 'ed-guest-exit';
  guestBtn.textContent = 'Mostra strumenti';
  document.body.appendChild(guestBtn);

  const toastEl = document.createElement('div');
  toastEl.className = 'ed-toast';
  document.body.appendChild(toastEl);
  let toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('on'), 2600);
  }

  /* ---------------- Apertura/chiusura ---------------- */
  function openPanel(tab) {
    document.body.classList.add('editing');
    panel.classList.add('open');
    backdrop.classList.add('on');
    if (tab) switchTab(tab);
  }
  function closePanel() {
    document.body.classList.remove('editing');
    panel.classList.remove('open');
    backdrop.classList.remove('on');
  }
  $('#edOpen').addEventListener('click', () => openPanel());
  $('#edClose').addEventListener('click', closePanel);
  backdrop.addEventListener('click', closePanel);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (document.body.classList.contains('guest-preview')) exitGuest();
      else closePanel();
    }
  });

  function switchTab(name) {
    panel.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === name));
    panel.querySelectorAll('[data-pane]').forEach(p => p.classList.toggle('on', p.dataset.pane === name));
    panel.querySelector('.ed-body').scrollTop = 0;
  }
  panel.querySelector('.ed-tabs').addEventListener('click', e => {
    const b = e.target.closest('[data-tab]');
    if (b) switchTab(b.dataset.tab);
  });

  /* ---------------- Mockup switch (dock) ---------------- */
  function setTheme(k) {
    cfg().theme = k;
    commit('theme');
    syncDock();
    renderStyle();
    toast(`Mockup ${Object.keys(A.THEMES).indexOf(k) + 1} · ${A.THEMES[k].label}`);
  }
  function syncDock() {
    dock.querySelectorAll('[data-theme-btn]').forEach(b => b.classList.toggle('on', b.dataset.themeBtn === cfg().theme));
  }
  dock.addEventListener('click', e => {
    const b = e.target.closest('[data-theme-btn]');
    if (b) setTheme(b.dataset.themeBtn);
  });

  /* ---------------- TAB: Stile ---------------- */
  const COLOR_FIELDS = [
    ['accent', 'Girasole', 'Colore principale: bottoni e dettagli'],
    ['accent2', 'Spiga di grano', 'Colore secondario e decorazioni'],
    ['bg', 'Sfondo', 'Bianco caldo, panna…'],
    ['ink', 'Testo', 'Nero / testo scuro'],
    ['metal', 'Argento', 'Linee e dettagli metallici']
  ];

  function renderStyle() {
    const pane = panel.querySelector('[data-pane="stile"]');
    const c = A.currentColors();
    const f = A.currentFonts();
    pane.innerHTML = `
      <h3 class="ed-h">1 · Scegli il mockup</h3>
      <div class="ed-themes">
        ${Object.entries(A.THEMES).map(([k, th], i) => `
          <button class="ed-theme ${cfg().theme === k ? 'on' : ''}" data-set-theme="${k}">
            <span class="ed-theme-prev ed-prev-${k}" style="--a:${th.colors.accent};--b:${th.colors.accent2};--bg:${th.colors.bg};--ink:${th.colors.ink}">
              <i></i><i></i><i></i>
            </span>
            <span class="ed-theme-txt"><b>${i + 1}. ${th.label}</b><small>${th.desc}</small></span>
          </button>`).join('')}
      </div>

      <h3 class="ed-h">2 · Palette pronte</h3>
      <div class="ed-palettes">
        ${A.PALETTES.map((p, i) => `
          <button class="ed-pal" data-pal="${i}" title="${p.name}">
            <span class="dots">${['accent', 'accent2', 'bg', 'ink', 'metal'].map(k => `<i style="background:${p.colors[k]}"></i>`).join('')}</span>
            <span>${p.name}</span>
          </button>`).join('')}
      </div>

      <h3 class="ed-h">3 · Colori su misura</h3>
      <div class="ed-colors">
        ${COLOR_FIELDS.map(([k, lbl, hint]) => `
          <label class="ed-color">
            <input type="color" data-color="${k}" value="${c[k]}">
            <span><b>${lbl}</b><small>${hint}</small></span>
            <code>${c[k].toUpperCase()}</code>
          </label>`).join('')}
      </div>
      <button class="ed-link" id="edResetColors">↺ Ripristina i colori originali del mockup</button>

      <h3 class="ed-h">4 · Caratteri</h3>
      <div class="ed-fonts">
        ${Object.entries(A.FONT_PAIRS).map(([k, fp]) => `
          <button class="ed-font ${f === k ? 'on' : ''}" data-font="${k}">
            <span class="sample" style="font-family:${fp.script}; ${k !== 'romantico' ? 'font-style:italic;' : ''}">Alex &amp; Angela</span>
            <span class="sample-b" style="font-family:${fp.body}">${fp.label} · testo di esempio</span>
          </button>`).join('')}
      </div>`;
  }

  panel.addEventListener('click', e => {
    const th = e.target.closest('[data-set-theme]');
    if (th) { setTheme(th.dataset.setTheme); return; }
    const pal = e.target.closest('[data-pal]');
    if (pal) {
      cfg().colors[cfg().theme] = Object.assign({}, A.PALETTES[+pal.dataset.pal].colors);
      commit('theme'); renderStyle(); toast('Palette applicata');
      return;
    }
    const fo = e.target.closest('[data-font]');
    if (fo) { cfg().fonts[cfg().theme] = fo.dataset.font; commit('theme'); renderStyle(); return; }
    if (e.target.closest('#edResetColors')) {
      delete cfg().colors[cfg().theme]; delete cfg().fonts[cfg().theme];
      commit('theme'); renderStyle(); toast('Colori ripristinati');
    }
  });
  panel.addEventListener('input', e => {
    const inp = e.target.closest('[data-color]');
    if (!inp) return;
    const t = cfg().theme;
    cfg().colors[t] = Object.assign({}, A.currentColors(), { [inp.dataset.color]: inp.value });
    inp.parentElement.querySelector('code').textContent = inp.value.toUpperCase();
    commit('theme');
  });

  /* ---------------- TAB: Foto ---------------- */
  function parseY(focus) { const m = /\s(\d+)%/.exec(focus || ''); return m ? +m[1] : 50; }
  function parseX(focus) { const m = /^(\d+)%/.exec(focus || ''); return m ? +m[1] : 50; }

  function renderPhotos() {
    const pane = panel.querySelector('[data-pane="foto"]');
    pane.innerHTML = `
      <p class="ed-note">Clicca su <b>Cambia</b> per caricare una foto dal telefono o dal computer. Con i cursori scegli quale parte della foto mostrare.</p>
      ${Object.entries(A.PHOTO_SLOTS).map(([slot, s]) => {
        const src = cfg().photos[slot] || s.src;
        const focus = cfg().focus[slot] || s.focus;
        return `
        <div class="ed-photo" data-slot-row="${slot}">
          <img src="${esc(src)}" alt="" style="object-position:${focus}">
          <div class="ed-photo-main">
            <b>${s.label}</b>
            <div class="ed-photo-actions">
              <label class="ed-btn small">Cambia<input type="file" accept="image/*" data-upload="${slot}" hidden></label>
              ${cfg().photos[slot] ? `<button class="ed-btn small ghost" data-reset-photo="${slot}">Originale</button>` : ''}
            </div>
            <label class="ed-range"><span>↔</span><input type="range" min="0" max="100" value="${parseX(focus)}" data-focus-x="${slot}"></label>
            <label class="ed-range"><span>↕</span><input type="range" min="0" max="100" value="${parseY(focus)}" data-focus-y="${slot}"></label>
          </div>
        </div>`;
      }).join('')}
      <p class="ed-note small">Le foto caricate restano salvate solo in questo browser. Per mandarle al testimone usate “Invia scelte → Scarica file”.</p>`;
  }

  function fileToDataURL(file, max = 1800, q = 0.84) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        const r = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
        const w = Math.round(img.naturalWidth * r), h = Math.round(img.naturalHeight * r);
        const cv = document.createElement('canvas');
        cv.width = w; cv.height = h;
        cv.getContext('2d').drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        resolve(cv.toDataURL('image/jpeg', q));
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Formato non supportato')); };
      img.src = url;
    });
  }

  panel.addEventListener('change', async e => {
    const up = e.target.closest('[data-upload]');
    if (up && up.files[0]) {
      const slot = up.dataset.upload;
      try {
        toast('Carico la foto…');
        cfg().photos[slot] = await fileToDataURL(up.files[0]);
        commit('photos'); renderPhotos(); toast('Foto aggiornata ✓');
      } catch (err) { toast('Non riesco a leggere questa foto (prova JPG o PNG).'); }
    }
    const tripImg = e.target.closest('#edTripImg');
    if (tripImg && tripImg.files[0]) {
      try { tripImg.dataset.data = await fileToDataURL(tripImg.files[0], 1200, 0.8); toast('Foto pronta'); }
      catch (_) { toast('Foto non valida'); }
    }
  });
  panel.addEventListener('input', e => {
    const fx = e.target.closest('[data-focus-x],[data-focus-y]');
    if (!fx) return;
    const slot = fx.dataset.focusX || fx.dataset.focusY;
    const row = panel.querySelector(`[data-slot-row="${slot}"]`);
    const x = row.querySelector('[data-focus-x]').value, y = row.querySelector('[data-focus-y]').value;
    cfg().focus[slot] = `${x}% ${y}%`;
    row.querySelector('img').style.objectPosition = cfg().focus[slot];
    commit('photos');
  });
  panel.addEventListener('click', e => {
    const r = e.target.closest('[data-reset-photo]');
    if (!r) return;
    delete cfg().photos[r.dataset.resetPhoto];
    delete cfg().focus[r.dataset.resetPhoto];
    commit('photos'); renderPhotos();
  });

  /* ---------------- TAB: Sezioni ---------------- */
  function renderSections() {
    const pane = panel.querySelector('[data-pane="sezioni"]');
    const g = Object.assign({}, window.WEDDING.gift, cfg().gift);
    const r = Object.assign({}, window.WEDDING.rsvp, cfg().rsvp);
    const dl = typeof r.deadline === 'string' ? r.deadline : r.deadline.it;
    pane.innerHTML = `
      <p class="ed-note">Accendete o spegnete le parti del sito.</p>
      <div class="ed-toggles">
        ${Object.entries(A.SECTIONS).map(([k, s]) => `
          <label class="ed-toggle">
            <span>${s.label}${k === 'gift' ? ' <em>da decidere</em>' : ''}</span>
            <input type="checkbox" data-sec="${k}" ${cfg().sections[k] ? 'checked' : ''}><i></i>
          </label>
          ${k === 'gift' && cfg().sections.gift ? `
            <div class="ed-sub">
              <label>Intestatario<input data-gift="holder" value="${esc(g.holder)}"></label>
              <label>IBAN<input data-gift="iban" value="${esc(g.iban)}"></label>
              <label>Banca<input data-gift="bank" value="${esc(g.bank)}"></label>
              <label>Causale<input data-gift="reason" value="${esc(g.reason)}"></label>
            </div>` : ''}
          ${k === 'rsvp' && cfg().sections.rsvp ? `
            <div class="ed-sub">
              <label>Rispondere entro<input data-rsvp="deadline" value="${esc(dl)}"></label>
              ${(r.contacts || []).map((c, i) => `
                <div class="ed-two">
                  <label>Nome<input data-rsvp-c="${i}" data-f="name" value="${esc(c.name)}"></label>
                  <label>WhatsApp<input data-rsvp-c="${i}" data-f="phone" value="${esc(c.phone)}"></label>
                </div>`).join('')}
            </div>` : ''}
        `).join('')}
      </div>`;
  }
  panel.addEventListener('change', e => {
    const s = e.target.closest('[data-sec]');
    if (!s) return;
    cfg().sections[s.dataset.sec] = s.checked;
    commit('sections'); renderSections();
    if (s.checked) {
      const el = document.querySelector(`[data-section="${s.dataset.sec}"]`);
      if (el && el.tagName === 'SECTION') setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    }
  });
  panel.addEventListener('input', e => {
    const g = e.target.closest('[data-gift]');
    if (g) { cfg().gift[g.dataset.gift] = g.value; commit('text'); return; }
    const r = e.target.closest('[data-rsvp]');
    if (r) { cfg().rsvp.deadline = r.value; commit('text'); return; }
    const rc = e.target.closest('[data-rsvp-c]');
    if (rc) {
      const base = (cfg().rsvp.contacts || window.WEDDING.rsvp.contacts).map(c => ({ ...c }));
      base[+rc.dataset.rsvpC][rc.dataset.f] = rc.value;
      cfg().rsvp.contacts = base; commit('text');
    }
  });

  /* ---------------- TAB: Contenuti ---------------- */
  function renderContent() {
    const pane = panel.querySelector('[data-pane="contenuti"]');
    const x = cfg().extra;
    pane.innerHTML = `
      <p class="ed-note">Aggiungete i vostri posti del cuore. Con il pannello aperto, su ogni scheda del sito compare una <b>×</b> per eliminarla.</p>

      <details class="ed-acc" open>
        <summary>🍕 Aggiungi una chicca di Altamura <small>(${x.tips.length} aggiunte)</small></summary>
        <form class="ed-form" data-add="tip">
          <label>Tipo<select name="cat"><option value="food">Mangiare</option><option value="drink">Bere</option><option value="see">Vedere</option></select></label>
          <label>Nome<input name="name" required placeholder="Es. Panificio …"></label>
          <label>Descrizione<textarea name="text" rows="2" placeholder="Perché ci piace…"></textarea></label>
          <label>Link (facoltativo)<input name="url" placeholder="https://maps.google.com/…"></label>
          <button class="ed-btn">Aggiungi</button>
        </form>
      </details>

      <details class="ed-acc">
        <summary>🛏️ Aggiungi una struttura dove dormire <small>(${x.hotels.length})</small></summary>
        <form class="ed-form" data-add="hotel">
          <label>Nome<input name="name" required placeholder="Es. Hotel …"></label>
          <label>Zona / etichetta<input name="tag" placeholder="Es. Centro storico"></label>
          <label>Descrizione<textarea name="text" rows="2"></textarea></label>
          <label>Link (facoltativo)<input name="url" placeholder="https://…"></label>
          <button class="ed-btn">Aggiungi</button>
        </form>
      </details>

      <details class="ed-acc">
        <summary>📍 Aggiungi una meta in Puglia <small>(${x.trips.length})</small></summary>
        <form class="ed-form" data-add="trip">
          <label>Nome<input name="title" required placeholder="Es. Trani"></label>
          <label>Distanza<input name="dist" placeholder="Es. 60 km · 50 min"></label>
          <label>Descrizione<textarea name="text" rows="2"></textarea></label>
          <label>Foto (facoltativa)<input type="file" accept="image/*" id="edTripImg"></label>
          <button class="ed-btn">Aggiungi</button>
        </form>
      </details>

      ${cfg().hidden.length ? `<button class="ed-link" id="edUnhide">↺ Ripristina ${cfg().hidden.length} elementi eliminati</button>` : ''}
      <p class="ed-note small">I testi che aggiungete compaiono uguali in tutte le lingue. Nella versione finale li tradurremo.</p>`;
  }
  panel.addEventListener('submit', e => {
    const f = e.target.closest('[data-add]');
    if (!f) return;
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f).entries());
    const kind = f.dataset.add;
    if (kind === 'tip') cfg().extra.tips.push({ id: uid('xt'), cat: d.cat, name: d.name, text: d.text, url: d.url });
    if (kind === 'hotel') cfg().extra.hotels.push({ id: uid('xh'), name: d.name, tag: d.tag, text: d.text, url: d.url });
    if (kind === 'trip') {
      const img = $('#edTripImg', f);
      cfg().extra.trips.push({ id: uid('xp'), title: d.title, dist: d.dist, text: d.text, img: (img && img.dataset.data) || '' });
    }
    commit('lists'); renderContent();
    toast('Aggiunto ✓');
    const target = { tip: '#tipGrid', hotel: '#hotelGrid', trip: '#tripGrid' }[kind];
    const last = document.querySelector(target).lastElementChild;
    if (last) last.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-remove]');
    if (b) {
      e.preventDefault();
      const id = b.dataset.id, kind = b.dataset.remove;
      if (kind === 'hide') cfg().hidden.push(id);
      if (kind === 'x-tip') cfg().extra.tips = cfg().extra.tips.filter(x => x.id !== id);
      if (kind === 'x-hotel') cfg().extra.hotels = cfg().extra.hotels.filter(x => x.id !== id);
      if (kind === 'x-trip') cfg().extra.trips = cfg().extra.trips.filter(x => x.id !== id);
      commit('lists'); renderContent(); toast('Eliminato · si può ripristinare da “Contenuti”');
      return;
    }
    if (e.target.closest('#edUnhide')) { cfg().hidden = []; commit('lists'); renderContent(); }
  });

  /* ---------------- TAB: Invia scelte ---------------- */
  function summary() {
    const c = cfg();
    const th = A.THEMES[c.theme];
    const col = A.currentColors();
    const lines = [
      '💍 SCELTE SITO MATRIMONIO — Alex & Angela',
      '',
      `Mockup: ${Object.keys(A.THEMES).indexOf(c.theme) + 1} · ${th.label}`,
      `Caratteri: ${A.FONT_PAIRS[A.currentFonts()].label}`,
      `Colori: girasole ${col.accent} · grano ${col.accent2} · sfondo ${col.bg} · testo ${col.ink} · argento ${col.metal}`,
      '',
      'Sezioni:',
      ...Object.entries(A.SECTIONS).map(([k, s]) => `  ${c.sections[k] ? '✅' : '⬜'} ${s.label}`),
      ''
    ];
    const changedPhotos = Object.keys(c.photos);
    lines.push(`Foto cambiate: ${changedPhotos.length ? changedPhotos.map(s => A.PHOTO_SLOTS[s].label).join(', ') : 'nessuna'}`);
    if (c.hidden.length) lines.push(`Elementi eliminati: ${c.hidden.join(', ')}`);
    if (c.extra.tips.length) lines.push('Chicche aggiunte:', ...c.extra.tips.map(x => `  • ${x.name} — ${x.text}${x.url ? ' (' + x.url + ')' : ''}`));
    if (c.extra.hotels.length) lines.push('Strutture aggiunte:', ...c.extra.hotels.map(x => `  • ${x.name} — ${x.text}${x.url ? ' (' + x.url + ')' : ''}`));
    if (c.extra.trips.length) lines.push('Mete aggiunte:', ...c.extra.trips.map(x => `  • ${x.title} (${x.dist}) — ${x.text}`));
    if (c.sections.rsvp) { const r = Object.assign({}, window.WEDDING.rsvp, c.rsvp); lines.push('', `RSVP entro: ${typeof r.deadline === 'string' ? r.deadline : r.deadline.it} · ${(r.contacts || []).map(x => x.name + ' ' + x.phone).join(' · ')}`); }
    if (c.sections.gift) { const g = Object.assign({}, window.WEDDING.gift, c.gift); lines.push('', `IBAN: ${g.holder} · ${g.iban} · ${g.bank} · ${g.reason}`); }
    return lines.join('\n');
  }

  function renderSave() {
    const pane = panel.querySelector('[data-pane="salva"]');
    pane.innerHTML = `
      <p class="ed-note">Tutte le modifiche sono già <b>salvate automaticamente</b> in questo browser. Quando avete deciso, mandate le scelte al testimone:</p>
      <ol class="ed-note">
        <li>premete <b>Invia su WhatsApp</b> e scegliete il testimone come destinatario;</li>
        <li>mandategli a parte le <b>foto originali</b> (come documento, così non perdono qualità);</li>
        <li>se volete la lista nozze, accendetela in <b>Sezioni</b> e compilate l’IBAN prima di inviare: finisce nel riepilogo.</li>
      </ol>
      <div class="ed-stack">
        <button class="ed-btn big" id="edWa">💬 Invia su WhatsApp</button>
        <button class="ed-btn big ghost" id="edCopy">📋 Copia riepilogo</button>
        <button class="ed-btn big ghost" id="edDownload">⬇️ Scarica file scelte (con le foto)</button>
        <label class="ed-btn big ghost">⬆️ Carica un file scelte<input type="file" accept="application/json,.json" id="edImport" hidden></label>
        <button class="ed-btn big ghost" id="edGuest">👀 Guarda come un invitato</button>
      </div>
      <pre class="ed-pre">${esc(summary())}</pre>
      <button class="ed-link danger" id="edResetAll">Ripristina tutto come all’inizio</button>`;
  }

  panel.addEventListener('click', async e => {
    if (e.target.closest('#edWa')) {
      window.open('https://wa.me/?text=' + encodeURIComponent(summary()), '_blank', 'noopener');
    }
    if (e.target.closest('#edCopy')) {
      const txt = summary();
      try { await navigator.clipboard.writeText(txt); toast('Riepilogo copiato ✓'); }
      catch (_) { toast('Copia non riuscita: selezionate il testo qui sotto'); }
    }
    if (e.target.closest('#edDownload')) {
      const blob = new Blob([JSON.stringify(cfg(), null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `scelte-sito-alex-angela-mockup-${cfg().theme}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }
    if (e.target.closest('#edGuest')) enterGuest();
    if (e.target.closest('#edResetAll')) {
      if (!confirm('Cancellare tutte le personalizzazioni (foto, colori, aggiunte)?')) return;
      A.config = A.defaultConfig();
      commit(); renderAll(); syncDock(); toast('Ripristinato');
    }
  });
  panel.addEventListener('change', e => {
    const imp = e.target.closest('#edImport');
    if (!imp || !imp.files[0]) return;
    const fr = new FileReader();
    fr.onload = () => {
      try {
        const data = JSON.parse(fr.result);
        A.config = Object.assign(A.defaultConfig(), data);
        commit(); renderAll(); syncDock(); toast('Scelte caricate ✓');
      } catch (_) { toast('File non valido'); }
    };
    fr.readAsText(imp.files[0]);
  });

  function enterGuest() {
    closePanel();
    document.body.classList.add('guest-preview');
    toast('Anteprima invitato · premi “Mostra strumenti” per tornare');
  }
  function exitGuest() { document.body.classList.remove('guest-preview'); }
  guestBtn.addEventListener('click', exitGuest);

  /* ---------------- Avvio ---------------- */
  function renderAll() { renderStyle(); renderPhotos(); renderSections(); renderContent(); renderSave(); }
  panel.querySelector('.ed-tabs').addEventListener('click', e => { if (e.target.closest('[data-tab="salva"]')) renderSave(); });
  renderAll();
  syncDock();
  document.body.classList.add('has-editor');

  // primo accesso: piccolo suggerimento
  if (!localStorage.getItem('aa-editor-hint')) {
    setTimeout(() => toast('👋 Provate i 3 mockup qui sotto e poi “Personalizza”'), 1200);
    localStorage.setItem('aa-editor-hint', '1');
  }
})();
