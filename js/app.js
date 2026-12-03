/* ============ Pixel Chores — logica app ============ */
(function () {
  'use strict';

  const P = window.PIXEL;
  const L = function (key, vars) { return window.I18N.t(key, vars); };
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
      chores: P.DEFAULT_CHORES.map(makeDefaultChore),
      daily: {},
      tally: {},
      bestStreak: 0
    };
    save();
  }

  let state = load();
  if (!state || !Array.isArray(state.chores)) seed();
  if (typeof state.bestStreak !== 'number') { state.bestStreak = 0; save(); }

  /* Le installazioni precedenti non avevano `defaultId`: lo ricostruiamo
     dall'id, così i nomi di default possono seguire la lingua. */
  migrateDefaultIds();

  /* ---------- theme ---------- */
  function getTheme() { return localStorage.getItem(THEME_KEY) || 'dark'; }
  const THEME_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" data-header-icon="theme"><path d="M12,22 C17.5228475,22 22,17.5228475 22,12 C22,6.4771525 17.5228475,2 12,2 C6.4771525,2 2,6.4771525 2,12 C2,17.5228475 6.4771525,22 12,22 Z M12,20 L12,4 C16.418278,4 20,7.581722 20,12 C20,16.418278 16.418278,20 12,20 Z" fill="currentColor" fill-rule="nonzero"/></svg>';
  function renderThemeIcon() {
    const el = document.getElementById('theme-icon');
    if (!el) return;
    el.innerHTML = THEME_ICON;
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

  /* ---------- i18n helpers ---------- */
  function choreName(chore) {
    return window.I18N.lang === 'en' && chore.nameEn ? chore.nameEn : chore.name;
  }
  function sectionTitle(sec) {
    return window.I18N.lang === 'en' && sec.titleEn ? sec.titleEn : sec.title;
  }
  function makeDefaultChore(chore) {
    const copy = Object.assign({}, chore);
    delete copy.nameEn;
    copy.name = choreName(chore);
    copy.defaultId = chore.id;
    return copy;
  }
  function migrateDefaultIds() {
    let changed = false;
    state.chores.forEach(function (chore) {
      if (chore.defaultId) return;
      const def = P.DEFAULT_CHORES.find(function (c) { return c.id === chore.id; });
      if (def) { chore.defaultId = def.id; changed = true; }
    });
    if (changed) save();
  }
  function localizeDefaultChores() {
    state.chores.forEach(function (chore) {
      if (!chore.defaultId) return;
      const def = P.DEFAULT_CHORES.find(function (c) { return c.id === chore.defaultId; });
      if (def) chore.name = choreName(def);
    });
    save();
  }
  function applyStaticI18n() {
    document.documentElement.lang = window.I18N.lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = L(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      el.placeholder = L(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', L(el.dataset.i18nAria));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      el.title = L(el.dataset.i18nTitle);
    });
    document.querySelectorAll('[data-i18n-content]').forEach(function (el) {
      el.setAttribute('content', L(el.dataset.i18nContent));
    });
  }
  function syncLangSwitch() {
    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === window.I18N.lang));
    });
  }
  function setLanguage(lang) {
    if (lang !== 'it' && lang !== 'en') return;
    if (lang === window.I18N.lang) return;
    window.I18N.setLang(lang);
    localizeDefaultChores();
    applyStaticI18n();
    syncLangSwitch();
    buildTabs();
    refreshDate();
    renderAll();
    const overlay = document.getElementById('overlay');
    if (!overlay.classList.contains('hidden')) renderChoreList();
    switchTab(activeView);
  }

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
    const dailies = state.chores.filter(c => c.section === 'daily' && c.kind === 'daily' && !c.date);

    if (!dailies.length) {
      return false;
    }

    const day = state.daily[k];

    if (!day) {
      return false;
    }

    return dailies.every(c => (day[c.id] || []).every(v => v === 1));
  }
  function pruneOneOffs() {
    const today = todayKey();
    const before = state.chores.length;

    state.chores = state.chores.filter(c => !c.date || c.date >= today);

    if (state.chores.length !== before) {
      save();
    }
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

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function makeSectionIcon(name) {
    const svg = document.createElementNS(SVG_NS, 'svg');

    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.setAttribute('data-icon', name);

    if (P.SECTION_ICONS[name]) {
      svg.innerHTML = P.SECTION_ICONS[name];
    }

    return svg;
  }

  function makeHeroIcon(name) {
    const svg = document.createElementNS(SVG_NS, 'svg');

    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.setAttribute('data-hero-icon', name);

    if (P.HOME_ICONS[name]) {
      svg.innerHTML = P.HOME_ICONS[name];
    }

    return svg;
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
  function backupAgeLabel(at) {
    if (!at) return L('backup.never');
    const days = daysSince(at);
    if (days === 0) return L('backup.today');
    if (days === 1) return L('backup.dayAgo');
    return L('backup.daysAgo', { n: days });
  }
  function backupInfo() {
    const at = lastExportAt();
    return {
      stale: at ? daysSince(at) >= BACKUP_DAYS : hasProgress(),
      label: backupAgeLabel(at)
    };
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
    el.textContent = L('backup.last', { label: info.label }) + (info.stale ? L('backup.recommended') : '');
    el.classList.toggle('warn', info.stale);
  }

  /* ---------- motivation ---------- */
  let prevAllDone = null;
  function computeStreak() {
    let s = 0;
    const d = new Date();
    if (!isDayDone(todayKey())) d.setDate(d.getDate() - 1);
    while (isDayDone(dateKey(d))) { s++; d.setDate(d.getDate() - 1); }
    return s;
  }
  const CAT_ART = {
    sleepy: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-cat="sad">
      <path d="M165.875 227.216C193.434 223.592 223.034 224.033 248.609 228.166"/>
      <path d="M184.149 239.202C186.305 235.44 184.042 232.185 183.532 228.691"/>
      <path d="M226.673 237.952C226.673 234.782 226.673 231.611 226.673 228.446"/>
      <path d="M166.852 169.756C168.026 164.031 166.251 157.177 165.758 152.273"/>
      <path d="M202.913 177.306C203.087 165.328 202.913 153.241 202.913 141.195"/>
      <path d="M235.45 164.76C235.082 158.095 234.905 151.463 234.905 144.78"/>
      <path d="M91.4068 153.586C42.1211 109.655 104.557 108.056 130.447 148.498"/>
      <path d="M274.791 139.562C293.247 85.053 338.23 108.027 301.693 156.399"/>
      <path d="M206.479 263.551C226.611 257.262 218.083 280.526 204.304 262.485"/>
      <path d="M210.377 276.93C202.99 287.138 198.693 288.53 192.185 291"/>
      <path d="M214.511 279.762C217.76 287.119 223.093 286.651 228.3 288.503"/>
      <path d="M119.495 243.432C104.904 241.829 85.7296 241.203 73.1145 239.686"/>
      <path d="M120.528 271.388C107.545 275.912 94.7465 280.922 81.668 285.124"/>
      <path d="M324.384 228.526C311.275 231.643 298.895 237.582 286.778 243.511"/>
      <path d="M328 269.807C316.039 268.883 303.812 268.297 286.778 269.407"/>
    </svg>`,
    neutral: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-cat="neutral">
      <path d="M104.613 165C62.4895 136.517 97.2059 92.081 125 137.46"/>
      <path d="M259 133.798C279.706 100.527 328.781 104.891 298.253 150"/>
      <path d="M161.153 159C160.362 154.1 162.845 149.364 164 145"/>
      <path d="M194 165C194.409 156.616 194.948 148.211 196 140"/>
      <path d="M228 159C228 154.661 228 150.329 228 146"/>
      <path d="M153 223C160.473 220.915 168.386 220.023 176 219"/>
      <path d="M225 219C232.895 217.426 240.281 217.931 248 219"/>
      <path d="M188 256.005C221.5 238.742 217.338 264.602 191.479 260.565"/>
      <path d="M201 267C199.054 288.306 181.973 290.175 167 283.734"/>
      <path d="M200.041 267C198.864 295.299 223.581 291.006 237 277.407"/>
      <path d="M111 243C96.3264 238.228 80.8117 237.965 66 236"/>
      <path d="M116 267C99.8675 270.808 83.7433 273.752 68 279"/>
      <path d="M293 233C304.501 229.96 315.688 225.62 327 222"/>
      <path d="M297 261C308.857 259.497 322.138 260.027 333 260.429"/>
    </svg>`,
    happy: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-cat="happy">
      <path d="M104.841 145.759C84.3825 103.24 113.976 93.8934 138.062 126.769"/>
      <path d="M278.45 125.67C310.018 85.9308 316.458 123.485 306.365 156.355"/>
      <path d="M174.149 149.888C174.479 144.709 174.812 139.541 175.142 134.374"/>
      <path d="M208.585 156.344C208.228 146.42 209.43 136.477 210.574 126.629"/>
      <path d="M241.358 149.884C243.072 144.904 242.021 139.545 242.355 134.378"/>
      <path d="M164.116 198.803C205.073 198.238 196.821 210.153 161.861 223.33"/>
      <path d="M237.844 197.687C203.614 212.709 210.546 206.414 236.697 223.526"/>
      <path d="M196.887 254.533C179.946 255.472 195.528 273.667 210.195 255.646"/>
      <path d="M193.39 286.642C181.827 291.678 175.892 289.505 167.537 282.956"/>
      <path d="M197.268 282.956C206.418 297.428 220.936 292.334 232.171 282.956"/>
      <path d="M109.366 231.278C96.7847 231.121 76.1524 227.207 68 226.11"/>
      <path d="M111.951 256.852C96.0698 257.608 82.1144 261.134 69.2927 267.182"/>
      <path d="M333 214.223C316.165 216.03 302.204 220.205 289.049 228.707"/>
      <path d="M331.965 262.448C318.367 258.875 304.68 258.572 290.599 258.572"/>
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
    document.getElementById('speech').textContent = L('speech.' + mood);
    document.getElementById('streak-num').textContent = cur;
    document.getElementById('record-num').textContent = L('home.record', { n: state.bestStreak });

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
      row.appendChild(boxes);
      if (count >= max && max > 0) row.classList.add('done');
    }

    return row;
  }

  /* ---------- sezioni ---------- */
  function buildSection(sec) {
    const chores = state.chores.filter(c => c.section === sec.id && (!c.date || c.date === todayKey()));
    if (!chores.length) return null;

    const el = document.createElement('div');
    el.className = 'section';

    const head = document.createElement('div');
    head.className = 'sec-head ' + sec.cls;
    const icon = makeSectionIcon(sec.icon);
    const t = document.createElement('span');
    t.className = 't';
    t.textContent = sectionTitle(sec);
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
    return state.chores.filter(c => c.section === 'daily' && (!c.date || c.date === todayKey()) && !isDailyChoreDone(c));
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
    const star = makeHeroIcon('star');
    star.id = 'streak-star';
    const num = document.createElement('span');
    num.className = 'streak-num'; num.id = 'streak-num';
    const lab = document.createElement('span');
    lab.textContent = L('home.streak');
    streak.appendChild(star); streak.appendChild(num); streak.appendChild(lab);
    const record = document.createElement('div');
    record.className = 'record';
    const recordIcon = makeHeroIcon('record');
    const recNum = document.createElement('span');
    recNum.id = 'record-num';
    record.appendChild(recordIcon); record.appendChild(recNum);
    hero.appendChild(cat); hero.appendChild(speech); hero.appendChild(streak); hero.appendChild(record);

    const info = backupInfo();
    if (info.stale && !backupSnoozed()) {
      const row = document.createElement('div');
      row.className = 'backup-row';
      row.id = 'backup-row';
      const text = document.createElement('span');
      text.textContent = L('backup.recommendedRow', { label: info.label });
      const exportBtn = document.createElement('button');
      exportBtn.type = 'button';
      exportBtn.textContent = L('backup.exportNow');
      exportBtn.addEventListener('click', exportState);
      const dismiss = document.createElement('button');
      dismiss.type = 'button';
      dismiss.className = 'backup-dismiss';
      dismiss.setAttribute('aria-label', L('backup.snooze'));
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
    title.textContent = L('home.todo');
    c.appendChild(title);

    const list = document.createElement('div');
    list.id = 'next-list';
    const next = nextTasks();
    if (!next.length) {
      const e = document.createElement('div');
      e.className = 'empty';
      e.textContent = L('home.empty');
      list.appendChild(e);
    } else {
      next.forEach(ch => list.appendChild(buildChoreRow(ch)));
    }
    c.appendChild(list);

    const btn = document.createElement('button');
    btn.className = 'ghost';
    btn.textContent = L('home.resetToday');
    btn.addEventListener('click', () => {
      showConfirm(L('home.resetConfirm')).then(function (ok) {
        if (!ok) {
          return;
        }

        delete state.daily[todayKey()];
        save(); renderAll();
      });
    });
    c.insertBefore(btn, list);

    const fabWrap = document.createElement('div');
    fabWrap.className = 'fab-wrap';

    const form = document.createElement('form');
    form.className = 'quick-add';
    const qi = document.createElement('input');
    qi.type = 'text'; qi.placeholder = L('home.quickAdd');
    const ok = document.createElement('button');
    ok.type = 'submit'; ok.textContent = '+';
    form.appendChild(qi); form.appendChild(ok);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = qi.value.trim();
      if (!name) return;
      state.chores.push({ id: 'c-' + Date.now(), section: 'daily', kind: 'daily', boxes: 1, name, date: todayKey() });
      save(); renderAll();
    });

    fabWrap.appendChild(form);
    c.appendChild(fabWrap);
  }

  function renderAll() {
    pruneOneOffs();
    renderHome();
    renderMotivation();
    renderView('today', ['daily']);
    renderView('week', ['weekly', 'monthly']);
    renderView('extra', ['whenever', 'bins']);
    updateBackupStatus();
  }

  /* ---------- tabs ---------- */
  const TABS = [
    { id: 'home',  key: 'tab.home',  icon: 'house',    src: 'icons/tabs/home.svg',     color: '#6f8c12' },
    { id: 'today', key: 'tab.today', icon: 'sun',      src: 'icons/tabs/day.svg',      color: '#c96a0f' },
    { id: 'week',  key: 'tab.week',  icon: 'calendar', src: 'icons/tabs/calendar.svg', color: '#a92a50' },
    { id: 'extra', key: 'tab.extra', icon: 'bin',      src: 'icons/tabs/extra.svg',    color: '#126b77' }
  ];
  let activeView = 'home';
  function makeTabIcon(tb) {
    const img = document.createElement('img');
    img.className = 'tab-icon';
    img.setAttribute('data-tab-icon', tb.id);
    img.src = tb.src;
    img.alt = L(tb.key);
    img.addEventListener('error', () => {
      const span = document.createElement('span');
      span.className = 'pixel';
      span.setAttribute('data-tab-icon', tb.id);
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
      b.dataset.active = tb.id === activeView ? 'true' : 'false';
      b.style.setProperty('--tab-color', tb.color);
      b.appendChild(makeTabIcon(tb));
      const label = document.createElement('span');
      label.className = 'label';
      label.textContent = L(tb.key);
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
      t.dataset.active = active ? 'true' : 'false';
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
      new Date().toLocaleDateString(window.I18N.lang === 'it' ? 'it-IT' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  }

  /* ---------- settings ---------- */
  function populateSectionSelect(sel) {
    sel.innerHTML = '';
    P.SECTIONS.forEach(s => {
      const o = document.createElement('option');
      o.value = s.id; o.textContent = sectionTitle(s);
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

  let dialogResolve = null;
  let dialogReturnFocus = null;

  function closeDialog(result) {
    const overlay = document.getElementById('dialog-overlay');

    if (!overlay) {
      return;
    }

    overlay.classList.add('hidden');

    const resolve = dialogResolve;
    dialogResolve = null;

    if (resolve) {
      resolve(result);
    }

    if (dialogReturnFocus && typeof dialogReturnFocus.focus === 'function') {
      dialogReturnFocus.focus();
    }

    dialogReturnFocus = null;
  }

  function showDialog(options) {
    return new Promise(function (resolve) {
      const overlay = document.getElementById('dialog-overlay');
      const title = document.getElementById('dialog-title');
      const message = document.getElementById('dialog-message');
      const cancel = document.getElementById('dialog-cancel');
      const ok = document.getElementById('dialog-ok');

      if (!overlay || !title || !message || !cancel || !ok) {
        resolve(false);

        return;
      }

      dialogReturnFocus = document.activeElement;
      dialogResolve = resolve;

      title.textContent = L(options.alert ? 'dialog.alertTitle' : 'dialog.confirmTitle');
      message.textContent = options.message;
      cancel.textContent = L('dialog.cancel');
      cancel.hidden = !!options.alert;
      ok.textContent = options.alert ? L('dialog.ok') : (options.confirmLabel || L('dialog.confirm'));
      ok.classList.toggle('danger', !!options.danger);
      overlay.classList.remove('hidden');
      ok.focus();
    });
  }

  function showConfirm(message, options) {
    const config = Object.assign({ message: message }, options || {});

    return showDialog(config);
  }

  function showAlert(message) {
    return showDialog({ message: message, alert: true });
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
    del.textContent = L('chore.delete');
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
    name.addEventListener('change', () => {
      const value = name.value.trim();
      if (value && value !== chore.name) {
        chore.name = value;
        delete chore.defaultId;
        save();
      } else {
        name.value = chore.name;
      }
    });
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
    note.type = 'text'; note.placeholder = L('chore.notePlaceholder'); note.value = chore.note || '';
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
      hdr.textContent = sectionTitle(sec);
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
    applyStaticI18n();
    syncLangSwitch();
    buildTabs();
    switchTab('home');
    applyTheme(getTheme());
    refreshDate();
    renderAll();

    const undoBtn = document.createElement('button');
    undoBtn.className = 'undo-toast';
    undoBtn.id = 'undo-toast';
    undoBtn.textContent = L('toast.undo');
    undoBtn.addEventListener('click', runUndo);
    document.body.appendChild(undoBtn);

    document.getElementById('btn-settings').addEventListener('click', openSettings);
    document.getElementById('btn-close').addEventListener('click', closeSettings);
    document.getElementById('btn-close-x').addEventListener('click', closeSettings);
    document.getElementById('overlay').addEventListener('click', (e) => {
      if (e.target === document.getElementById('overlay')) closeSettings();
    });

    document.getElementById('dialog-cancel').addEventListener('click', () => closeDialog(false));
    document.getElementById('dialog-ok').addEventListener('click', () => closeDialog(true));
    document.getElementById('dialog-overlay').addEventListener('click', (e) => {
      if (e.target === document.getElementById('dialog-overlay')) closeDialog(false);
    });

    document.addEventListener('keydown', (e) => {
      if (!dialogResolve) {
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        closeDialog(false);

        return;
      }

      if (e.key !== 'Tab') {
        return;
      }

      const overlay = document.getElementById('dialog-overlay');
      const focusable = Array.from(overlay.querySelectorAll('button:not([hidden])'));

      if (!focusable.length) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () { setLanguage(btn.dataset.lang); });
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
          if (!Array.isArray(data.chores)) throw new Error('invalid format');
          state = data;
          if (typeof state.bestStreak !== 'number') state.bestStreak = 0;
          migrateDefaultIds();
          localizeDefaultChores();
          save(); renderChoreList(); renderAll(); refreshDate();
        } catch (err) {
          showAlert(L('import.invalid'));
        }
      };
      reader.readAsText(f);
    });

    document.getElementById('btn-reset-all').addEventListener('click', () => {
      showConfirm(L('reset.confirm'), { danger: true }).then(function (ok) {
        if (!ok) {
          return;
        }

        localStorage.removeItem(STORE_KEY);
        seed(); renderChoreList(); renderAll(); refreshDate();
      });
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
