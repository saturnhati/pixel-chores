/* ============ Pixel Chores — logica app ============ */
(function () {
  'use strict';

  const P = window.PIXEL;
  const STORE_KEY = 'pixel-chores:v1';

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
      daily: {},   // 'YYYY-MM-DD' -> { choreId: [0,1,...] }
      tally: {}    // 'YYYY-MM' | 'YYYY-Www' -> { choreId: count }
    };
    save();
  }

  let state = load();
  if (!state || !Array.isArray(state.chores)) seed();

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

  /* ---------- cat / streak / speech ---------- */
  const SPEECH = {
    happy: 'tutto fatto, gg!',
    neutral: 'quasi lì...',
    sleepy: 'dai, si comincia!'
  };
  function computeStreak() {
    let s = 0;
    const d = new Date();
    if (!isDayDone(todayKey())) d.setDate(d.getDate() - 1);
    while (isDayDone(dateKey(d))) { s++; d.setDate(d.getDate() - 1); }
    return s;
  }
  function refreshMotivation() {
    const dailies = state.chores.filter(c => c.section === 'daily' && c.kind === 'daily');
    const doneCount = dailies.filter(isDailyChoreDone).length;
    let mood = 'sleepy';
    if (doneCount === dailies.length && dailies.length > 0) mood = 'happy';
    else if (doneCount > 0) mood = 'neutral';

    renderPixel(document.getElementById('cat'), P.CATS[mood], 6);
    document.getElementById('speech').textContent = SPEECH[mood];
    document.getElementById('streak-num').textContent = computeStreak();
    renderPixel(document.getElementById('streak-star'), P.ICONS.star, 3);
  }

  /* ---------- rendering sezioni ---------- */
  const collapsed = {};
  function render() {
    const main = document.getElementById('sections');
    main.innerHTML = '';

    P.SECTIONS.forEach(sec => {
      const chores = state.chores.filter(c => c.section === sec.id);
      if (!chores.length) return;

      const secEl = document.createElement('div');
      secEl.className = 'section';

      const head = document.createElement('div');
      head.className = 'sec-head ' + sec.cls;

      const icon = document.createElement('span');
      icon.className = 'pixel';
      head.appendChild(icon);
      renderPixel(icon, P.ICONS[sec.icon], 3);

      const t = document.createElement('span');
      t.className = 't';
      t.textContent = sec.title;
      head.appendChild(t);

      const pct = document.createElement('span');
      pct.className = 'pct';
      head.appendChild(pct);

      const body = document.createElement('div');
      body.className = 'sec-body' + (collapsed[sec.id] ? ' collapsed' : '');

      let done = 0, total = 0;
      chores.forEach(chore => {
        const row = document.createElement('div');
        row.className = 'chore';

        const nm = document.createElement('span');
        nm.className = 'name';
        nm.textContent = chore.name;
        row.appendChild(nm);

        if (chore.kind === 'daily') {
          const arr = dailyArr(chore);
          const boxesWrap = document.createElement('span');
          boxesWrap.className = 'boxes';
          arr.forEach((v, i) => {
            const b = document.createElement('span');
            b.className = 'box sm' + (v ? ' filled' : '');
            b.addEventListener('click', () => {
              arr[i] = v ? 0 : 1;
              save();
              refreshMotivation();
              render();
            });
            boxesWrap.appendChild(b);
          });
          row.appendChild(boxesWrap);

          total += 1;
          if (isDailyChoreDone(chore)) { done += 1; row.classList.add('done'); }
        } else {
          const max = chore.max || 1;
          const count = tallyCount(chore);
          const boxesWrap = document.createElement('span');
          boxesWrap.className = 'boxes';
          for (let i = 0; i < max; i++) {
            const b = document.createElement('span');
            b.className = 'box sm' + (i < count ? ' filled' : '');
            b.addEventListener('click', () => {
              setTally(chore, i < count ? i : i + 1);
              save();
              render();
            });
            boxesWrap.appendChild(b);
          }
          const clear = document.createElement('button');
          clear.className = 'tally-clear';
          clear.textContent = '✕';
          clear.title = 'Azzera';
          clear.addEventListener('click', () => { setTally(chore, 0); save(); render(); });
          boxesWrap.appendChild(clear);
          row.appendChild(boxesWrap);

          total += max;
          done += count;
          if (count >= max && max > 0) row.classList.add('done');
        }

        body.appendChild(row);
      });

      pct.textContent = (total > 0 ? Math.round(done / total * 100) : 0) + '%';

      head.addEventListener('click', () => {
        collapsed[sec.id] = !collapsed[sec.id];
        render();
      });

      secEl.appendChild(head);
      secEl.appendChild(body);
      main.appendChild(secEl);
    });
  }

  /* ---------- date label ---------- */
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
  function renderChoreList() {
    const list = document.getElementById('chore-list');
    list.innerHTML = '';
    state.chores.forEach(chore => {
      const row = document.createElement('div');
      row.className = 'chore-row';

      const name = document.createElement('input');
      name.type = 'text'; name.value = chore.name;
      name.addEventListener('change', () => { chore.name = name.value || chore.name; save(); });

      const sec = document.createElement('select');
      populateSectionSelect(sec); sec.value = chore.section;
      sec.addEventListener('change', () => { chore.section = sec.value; save(); });

      const boxes = document.createElement('input');
      boxes.type = 'number'; boxes.min = '1'; boxes.max = '9';
      boxes.value = chore.kind === 'daily' ? (chore.boxes || 1) : (chore.max || 1);
      boxes.addEventListener('change', () => {
        const n = Math.max(1, Math.min(9, parseInt(boxes.value, 10) || 1));
        if (chore.kind === 'daily') chore.boxes = n; else chore.max = n;
        boxes.value = n; save();
      });

      const del = document.createElement('button');
      del.textContent = '✕';
      del.addEventListener('click', () => {
        state.chores = state.chores.filter(c => c.id !== chore.id);
        save(); renderChoreList(); render(); refreshMotivation();
      });

      row.appendChild(name); row.appendChild(sec); row.appendChild(boxes); row.appendChild(del);
      list.appendChild(row);
    });

    populateSectionSelect(document.getElementById('add-section'));
  }

  /* ---------- init ---------- */
  function init() {
    refreshDate();
    render();
    refreshMotivation();

    document.getElementById('btn-settings').addEventListener('click', openSettings);
    document.getElementById('btn-close').addEventListener('click', closeSettings);
    document.getElementById('overlay').addEventListener('click', (e) => { if (e.target === document.getElementById('overlay')) closeSettings(); });

    document.getElementById('btn-reset-day').addEventListener('click', () => {
      if (!confirm('Azzera le spunte di oggi?')) return;
      delete state.daily[todayKey()];
      save(); render(); refreshMotivation();
    });

    document.getElementById('add-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('add-name').value.trim();
      if (!name) return;
      const section = document.getElementById('add-section').value;
      const kind = document.getElementById('add-kind').value;
      const n = Math.max(1, Math.min(9, parseInt(document.getElementById('add-boxes').value, 10) || 1));
      const chore = { id: 'c-' + Date.now(), section, kind, name };
      if (kind === 'daily') chore.boxes = n; else chore.max = n;
      state.chores.push(chore);
      save(); renderChoreList(); render(); refreshMotivation();
      document.getElementById('add-name').value = '';
    });

    document.getElementById('btn-export').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'pixel-chores-backup.json';
      a.click();
      URL.revokeObjectURL(a.href);
    });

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
          save(); renderChoreList(); render(); refreshMotivation();
        } catch (err) { alert('File non valido.'); }
      };
      reader.readAsText(f);
    });

    document.getElementById('btn-reset-all').addEventListener('click', () => {
      if (!confirm('Ripristinare TUTTO ai valori di default? Perderai spunte e chore personalizzate.')) return;
      localStorage.removeItem(STORE_KEY);
      seed(); renderChoreList(); render(); refreshMotivation(); refreshDate();
    });

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(() => {});
      });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
