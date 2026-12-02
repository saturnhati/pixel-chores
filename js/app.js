/* ============ Pixel Chores — logica app ============ */
(function () {
  'use strict';

  const P = window.PIXEL;
  const STORE_KEY = 'pixel-chores:v1';
  const THEME_KEY = 'pixel-chores:theme';
  const LAST_EXPORT_KEY = 'pixel-chores:last-export';
  const BACKUP_SNOOZE_KEY = 'pixel-chores:backup-snooze';
  const BACKUP_DAYS = 30;
  const BACKUP_SNOOZE_DAYS = 7;

  /* ---------- storage ---------- */
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return null;
  }
  function save() {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  }
  function seed() {
    state = {
      chores: P.DEFAULT_CHORES.map(c => Object.assign({}, c)),
      daily: {},
      tally: {},
      bestStreak: 0
    };
    save();
  }

  let state = load();
  if (!state || !Array.isArray(state.chores)) seed();
  if (typeof state.bestStreak !== 'number') { state.bestStreak = 0; save(); }

  /* ---------- theme ---------- */
  function getTheme() { return localStorage.getItem(THEME_KEY) || 'dark'; }
  const THEME_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>';
  const THEME_MOON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5 8.5 8.5 0 1 0 20.5 14.3Z"/></svg>';
  function renderThemeIcon() {
    const el = document.getElementById('theme-icon');
    if (!el) return;
    el.innerHTML = getTheme() === 'dark' ? THEME_SUN : THEME_MOON;
  }
  function applyTheme(t) {
    document.body.classList.toggle('dark', t === 'dark');
    localStorage.setItem(THEME_KEY, t);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#11160f' : '#f1ecd8');
    renderThemeIcon();
    applyBackground();
  }

  /* ---------- date helpers ---------- */
  function pad(n) { return String(n).padStart(2, '0'); }
  function dateKey(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function todayKey() { return dateKey(new Date()); }
  function monthKey(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1); }
  function isoWeek(d) {
    const x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const dayNum = x.getUTCDay() || 7;
    x.setUTCDate(x.getUTCDate() + 4 - dayNum);
    const ys = new Date(Date.UTC(x.getUTCFullYear(), 0, 1));
    const wk = Math.ceil((((x - ys) / 86400000) + 1) / 7);
    return x.getUTCFullYear() + '-W' + pad(wk);
  }
  function periodKey(sectionId) {
    const now = new Date();
    if (sectionId === 'daily') return todayKey();
    if (sectionId === 'weekly') return isoWeek(now);
    return monthKey(now);
  }
  const SECTION_BY_ID = {};
  P.SECTIONS.forEach(s => { SECTION_BY_ID[s.id] = s; });

  /* ---------- state access ---------- */
  function dailyArr(chore) {
    const k = todayKey();
    if (!state.daily[k]) state.daily[k] = {};
    if (!state.daily[k][chore.id]) state.daily[k][chore.id] = new Array(chore.boxes || 1).fill(0);
    return state.daily[k][chore.id];
  }
  function tallyCount(chore) {
    const k = periodKey(chore.section);
    if (!state.tally[k]) state.tally[k] = {};
    return state.tally[k][chore.id] || 0;
  }
  function setTally(chore, n) {
    const k = periodKey(chore.section);
    if (!state.tally[k]) state.tally[k] = {};
    state.tally[k][chore.id] = Math.max(0, Math.min(chore.max || 1, n));
  }
  function isDailyChoreDone(chore) {
    return dailyArr(chore).every(v => v === 1);
  }
  function isDayDone(k) {
    const dailies = state.chores.filter(c => c.section === 'daily' && c.kind === 'daily');
    if (!dailies.length) return false;
    const day = state.daily[k];
    if (!day) return false;
    return dailies.every(c => (day[c.id] || []).every(v => v === 1));
  }

  /* ---------- undo ---------- */
  let undoFn = null;
  let undoTimer = null;
  function pushUndo(fn) {
    undoFn = fn;
    const t = document.getElementById('undo-toast');
    if (!t) return;
    t.classList.add('visible');
    if (undoTimer) clearTimeout(undoTimer);
    undoTimer = setTimeout(() => { t.classList.remove('visible'); undoFn = null; }, 4000);
  }
  function runUndo() {
    if (undoFn) { undoFn(); undoFn = null; }
    const t = document.getElementById('undo-toast');
    if (t) t.classList.remove('visible');
    if (undoTimer) clearTimeout(undoTimer);
  }

  /* ---------- confetti ---------- */
  function confettiBurst() {
    const layer = document.createElement('div');
    layer.className = 'confetti-layer';
    const colors = ['#6f8c12', '#a92a50', '#126b77', '#c96a0f', '#ffd23f', '#6b8cae'];
    for (let i = 0; i < 50; i++) {
      const p = document.createElement('div');
      p.className = 'confetti-piece';
      const s = 6 + Math.random() * 8;
      p.style.width = s + 'px';
      p.style.height = s + 'px';
      p.style.left = (Math.random() * 100) + '%';
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.animationDuration = (1.2 + Math.random() * 1.2) + 's';
      p.style.animationDelay = (Math.random() * 0.4) + 's';
      layer.appendChild(p);
    }
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 2800);
  }

  /* ---------- pixel render ---------- */
  function renderPixel(el, map, size) {
    const h = map.length, w = map[0].length;
    el.style.gridTemplateColumns = 'repeat(' + w + ', ' + size + 'px)';
    el.style.gridTemplateRows = 'repeat(' + h + ', ' + size + 'px)';
    el.innerHTML = '';
    for (const row of map) {
      for (const ch of row) {
        const d = document.createElement('div');
        const c = P.PALETTE[ch];
        if (c) d.style.background = c;
        el.appendChild(d);
      }
    }
  }

  /* ---------- backup reminder ---------- */
  function lastExportAt() {
    const value = Number(localStorage.getItem(LAST_EXPORT_KEY));
    return Number.isFinite(value) && value > 0 ? value : null;
  }
  function daysSince(timestamp) {
    return Math.floor((Date.now() - timestamp) / 86400000);
  }
  function hasProgress() {
    return Object.keys(state.daily || {}).length > 0
      || Object.keys(state.tally || {}).length > 0
      || (state.bestStreak || 0) > 0;
  }
  function backupInfo() {
    const at = lastExportAt();
    if (!at) return { stale: hasProgress(), label: 'mai' };
    const days = daysSince(at);
    return { stale: days >= BACKUP_DAYS, label: days === 0 ? 'oggi' : days + ' giorni fa' };
  }
  function backupSnoozed() {
    const until = Number(localStorage.getItem(BACKUP_SNOOZE_KEY));
    return Number.isFinite(until) && until > Date.now();
  }
  function exportState() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'pixel-chores-backup.json';
    a.click();
    URL.revokeObjectURL(a.href);
    localStorage.setItem(LAST_EXPORT_KEY, String(Date.now()));
    updateBackupStatus();
    const row = document.getElementById('backup-row');
    if (row) row.remove();
  }
  function updateBackupStatus() {
    const el = document.getElementById('backup-status');
    if (!el) return;
    const info = backupInfo();
    el.textContent = 'Ultimo backup: ' + info.label + (info.stale ? ' · backup consigliato' : '');
    el.classList.toggle('warn', info.stale);
  }

  /* ---------- motivation ---------- */
  const SPEECH = {
    happy: 'tutto fatto, gg!',
    neutral: 'quasi lì...',
    sleepy: 'dai, si comincia!'
  };
  let prevAllDone = null;
  function computeStreak() {
    let s = 0;
    const d = new Date();
    if (!isDayDone(todayKey())) d.setDate(d.getDate() - 1);
    while (isDayDone(dateKey(d))) { s++; d.setDate(d.getDate() - 1); }
    return s;
  }
  const CAT_ART = {
    neutral: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14 24 12 10 26 18h12l14-8-2 14v14c0 10-8 16-18 16s-18-6-18-16Z"/>
      <path d="M8 34h10M8 40h10M8 46l10-2"/>
      <path d="M56 34H46M56 40H46M56 46l-10-2"/>
      <circle cx="24" cy="32" r="2" fill="currentColor" stroke="none"/>
      <circle cx="40" cy="32" r="2" fill="currentColor" stroke="none"/>
      <path d="M32 37l-2 2h4Z" fill="currentColor" stroke="none"/>
      <path d="M32 39v2M28 42q4 3 8 0"/>
      <circle class="cat-blush" cx="18" cy="39" r="2.4"/>
      <circle class="cat-blush" cx="46" cy="39" r="2.4"/>
    </svg>`,
    happy: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14 24 12 10 26 18h12l14-8-2 14v14c0 10-8 16-18 16s-18-6-18-16Z"/>
      <path d="M8 34h10M8 40h10M8 46l10-2"/>
      <path d="M56 34H46M56 40H46M56 46l-10-2"/>
      <path d="M20 33q4-5 8 0M36 33q4-5 8 0"/>
      <path d="M32 37l-2 2h4Z" fill="currentColor" stroke="none"/>
      <path d="M26 41q6 5 12 0"/>
      <circle class="cat-blush" cx="18" cy="39" r="2.4"/>
      <circle class="cat-blush" cx="46" cy="39" r="2.4"/>
    </svg>`,
    sleepy: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14 24 12 10 26 18h12l14-8-2 14v14c0 10-8 16-18 16s-18-6-18-16Z"/>
      <path d="M8 34h10M8 40h10M8 46l10-2"/>
      <path d="M56 34H46M56 40H46M56 46l-10-2"/>
      <path d="M20 32h8M36 32h8"/>
      <path d="M32 37l-2 2h4Z" fill="currentColor" stroke="none"/>
      <path d="M29 41q3 2 6 0"/>
      <circle class="cat-blush" cx="18" cy="39" r="2.4"/>
      <circle class="cat-blush" cx="46" cy="39" r="2.4"/>
    </svg>`
  };
  function renderMotivation() {
    const dailies = state.chores.filter(c => c.section === 'daily' && c.kind === 'daily');
    const doneCount = dailies.filter(isDailyChoreDone).length;
    let mood = 'sleepy';
    if (doneCount === dailies.length && dailies.length > 0) mood = 'happy';
    else if (doneCount > 0) mood = 'neutral';

    const cur = computeStreak();
    if (cur > state.bestStreak) { state.bestStreak = cur; save(); }

    document.getElementById('cat').innerHTML = CAT_ART[mood];
    document.getElementById('speech').textContent = SPEECH[mood];
    document.getElementById('streak-num').textContent = cur;
    document.getElementById('record-num').textContent = 'RECORD ' + state.bestStreak;
    renderPixel(document.getElementById('streak-star'), P.ICONS.star, 3);

    const allDone = doneCount === dailies.length && dailies.length > 0;
    if (allDone && prevAllDone === false) confettiBurst();
    prevAllDone = allDone;
  }

  /* ---------- chore row ---------- */
  function buildChoreRow(chore) {
    const row = document.createElement('div');
    row.className = 'chore';

    const wrap = document.createElement('span');
    wrap.className = 'name-wrap';
    const nm = document.createElement('span');
    nm.className = 'name';
    nm.textContent = chore.name;
    wrap.appendChild(nm);
    if (chore.note) {
      const note = document.createElement('span');
      note.className = 'note';
      note.textContent = chore.note;
      wrap.appendChild(note);
    }
    row.appendChild(wrap);

    if (chore.kind === 'daily') {
      const arr = dailyArr(chore);
      const boxes = document.createElement('span');
      boxes.className = 'boxes';
      arr.forEach((v, i) => {
        const b = document.createElement('span');
        b.className = 'box sm' + (v ? ' filled' : '');
        b.addEventListener('click', () => {
          const prev = arr.slice();
          arr[i] = v ? 0 : 1;
          save(); renderAll();
          pushUndo(() => { state.daily[todayKey()][chore.id] = prev; save(); renderAll(); });
        });
        boxes.appendChild(b);
      });
      row.appendChild(boxes);
      if (isDailyChoreDone(chore)) row.classList.add('done');
    } else {
      const max = chore.max || 1;
      const count = tallyCount(chore);
      const boxes = document.createElement('span');
      boxes.className = 'boxes';
      for (let i = 0; i < max; i++) {
        const b = document.createElement('span');
        b.className = 'box sm' + (i < count ? ' filled' : '');
        b.addEventListener('click', () => {
          const k = periodKey(chore.section);
          const prev = tallyCount(chore);
          setTally(chore, i < count ? i : i + 1);
          save(); renderAll();
          pushUndo(() => { if (!state.tally[k]) state.tally[k] = {}; state.tally[k][chore.id] = prev; save(); renderAll(); });
        });
        boxes.appendChild(b);
      }
      const clear = document.createElement('button');
      clear.className = 'tally-clear';
      clear.textContent = '✕';
      clear.title = 'Azzera';
      clear.addEventListener('click', () => {
        const k = periodKey(chore.section);
        const prev = tallyCount(chore);
        setTally(chore, 0); save(); renderAll();
        pushUndo(() => { if (!state.tally[k]) state.tally[k] = {}; state.tally[k][chore.id] = prev; save(); renderAll(); });
      });
      boxes.appendChild(clear);
      row.appendChild(boxes);
      if (count >= max && max > 0) row.classList.add('done');
    }

    return row;
  }

  /* ---------- sezioni ---------- */
  function buildSection(sec) {
    const chores = state.chores.filter(c => c.section === sec.id);
    if (!chores.length) return null;

    const el = document.createElement('div');
    el.className = 'section';

    const head = document.createElement('div');
    head.className = 'sec-head ' + sec.cls;
    const icon = document.createElement('span');
    icon.className = 'pixel';
    renderPixel(icon, P.ICONS[sec.icon], 3);
    const t = document.createElement('span');
    t.className = 't';
    t.textContent = sec.title;
    const pct = document.createElement('span');
    pct.className = 'pct';
    head.appendChild(icon); head.appendChild(t); head.appendChild(pct);

    const body = document.createElement('div');
    body.className = 'sec-body';
    let done = 0, total = 0;
    chores.forEach(c => {
      body.appendChild(buildChoreRow(c));
      if (c.kind === 'daily') {
        total += 1;
        if (isDailyChoreDone(c)) done += 1;
      } else {
        const m = c.max || 1;
        total += m;
        done += tallyCount(c);
      }
    });
    pct.textContent = (total > 0 ? Math.round(done / total * 100) : 0) + '%';

    el.appendChild(head);
    el.appendChild(body);
    return el;
  }

  /* ---------- views ---------- */
  function renderView(viewId, sectionIds) {
    const container = document.getElementById('view-' + viewId);
    container.innerHTML = '';
    sectionIds.forEach(sid => {
      const el = buildSection(SECTION_BY_ID[sid]);
      if (el) container.appendChild(el);
    });
  }

  function nextTasks() {
    return state.chores.filter(c => c.section === 'daily' && !isDailyChoreDone(c));
  }

  function renderHome() {
    const c = document.getElementById('view-home');
    c.innerHTML = '';

    const hero = document.createElement('div');
    hero.className = 'hero';
    const cat = document.createElement('div');
    cat.className = 'cat'; cat.id = 'cat';
    const speech = document.createElement('div');
    speech.className = 'speech'; speech.id = 'speech';
    const streak = document.createElement('div');
    streak.className = 'streak';
    const star = document.createElement('span');
    star.className = 'pixel'; star.id = 'streak-star';
    const num = document.createElement('span');
    num.className = 'streak-num'; num.id = 'streak-num';
    const lab = document.createElement('span');
    lab.textContent = 'giorni di fila';
    streak.appendChild(star); streak.appendChild(num); streak.appendChild(lab);
    const record = document.createElement('div');
    record.className = 'record';
    const trophy = document.createElement('span');
    trophy.className = 'pixel';
    renderPixel(trophy, P.ICONS.trophy, 4);
    const recNum = document.createElement('span');
    recNum.id = 'record-num';
    record.appendChild(trophy); record.appendChild(recNum);
    hero.appendChild(cat); hero.appendChild(speech); hero.appendChild(streak); hero.appendChild(record);

    const info = backupInfo();
    if (info.stale && !backupSnoozed()) {
      const row = document.createElement('div');
      row.className = 'backup-row';
      row.id = 'backup-row';
      const text = document.createElement('span');
      text.textContent = 'Backup consigliato (' + info.label + ')';
      const exportBtn = document.createElement('button');
      exportBtn.type = 'button';
      exportBtn.textContent = 'Esporta ora';
      exportBtn.addEventListener('click', exportState);
      const dismiss = document.createElement('button');
      dismiss.type = 'button';
      dismiss.className = 'backup-dismiss';
      dismiss.setAttribute('aria-label', 'Posticipa');
      dismiss.textContent = '✕';
      dismiss.addEventListener('click', () => {
        localStorage.setItem(BACKUP_SNOOZE_KEY, String(Date.now() + BACKUP_SNOOZE_DAYS * 86400000));
        row.remove();
      });
      row.appendChild(text); row.appendChild(exportBtn); row.appendChild(dismiss);
      hero.appendChild(row);
    }

    c.appendChild(hero);

    const title = document.createElement('div');
    title.className = 'mini-title';
    title.textContent = 'DA FARE OGGI';
    c.appendChild(title);

    const list = document.createElement('div');
    list.id = 'next-list';
    const next = nextTasks();
    if (!next.length) {
      const e = document.createElement('div');
      e.className = 'empty';
      e.textContent = 'Niente da fare! gg';
      list.appendChild(e);
    } else {
      next.forEach(ch => list.appendChild(buildChoreRow(ch)));
    }
    c.appendChild(list);

    const btn = document.createElement('button');
    btn.className = 'ghost';
    btn.textContent = '↺ Azzera oggi';
    btn.addEventListener('click', () => {
      if (confirm('Azzera le spunte di oggi?')) {
        delete state.daily[todayKey()];
        save(); renderAll();
      }
    });
    c.insertBefore(btn, list);

    const fabWrap = document.createElement('div');
    fabWrap.className = 'fab-wrap';

    const form = document.createElement('form');
    form.className = 'quick-add';
    const qi = document.createElement('input');
    qi.type = 'text'; qi.placeholder = 'nuovo task di oggi…';
    const ok = document.createElement('button');
    ok.type = 'submit'; ok.textContent = '+';
    form.appendChild(qi); form.appendChild(ok);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = qi.value.trim();
      if (!name) return;
      state.chores.push({ id: 'c-' + Date.now(), section: 'daily', kind: 'daily', boxes: 1, name });
      save(); renderAll();
    });

    fabWrap.appendChild(form);
    c.appendChild(fabWrap);
  }

  function renderAll() {
    renderHome();
    renderMotivation();
    renderView('today', ['daily']);
    renderView('week', ['weekly', 'monthly']);
    renderView('extra', ['whenever', 'bins']);
    updateBackupStatus();
  }

  /* ---------- tabs ---------- */
  const TABS = [
    { id: 'home',  label: 'HOME',      icon: 'house',    src: 'icons/tabs/home.svg',     color: '#6f8c12' },
    { id: 'today', label: 'OGGI',      icon: 'sun',      src: 'icons/tabs/day.svg',      color: '#c96a0f' },
    { id: 'week',  label: 'SETT/MESE', icon: 'calendar', src: 'icons/tabs/calendar.svg', color: '#a92a50' },
    { id: 'extra', label: 'EXTRA',     icon: 'bin',      src: 'icons/tabs/extra.svg',    color: '#126b77' }
  ];
  let activeView = 'home';
  function makeTabIcon(tb) {
    const img = document.createElement('img');
    img.className = 'tab-icon';
    img.src = tb.src;
    img.alt = tb.label;
    img.addEventListener('error', () => {
      const span = document.createElement('span');
      span.className = 'pixel';
      renderPixel(span, P.ICONS[tb.icon], 4);
      img.replaceWith(span);
    });
    return img;
  }
  function buildTabs() {
    const bar = document.getElementById('tabbar');
    bar.innerHTML = '';
    TABS.forEach(tb => {
      const b = document.createElement('button');
      b.className = 'tab' + (tb.id === activeView ? ' active' : '');
      b.dataset.view = tb.id;
      b.dataset.color = tb.color;
      b.style.setProperty('--tab-color', tb.color);
      b.appendChild(makeTabIcon(tb));
      const label = document.createElement('span');
      label.className = 'label';
      label.textContent = tb.label;
      b.appendChild(label);
      b.addEventListener('click', () => switchTab(tb.id));
      bar.appendChild(b);
    });
  }
  function hexToRgb(hex) {
    const h = hex.replace('#', '');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function applyBackground() {
    const tb = TABS.find(t => t.id === activeView);
    if (!tb) return;
    const rgb = hexToRgb(tb.color);
    const tint = 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',';
    const base = getTheme() === 'dark' ? '#050908' : '#f4f7ef';
    const alpha = getTheme() === 'dark' ? '.24' : '.12';
    document.body.style.background = 'radial-gradient(circle at 50% 0%, ' + tint + alpha + ') 0%, ' + tint + '0) 55%), ' + base;
  }
  function switchTab(id) {
    activeView = id;
    document.querySelectorAll('.tab').forEach(t => {
      const active = t.dataset.view === id;
      t.classList.toggle('active', active);
      const c = t.dataset.color;
      const label = t.querySelector('.label');
      if (label) label.style.color = active ? c : '';
      t.style.background = active ? (c + '18') : '';
    });
    applyBackground();
    ['home', 'today', 'week', 'extra'].forEach(v => {
      document.getElementById('view-' + v).classList.toggle('hidden', v !== id);
    });
  }

  /* ---------- date ---------- */
  function refreshDate() {
    document.getElementById('date-label').textContent =
      new Date().toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' });
  }

  /* ---------- settings ---------- */
  function populateSectionSelect(sel) {
    sel.innerHTML = '';
    P.SECTIONS.forEach(s => {
      const o = document.createElement('option');
      o.value = s.id; o.textContent = s.title;
      sel.appendChild(o);
    });
  }
  function openSettings() {
    document.getElementById('overlay').classList.remove('hidden');
    renderChoreList();
  }
  function closeSettings() {
    document.getElementById('overlay').classList.add('hidden');
  }
  function moveChoreAfter(chore, afterId) {
    const arr = state.chores;
    arr.splice(arr.indexOf(chore), 1);
    const after = arr.findIndex(c => c.id === afterId);
    arr.splice(after + 1, 0, chore);
  }
  function moveChoreToSectionTop(chore) {
    const arr = state.chores;
    arr.splice(arr.indexOf(chore), 1);
    const first = arr.findIndex(c => c.section === chore.section);
    if (first === -1) arr.push(chore); else arr.splice(first, 0, chore);
  }

  function buildEditorRow(chore) {
    const row = document.createElement('div');
    row.className = 'swipe-row';
    row.dataset.id = chore.id;
    row.dataset.section = chore.section;

    const del = document.createElement('button');
    del.className = 'swipe-del';
    del.textContent = 'Elimina';
    del.addEventListener('click', () => {
      state.chores = state.chores.filter(c => c.id !== chore.id);
      save(); renderChoreList(); renderAll();
    });

    const content = document.createElement('div');
    content.className = 'swipe-content';

    const lines = document.createElement('div');
    lines.className = 'cr-lines';

    const l1 = document.createElement('div');
    l1.className = 'cr-line cr-line-top';
    const name = document.createElement('input');
    name.type = 'text'; name.value = chore.name;
    name.addEventListener('change', () => { chore.name = name.value || chore.name; save(); });
    const sec = document.createElement('select');
    populateSectionSelect(sec); sec.value = chore.section;
    sec.addEventListener('change', () => { chore.section = sec.value; save(); renderChoreList(); });
    const boxes = document.createElement('input');
    boxes.type = 'number'; boxes.min = '1'; boxes.max = '9';
    boxes.value = chore.kind === 'daily' ? (chore.boxes || 1) : (chore.max || 1);
    boxes.addEventListener('change', () => {
      const n = Math.max(1, Math.min(9, parseInt(boxes.value, 10) || 1));
      if (chore.kind === 'daily') chore.boxes = n; else chore.max = n;
      boxes.value = n; save();
    });
    l1.appendChild(name); l1.appendChild(sec); l1.appendChild(boxes);

    const l2 = document.createElement('div');
    l2.className = 'cr-line cr-line-bottom';
    const note = document.createElement('input');
    note.type = 'text'; note.placeholder = 'nota'; note.value = chore.note || '';
    note.addEventListener('change', () => { chore.note = note.value.trim() || undefined; save(); });
    l2.appendChild(note);

    lines.appendChild(l1); lines.appendChild(l2);

    const handle = document.createElement('div');
    handle.className = 'drag-handle';
    handle.textContent = '≡';

    content.appendChild(lines); content.appendChild(handle);
    row.appendChild(del); row.appendChild(content);
    return row;
  }

  function renderChoreList() {
    const list = document.getElementById('chore-list');
    list.innerHTML = '';
    P.SECTIONS.forEach(sec => {
      const chores = state.chores.filter(c => c.section === sec.id);
      if (!chores.length) return;
      const hdr = document.createElement('div');
      hdr.className = 'chore-group-title';
      hdr.textContent = sec.title;
      list.appendChild(hdr);
      chores.forEach(chore => list.appendChild(buildEditorRow(chore)));
    });
    populateSectionSelect(document.getElementById('add-section'));
  }

  function commitDrag(row) {
    const id = row.dataset.id;
    const chore = state.chores.find(c => c.id === id);
    if (!chore) return;
    const rect = row.getBoundingClientRect();
    const mid = rect.top + rect.height / 2;
    const rows = Array.from(document.querySelectorAll('#chore-list .swipe-row'))
      .filter(r => r.dataset.section === chore.section && r !== row);
    let target = null;
    rows.forEach(r => {
      const rr = r.getBoundingClientRect();
      const rm = rr.top + rr.height / 2;
      if (mid > rm) target = r;
    });
    if (!target) moveChoreToSectionTop(chore);
    else moveChoreAfter(chore, target.dataset.id);
    save(); renderChoreList(); renderAll();
  }

  function initSettingsGestures(list) {
    let drag = null;

    function cleanupDrag() {
      if (!drag) return;
      drag.row.classList.remove('dragging');
      drag.row.style.transform = '';
      drag.row.style.position = '';
      drag.row.style.zIndex = '';
    }

    list.addEventListener('pointerdown', (e) => {
      const handle = e.target.closest('.drag-handle');
      if (!handle) return;
      const row = handle.closest('.swipe-row');
      if (!row) return;
      drag = { row, startY: e.clientY, active: false, id: e.pointerId };
      try { handle.setPointerCapture(e.pointerId); } catch (err) {}
    });

    list.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dy = e.clientY - drag.startY;
      if (!drag.active && Math.abs(dy) > 6) {
        drag.active = true;
        drag.row.classList.add('dragging');
        drag.row.style.position = 'relative';
        drag.row.style.zIndex = '10';
      }
      if (drag.active) drag.row.style.transform = 'translateY(' + dy + 'px)';
    });

    list.addEventListener('pointerup', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (drag.active) commitDrag(drag.row);
      cleanupDrag();
      drag = null;
    });
    list.addEventListener('pointercancel', () => { if (drag) { cleanupDrag(); drag = null; } });

    let sw = null;
    list.addEventListener('touchstart', (e) => {
      if (e.target.closest('.drag-handle')) return;
      const content = e.target.closest('.swipe-content');
      if (!content) return;
      sw = { content, startX: e.touches[0].clientX, startY: e.touches[0].clientY, horizontal: false };
    }, { passive: true });

    list.addEventListener('touchmove', (e) => {
      if (!sw) return;
      const dx = e.touches[0].clientX - sw.startX;
      const dy = e.touches[0].clientY - sw.startY;
      if (!sw.horizontal) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        if (Math.abs(dx) <= Math.abs(dy)) { sw = null; return; }
        sw.horizontal = true;
      }
      const row = sw.content.closest('.swipe-row');
      const base = row.classList.contains('open') ? -76 : 0;
      const t = Math.max(-76, Math.min(0, base + dx));
      sw.content.style.transition = 'none';
      sw.content.style.transform = 'translateX(' + t + 'px)';
      e.preventDefault();
    }, { passive: false });

    list.addEventListener('touchend', (e) => {
      if (!sw) return;
      const dx = e.changedTouches[0].clientX - sw.startX;
      const row = sw.content.closest('.swipe-row');
      const open = row.classList.contains('open');
      list.querySelectorAll('.swipe-row.open').forEach(r => { r.classList.remove('open'); });
      if ((dx < -30) || (open && dx > 30)) row.classList.add('open');
      sw.content.style.transition = '';
      sw.content.style.transform = '';
      sw = null;
    });
  }

  /* ---------- init ---------- */
  function init() {
    buildTabs();
    switchTab('home');
    applyTheme(getTheme());
    refreshDate();
    renderAll();

    const undoBtn = document.createElement('button');
    undoBtn.className = 'undo-toast';
    undoBtn.id = 'undo-toast';
    undoBtn.textContent = '↩ Annulla';
    undoBtn.addEventListener('click', runUndo);
    document.body.appendChild(undoBtn);

    document.getElementById('btn-settings').addEventListener('click', openSettings);
    document.getElementById('btn-close').addEventListener('click', closeSettings);
    document.getElementById('btn-close-x').addEventListener('click', closeSettings);
    document.getElementById('overlay').addEventListener('click', (e) => {
      if (e.target === document.getElementById('overlay')) closeSettings();
    });

    document.getElementById('btn-theme-toggle').addEventListener('click', () => {
      applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
    });

    initSettingsGestures(document.getElementById('chore-list'));

    document.getElementById('add-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('add-name').value.trim();
      if (!name) return;
      const section = document.getElementById('add-section').value;
      const kind = document.getElementById('add-kind').value;
      const n = Math.max(1, Math.min(9, parseInt(document.getElementById('add-boxes').value, 10) || 1));
      const note = document.getElementById('add-note').value.trim();
      const chore = { id: 'c-' + Date.now(), section, kind, name };
      if (kind === 'daily') chore.boxes = n; else chore.max = n;
      if (note) chore.note = note;
      state.chores.push(chore);
      save(); renderChoreList(); renderAll();
      document.getElementById('add-name').value = '';
      document.getElementById('add-note').value = '';
    });

    document.getElementById('btn-export').addEventListener('click', exportState);

    document.getElementById('btn-import').addEventListener('click', () => {
      document.getElementById('import-file').click();
    });
    document.getElementById('import-file').addEventListener('change', (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          if (!Array.isArray(data.chores)) throw new Error('formato non valido');
          state = data;
          if (typeof state.bestStreak !== 'number') state.bestStreak = 0;
          save(); renderChoreList(); renderAll(); refreshDate();
        } catch (err) { alert('File non valido.'); }
      };
      reader.readAsText(f);
    });

    document.getElementById('btn-reset-all').addEventListener('click', () => {
      if (!confirm('Ripristinare TUTTO ai valori di default? Perderai spunte e chore personalizzate.')) return;
      localStorage.removeItem(STORE_KEY);
      seed(); renderChoreList(); renderAll(); refreshDate();
    });

    if ('serviceWorker' in navigator) {
      let updateRequested = false;
      const banner = document.getElementById('update-banner');
      const updateButton = document.getElementById('btn-update-reload');
      const dismissButton = document.getElementById('btn-update-dismiss');

      function showUpdate(registration) {
        if (!banner) return;
        banner.classList.remove('hidden');
        if (updateButton) {
          updateButton.onclick = () => {
            updateRequested = true;
            if (registration.waiting) {
              registration.waiting.postMessage({ type: 'SKIP_WAITING' });
            }
            banner.classList.add('hidden');
          };
        }
        if (dismissButton) {
          dismissButton.onclick = () => banner.classList.add('hidden');
        }
      }

      window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').then((registration) => {
          if (registration.waiting) {
            showUpdate(registration);
          }
          registration.addEventListener('updatefound', () => {
            const worker = registration.installing;
            if (!worker) return;
            worker.addEventListener('statechange', () => {
              if (worker.state === 'installed' && navigator.serviceWorker.controller) {
                showUpdate(registration);
              }
            });
          });
        }).catch(() => {});

        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (updateRequested) {
            window.location.reload();
          }
        });
      });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
