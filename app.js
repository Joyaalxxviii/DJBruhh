/* DJBruhh app: screens, recording, arranging and export */
{
  const $ = id => document.getElementById(id), $$ = q => [...document.querySelectorAll(q)];
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- instruments ---------- */
  const keysArt = (x, y, w, h, n) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--artw)"/>` + Array.from({ length: n - 1 }, (_, i) => `<path d="M${x + (i + 1) * w / n} ${y}v${h}" stroke="var(--a1)" stroke-width="1"/>` + (i % 7 === 2 || i % 7 === 6 ? '' : `<rect x="${x + (i + 1) * w / n - 2.4}" y="${y}" width="4.8" height="${h * .58}" fill="var(--artk)"/>`)).join('');
  const INST = {
    piano: { name: 'Piano', art: `<path d="M22 66V50C22 22 48 12 66 22c14 8 14 22 32 26 8 2 10 8 10 18z" fill="var(--artk)"/><path d="M28 62V50c0-20 20-28 34-21 14 8 14 21 32 26 5 1 7 3 8 7z" fill="var(--a1)"/><path d="M36 58V44M46 58V34M56 58V31M66 58V38M76 58V49M86 58V55" stroke="var(--a3)" stroke-width="1.4"/><rect x="18" y="64" width="92" height="30" rx="4" fill="var(--artk)"/>${keysArt(24, 72, 80, 17, 12)}<path d="M28 94v18M100 94v18" stroke="var(--artk)" stroke-width="7"/>` },
    guitar: { name: 'Guitar', art: `<g transform="rotate(38 60 60)"><rect x="55" y="-8" width="10" height="66" fill="var(--artk)"/><path d="M53-20h14l2 16H51z" fill="var(--a2)"/><path d="M60 48c18-6 26 4 23 15-2 7-3 9 2 16 10 16-2 35-25 35S25 95 35 79c5-7 4-9 2-16-3-11 5-21 23-15z" fill="var(--a3)"/><path d="M60 48c18-6 26 4 23 15-2 7-3 9 2 16 10 16-2 35-25 35z" fill="var(--a2)"/><circle cx="60" cy="72" r="10" fill="var(--artk)"/><rect x="48" y="93" width="24" height="5" rx="2" fill="var(--artk)"/><path d="M57-6V95M60-6V95M63-6V95" stroke="var(--artw)" stroke-width=".9"/></g>` },
    drums: { name: 'Drums', art: `<ellipse cx="60" cy="88" rx="42" ry="15" fill="var(--artk)"/><path d="M18 50h84v38a42 15 0 0 1-84 0z" fill="var(--a2)"/><path d="M60 50h42v38a42 15 0 0 1-42 15z" fill="var(--a2)"/><path d="M22 58l12 38 14-34 12 40 12-40 14 34 12-38" fill="none" stroke="var(--artw)" stroke-width="2"/><ellipse cx="60" cy="50" rx="44" ry="16" fill="var(--a3)"/><ellipse cx="60" cy="48" rx="39" ry="13" fill="var(--artw)"/><path d="M14 12l44 34M108 8L66 47" stroke="var(--a3)" stroke-width="5" stroke-linecap="round"/><circle cx="58" cy="46" r="4" fill="var(--a3)"/><circle cx="66" cy="47" r="4" fill="var(--a3)"/>` },
    sax: { name: 'Sax', art: `<path d="M28 20c10-8 20-4 20 8v52c0 24 34 24 36 0" fill="none" stroke="var(--a2)" stroke-width="17"/><path d="M28 20c10-8 20-4 20 8v52c0 24 34 24 36 0" fill="none" stroke="var(--a3)" stroke-width="12"/><path d="M75 82C77 66 72 54 62 46l46-2C98 54 91 66 93 82z" fill="var(--a3)"/><path d="M86 82c1-14 2-24 4-34l18-4C98 54 91 66 93 82z" fill="var(--a2)"/><ellipse cx="85" cy="45" rx="23" ry="6" transform="rotate(-3 85 45)" fill="var(--a1)"/><path d="M30 19l-14 7" stroke="var(--artk)" stroke-width="8" stroke-linecap="round"/><g fill="var(--artw)"><circle cx="48" cy="38" r="4"/><circle cx="48" cy="51" r="4"/><circle cx="48" cy="64" r="4"/><circle cx="49" cy="78" r="4"/></g>` },
    bass: { name: 'Bass', art: `<g transform="rotate(38 60 60)"><rect x="55" y="-22" width="10" height="86" fill="var(--a3)"/><path d="M52-36h13l5 18H54z" fill="var(--artk)"/><path d="M50 60c-6-12-20-14-18-2 1 8 4 12 1 20-6 16 4 34 27 34s33-18 27-34c-3-8 0-10 1-18 2-10-12-10-18 0z" fill="var(--a2)"/><path d="M60 62h10c6-10 20-10 18 0-1 8-4 10-1 18 6 16-4 32-27 32z" fill="var(--a2)"/><path d="M46 70h28l3 22H48z" fill="var(--artw)"/><rect x="49" y="80" width="22" height="6" rx="2" fill="var(--artk)"/><rect x="50" y="98" width="20" height="5" fill="var(--a3)"/><path d="M57-18V98M60-18V98M63-18V98" stroke="var(--artk)" stroke-width="1"/></g>` },
    synth: { name: 'Synth', art: `<path d="M10 40l100-12v62L10 104z" fill="var(--artk)"/><path d="M10 40l100-12v24L10 66z" fill="var(--a1)"/><g fill="var(--artw)"><circle cx="24" cy="51" r="5"/><circle cx="40" cy="49" r="5"/><circle cx="56" cy="47" r="5"/></g><path d="M24 51l3-4M40 49l-3-4M56 47v-5" stroke="var(--a1)" stroke-width="2"/><path d="M70 38l32-4v12l-32 4z" fill="var(--a3)"/><path d="M74 44l5-4 5 6 5-7 5 5 4-4" fill="none" stroke="var(--a1)" stroke-width="1.6"/><g transform="skewY(-7) translate(0 9)">${keysArt(15, 62, 90, 30, 13)}</g>` },
    clip: { name: 'Import' }
  };
  const artOf = i => `<svg viewBox="0 0 120 120" aria-hidden="true">${INST[i].art}</svg>`;
  const DRUMS = [[36, 'Kick', 'a'], [38, 'Snare', 's'], [42, 'Hi-hat', 'd'], [46, 'Open hat', 'f'], [39, 'Clap', 'g'], [45, 'Low tom', 'h'], [50, 'High tom', 'j'], [49, 'Crash', 'k']];
  const NAMES = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
  const CHORDS = [['Am', '45,52,57,60,64'], ['F', '41,48,53,57,60,65'], ['C', '48,52,55,60,64'], ['G', '43,47,50,55,59,67'], ['Dm', '50,57,62,65'], ['Em', '40,47,52,55,59,64']];

  /* ---------- state ---------- */
  const KEY = 'djbruhh-v1';
  let S = { mode: 'beginner', meter: '4/4', bpm: 96, title: 'My first track', slots: 8, samples: [], look: { mode: 'bw', h: 210, s: 90 } };
  let cur = null, undo = [], oct = 0;
  const clips = {};                       // imported audio, decoded
  const pro = () => S.mode === 'pro';
  const M = () => ({ '4/4': [4, 1], '3/4': [3, 1], '2/4': [2, 1], '6/8': [6, .5] })[S.meter];
  const perBar = () => M()[0], unit = () => 60 / S.bpm * M()[1];   // seconds per count
  const lenOf = s => s.bars * perBar(), slotLen = () => 2 * perBar();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  // imported files live in IndexedDB because they are too big for localStorage
  const idb = new Promise(res => { try { const r = indexedDB.open('djbruhh', 1); r.onupgradeneeded = () => r.result.createObjectStore('audio'); r.onsuccess = () => res(r.result); r.onerror = () => res(null); } catch (e) { res(null); } });
  const store = async (mode, fn) => { const db = await idb; if (!db) return null; return new Promise(res => { try { const q = fn(db.transaction('audio', mode).objectStore('audio')); q.onsuccess = () => res(q.result); q.onerror = () => res(null); } catch (e) { res(null); } }); };
  const decode = ab => new OfflineAudioContext(1, 1, Sounds.SR).decodeAudioData(ab);

  /* ---------- audio + clock ---------- */
  let R = null;
  const T = { on: false, rec: false, kind: 'sample', loop: true, pos: 0, t0: 0, next: 0, last: 0, take: [], voices: [] };
  function audio() {
    if (!R) { const C = window.AudioContext || window.webkitAudioContext; R = Sounds.rack(new C({ latencyHint: 'interactive' })); }
    if (R.ctx.state !== 'running') R.ctx.resume();
    R.setEcho(unit() / M()[1] * .75);
    return R;
  }
  const wake = () => { try { audio(); } catch (e) { console.error(e); toast("Sound couldn't start in this browser. Try Chrome, Edge or Safari."); } };   // sound trouble never blocks the screens
  const chan = (r, s) => r.chan(s.id, s);
  const lag = () => Math.min(.25, R.ctx.outputLatency || R.ctx.baseLatency || 0);
  const now = () => (R.ctx.currentTime - lag() - T.t0) / unit();
  const songEnd = () => { let e = 0; for (const s of S.samples) s.slots.forEach((on, i) => { if (on && i < S.slots) e = Math.max(e, i + 1); }); return e * slotLen(); };

  /* All notes of sample s that start in [a,b), with s looping forever */
  function loopEvents(s, a, b, out) {
    const L = lenOf(s);
    a = Math.max(0, a);
    for (let k = Math.floor(a / L); k * L < b; k++) {
      if (s.clip) { const t = k * L; if (t >= a && t < b) out.push({ s, t, off: 0, d: L }); continue; }
      for (const n of s.notes) {
        const q = +s.snap, t = k * L + (q ? Math.round(n.t / q) * q : n.t) % L;
        if (t >= a && t < b) out.push({ s, t, m: n.m, d: n.d });
      }
    }
  }
  function clipRuns(s) {          // where an imported clip starts in the song
    const L = lenOf(s), W = slotLen(), runs = [];
    for (let i = 0; i < S.slots; i++) {
      if (!s.slots[i]) continue;
      const off = i * W % L, prev = runs[runs.length - 1];
      if (off && s.slots[i - 1] && prev) prev.d += W; else runs.push({ s, t: i * W, off, d: W });
    }
    return runs;
  }
  function songEvents(a, b, out) {
    const W = slotLen();
    for (const s of S.samples) {
      if (s.clip) { out.push(...clipRuns(s).filter(e => e.t >= a && e.t < b)); continue; }
      for (let i = Math.max(0, Math.floor(a / W)); i * W < b && i < S.slots; i++)
        if (s.slots[i]) loopEvents(s, Math.max(a, i * W), Math.min(b, (i + 1) * W), out);
    }
  }
  function fire(r, e, t) {
    const u = unit(), c = chan(r, e.s);
    if (!e.s.clip) return Sounds.note(r, c, e.s.inst, e.m, t, e.d * u);
    const buf = clips[e.s.clip], x = e.s;
    if (!buf) return null;
    const a = x.a * buf.duration, z = x.z * buf.duration, rate = x.fit ? (z - a) / (lenOf(x) * u) : x.rate;
    const from = a + e.off * u * rate, secs = Math.min(e.d * u, (z - from) / rate);
    return secs > .02 ? Sounds.clip(r, c, buf, t, from, secs, rate) : null;
  }

  function tick() {
    if (!T.on) return;
    const u = unit(), at = p => T.t0 + p * u;
    let to = (R.ctx.currentTime + .14 - T.t0) / u;
    const end = T.kind === 'song' ? songEnd() : T.rec ? lenOf(cur) : Infinity;
    const p = now();
    if (p >= end) {
      if (T.rec) return finishTake();
      if (T.loop && end) { halt(false); return start(0); }
      return stop();
    }
    to = Math.min(to, end);
    if (to <= T.next) return;
    const ev = [];
    if (T.kind === 'song') songEvents(T.next, to, ev);
    else {
      loopEvents(cur, T.next, to, ev);
      if ($('along').ariaPressed === 'true') for (const s of S.samples) if (s !== cur) loopEvents(s, T.next, to, ev);
      for (let i = Math.ceil(T.next - 1e-6); i < to; i++)
        if (i < 0 || (T.rec && $('click').ariaPressed === 'true')) T.voices.push(Sounds.click(R, at(i), i % perBar() === 0));
    }
    for (const e of ev) { const v = fire(R, e, Math.max(R.ctx.currentTime, at(e.t))); if (v) T.voices.push(v); }
    T.voices = T.voices.filter(v => !v.over);
    T.next = to;
  }
  setInterval(tick, 25);

  function start(from) {
    audio();
    const u = unit();
    T.t0 = R.ctx.currentTime + .08 - from * u; T.next = from; T.on = true;
    // if we resume in the middle of an imported clip, join it part-way
    if (from > 0) {
      const mid = [];
      if (T.kind === 'song') for (const s of S.samples) if (s.clip) mid.push(...clipRuns(s));
      if (T.kind === 'sample') for (const s of S.samples.concat(S.samples.includes(cur) ? [] : cur)) if (s.clip && (s === cur || $('along').ariaPressed === 'true')) mid.push({ s, t: Math.floor(from / lenOf(s)) * lenOf(s), off: 0, d: lenOf(s) });
      for (const e of mid) if (e.t < from && e.t + e.d > from) { const v = fire(R, { s: e.s, off: e.off + from - e.t, d: e.t + e.d - from }, T.t0 + from * u); if (v) T.voices.push(v); }
    }
    tick(); paint();
  }
  function halt(keep) {
    if (T.on) T.pos = keep ? Math.max(0, now()) : 0; else if (!keep) T.pos = 0;
    T.on = T.rec = false;
    T.voices.forEach(v => v.kill()); T.voices = [];
  }
  const stop = () => { dropTake(); halt(false); paint(); };
  const pause = () => { dropTake(); halt(true); paint(); };
  function dropTake() { if (T.rec) { T.take = []; staff(); } }
  function setBpm(v) {
    v = clamp(Math.round(+v || 96), 50, 200);
    if (T.on) { const p = now(), n = T.next; S.bpm = v; T.t0 = R.ctx.currentTime - lag() - p * unit(); T.next = n; } else S.bpm = v;
    if (R) R.setEcho(unit() / M()[1] * .75);
    save();
  }

  /* ---------- playing + recording ---------- */
  const held = new Map();
  function press(src, el) {
    if (held.has(src)) release(src);
    audio();
    const p = T.rec ? now() : 0, t = R.ctx.currentTime, step = el.classList.contains('chord') ? .016 : 0;
    const vs = el.dataset.m.split(',').map((m, i) => {
      const v = Sounds.note(R, chan(R, cur), cur.inst, +m, t + i * step);
      let n = null;
      if (T.rec && p > -.4) { n = { t: Math.max(0, p), d: .25, m: +m }; T.take.push(n); }
      return { v, n };
    });
    held.set(src, { el, vs });
    el.classList.add('down');
    if (T.rec) staff();
  }
  function release(src) {
    const h = held.get(src);
    if (!h) return;
    held.delete(src);
    if (![...held.values()].some(o => o.el === h.el)) h.el.classList.remove('down');
    for (const { v, n } of h.vs) { v.off(R.ctx.currentTime); if (n && T.rec) n.d = Math.max(.15, now() - n.t); }
    if (T.rec) staff();
  }
  function record() {
    if (T.rec) return finishTake(true);
    halt(false);
    T.kind = 'sample'; T.take = []; T.rec = true; T.loop = true;
    start(-perBar()); staff();
  }
  function finishTake(early) {
    const L = lenOf(cur), p = now(), take = T.take.filter(n => n.t < L);
    [...held.keys()].forEach(release);
    take.forEach(n => n.d = Math.min(n.d, L - n.t));
    halt(false); T.take = [];
    if (!take.length) { staff(); paint(); return toast(early && p < 0 ? 'Recording cancelled' : 'No notes that time. Start playing after the count-in.'); }
    const first = !cur.notes.length;
    remember(); cur.notes = cur.notes.concat(take);
    commit(); staff();
    start(0);
    if (first) $('loopAsk').showModal(); else toast('Layer added');
  }
  const remember = () => undo.push(JSON.stringify(cur.notes));
  function commit() { if (!S.samples.includes(cur)) S.samples.push(cur); save(); paint(); }

  /* An idea to start from. All ideas move between Am and F, so they fit together. */
  function idea() {
    const n = perBar(), out = [], add = (b, t, m, d = .5) => { if (t < n) out.push({ t: b * n + t, m, d }); }, pick = a => a[Math.random() * a.length | 0];
    const swing = Math.random() < .5, riff = Array.from({ length: n * 2 }, (_, i) => i === 0 || Math.random() < .5 ? pick([0, 1, 2, 3, 4, 5]) : -1);
    for (let b = 0; b < cur.bars; b++) {
      const F = b % 2, root = F ? 41 : 45, i = cur.inst;
      if (i === 'drums') {
        add(b, 0, 36); if (n === 4) { add(b, swing ? 2.5 : 2, 36); add(b, 1, 38); add(b, 3, 38); if (F) add(b, 3.5, 36); }
        if (n === 3) { add(b, 1, 38); add(b, 2, 38); } if (n === 2) add(b, 1, 38); if (n === 6) { add(b, 3, 38); add(b, 5, 36); }
        for (let t = 0; t < n; t += n === 6 ? 1 : .5) add(b, t, t === n - .5 && F ? 46 : 42);
      } else if (i === 'piano') { for (const m of F ? [53, 57, 60, 65] : [57, 60, 64, 69]) { add(b, 0, m, 1.4); add(b, swing ? 1.5 : n / 2, m, 1); } if (F) add(b, n - 1, 67, .8); }
      else if (i === 'guitar') for (const t of swing ? [0, 1, 1.5, 2.5, 3] : [0, 1.5, 2, 3]) CHORDS[F][1].split(',').forEach(m => add(b, t, +m, .9));
      else if (i === 'bass') { add(b, 0, root, .9); add(b, 1.5, root, .4); add(b, 2, root + 7, .5); add(b, n - .5, root + (F ? 4 : 12), .4); }
      else riff.forEach((r, k) => r >= 0 && add(b, k / 2, (i === 'sax' ? [57, 60, 62, 64, 67, 69] : [69, 72, 74, 76, 79, 81])[(r + F) % 6], .45));
    }
    remember(); cur.notes = out; commit(); staff(); T.kind = 'sample'; halt(false); start(0);
  }

  /* ---------- the sample display ---------- */
  const isDrum = s => s.inst === 'drums';
  function lanesOf(s, notes) {
    if (isDrum(s)) return m => 1 - (DRUMS.findIndex(d => d[0] === m) + .5) / 8;
    const ms = notes.map(n => n.m); let lo = Math.min(...ms), hi = Math.max(...ms);
    while (hi - lo < 14) { lo--; hi++; }
    return m => (m - lo + .5) / (hi - lo + 1);
  }
  function wave(s, w, h, all) {
    const b = clips[s.clip]; if (!b) return '';
    const d = b.getChannelData(0), n = Math.floor(w / 4), a = all ? 0 : s.a * d.length, z = all ? d.length : s.z * d.length;
    let o = '';
    for (let i = 0; i < n; i++) {
      let mx = 0; const from = a + (z - a) * i / n | 0, to = a + (z - a) * (i + 1) / n, st = Math.max(1, (to - from) / 60 | 0);
      for (let k = from; k < to; k += st) mx = Math.max(mx, Math.abs(d[k]));
      const q = Math.max(2, mx * h * .9), inside = !all || (i / n >= s.a && i / n <= s.z);
      o += `<rect x="${i * 4}" y="${(h - q) / 2}" width="2.6" height="${q}" rx="1.3" ${all ? `fill="${inside ? 'var(--note)' : 'var(--noteoff)'}"` : ''}/>`;
    }
    return o;
  }
  function staff() {
    const el = $('staff'), w = el.clientWidth || 600, h = el.clientHeight || 190, L = lenOf(cur), n = perBar();
    el.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const all = cur.notes.concat(T.take), empty = cur.clip ? false : !all.length;
    $('hint').textContent = empty && !T.rec ? 'Press record, wait for the count, then play.' : '';
    if (cur.clip) { el.innerHTML = wave(cur, w, h, true); if (!clips[cur.clip]) $('hint').textContent = 'This audio file is missing. Import it again.'; return; }
    let o = '';
    for (let i = 0; i < 5; i++) o += `<path d="M0 ${h * (.2 + i * .15)}H${w}" stroke="currentColor" stroke-opacity=".28"/>`;
    for (let i = 1; i < L; i++) o += `<path d="M${i / L * w} ${i % n ? h * .2 : 0}V${i % n ? h * .8 : h}" stroke="currentColor" stroke-opacity="${i % n ? .1 : .55}"/>`;
    if (all.length) {
      const y = lanesOf(cur, all), q = +cur.snap;
      all.forEach((e, i) => {
        const mine = i < cur.notes.length, t = mine && q ? Math.round(e.t / q) * q % L : e.t;
        o += `<rect class="${mine ? 'n' : 't'}" data-i="${i}" x="${t / L * w + 1}" y="${(1 - y(e.m)) * (h - 26) + 6}" width="${Math.max(8, isDrum(cur) ? 12 : Math.min(e.d, L - t) / L * w - 2)}" height="13" rx="6.5"/>`;
      });
    }
    el.innerHTML = o;
  }
  $('staff').onclick = e => {
    const i = e.target.dataset.i;
    if (i == null || !e.target.classList.contains('n') || T.rec) return;
    remember(); cur.notes.splice(+i, 1); commit(); staff();
  };
  const mini = s => {
    const W = 120, H = 84;
    if (s.clip) return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${wave(s, W, H)}</svg>`;
    if (!s.notes.length) return '';
    const y = lanesOf(s, s.notes), L = lenOf(s);
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${s.notes.map(n => `<rect x="${n.t / L * W}" y="${(1 - y(n.m)) * (H - 20) + 7}" width="${Math.max(4, Math.min(n.d, L - n.t) / L * W - 1)}" height="6"/>`).join('')}</svg>`;
  };

  /* ---------- instrument surfaces ---------- */
  function surface() {
    const box = $('surface'), i = cur.inst, wide = innerWidth > 700;
    if (cur.clip) {
      box.innerHTML = `<div class="clip"><p>Trim the clip, then decide if it should lock to your tempo. Press play to hear it with your other samples.</p>
        <label>Start<input type="range" id="cA" min="0" max="1" step=".002" value="${cur.a}"></label>
        <label>End<input type="range" id="cZ" min="0" max="1" step=".002" value="${cur.z}"></label>
        <label>Speed and pitch<input type="range" id="cR" min=".5" max="2" step=".01" value="${cur.rate}" ${cur.fit ? 'disabled' : ''}></label>
        <label class="ck"><input type="checkbox" id="cF" ${cur.fit ? 'checked' : ''}>Fit to ${cur.bars} bars</label></div>`;
      const ch = () => { cur.a = Math.min(+$('cA').value, .99); cur.z = Math.max(+$('cZ').value, cur.a + .01); cur.rate = +$('cR').value; cur.fit = $('cF').checked; $('cR').disabled = cur.fit; save(); staff(); };
      box.querySelectorAll('input').forEach(e => { e.oninput = ch; e.onchange = () => { ch(); if (T.on) { halt(false); start(0); } }; });
      return;
    }
    if (i === 'piano' || i === 'synth') {
      const base = 60 + oct * 12, n = wide ? 15 : 8, white = [0, 2, 4, 5, 7, 9, 11], wk = 'asdfghjkl;', bk = { 0: 'w', 1: 'e', 3: 't', 4: 'y', 5: 'u', 7: 'o', 8: 'p' };
      let a = '', b = '';
      for (let k = 0; k < n; k++) {
        const m = base + 12 * (k / 7 | 0) + white[k % 7];
        a += `<button class="w" data-m="${m}" ${wk[k] ? `data-k="${wk[k]}"` : ''}>${wk[k] ? `<kbd>${wk[k].toUpperCase()}</kbd>` : ''}${m % 12 ? '' : 'C' + (m / 12 - 1)}</button>`;
        if (k < n - 1 && k % 7 !== 2 && k % 7 !== 6) b += `<button class="b" aria-label="${NAMES[(m + 1) % 12]}" data-m="${m + 1}" ${bk[k] ? `data-k="${bk[k]}"` : ''} style="left:${(k + 1) * 100 / n - 31 / n}%;width:${62 / n}%">${bk[k] ? `<kbd>${bk[k].toUpperCase()}</kbd>` : ''}</button>`;
      }
      box.innerHTML = `<div class="octs"><span>${INST[i].name}</span><button class="chip" data-o="-1" ${oct < -1 ? 'disabled' : ''}>Lower</button><button class="chip" data-o="1" ${oct > 0 ? 'disabled' : ''}>Higher</button></div><div class="keys">${a}${b}</div>`;
      box.querySelectorAll('[data-o]').forEach(e => e.onclick = () => { oct += +e.dataset.o; surface(); });
    } else if (i === 'drums') {
      box.innerHTML = `<div class="pads">${DRUMS.map(d => `<button class="pad" data-m="${d[0]}" data-k="${d[2]}">${d[1]}<kbd>${d[2].toUpperCase()}</kbd></button>`).join('')}</div>`;
    } else if (i === 'sax') {
      const ms = pro() ? [55, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 69, 72] : [55, 57, 59, 60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 79], ks = 'asdfghjqwertyu';
      box.innerHTML = `<div class="pads sax">${ms.map((m, k) => `<button class="pad" data-m="${m}" data-k="${ks[k]}">${NAMES[m % 12]}<kbd>${ks[k].toUpperCase()}</kbd></button>`).join('')}</div>`;
    } else {
      const bass = i === 'bass', str = bass ? [43, 38, 33, 28] : [64, 59, 55, 50, 45, 40], f = wide ? 9 : 6, rows = ['qwertyuio', 'asdfghjkl', 'zxcvbnm,.'];
      box.innerHTML = (bass ? '' : `<div class="chords">${CHORDS.map((c, k) => `<button class="chord" data-m="${c[1]}" data-k="${k + 1}">${c[0]}<kbd>${k + 1}</kbd></button>`).join('')}</div>`) +
        `<div class="neck ${bass ? 'bassn' : ''}">${str.map((o, r) => `<div class="str" style="--g:${(bass ? 3 : 1.2) + r * (bass ? 1.2 : .5)}px">${Array.from({ length: f }, (_, k) => { const key = bass && r ? rows[r - 1][k] : ''; return `<button class="fret" data-m="${o + k}" ${key ? `data-k="${key}"` : ''}><span>${NAMES[(o + k) % 12]}</span></button>`; }).join('')}</div>`).join('')}</div>`;
    }
    // make the sounds ahead of time so the first tap is instant
    if (!['sax', 'synth'].includes(i)) { const ms = [...new Set($$('#surface [data-m]').flatMap(e => e.dataset.m.split(',').map(Number)))]; (function warm() { if (ms.length) { Sounds.buffer(i, ms.shift()); setTimeout(warm, 4); } })(); }
  }
  const box = $('surface');
  box.addEventListener('pointerdown', e => {
    const el = e.target.closest('[data-m]'); if (!el || e.button) return;
    e.preventDefault(); try { e.target.releasePointerCapture(e.pointerId); } catch (x) {}
    press(e.pointerId, el);
  });
  addEventListener('pointermove', e => {       // slide between keys, strum across strings
    const h = held.get(e.pointerId); if (!h) return;
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('#surface [data-m]');
    if (el && el !== h.el) press(e.pointerId, el);
  });
  for (const x of ['pointerup', 'pointercancel']) addEventListener(x, e => release(e.pointerId));
  box.addEventListener('contextmenu', e => e.preventDefault());
  box.addEventListener('click', e => { const el = e.target.closest('[data-m]'); if (el && e.detail === 0) { press('tap', el); setTimeout(() => release('tap'), 250); } });
  const typing = e => /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) && !/range|checkbox/.test(e.target.type);
  addEventListener('keydown', e => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || typing(e) || $('loopAsk').open) return;
    if (e.key === ' ' && !e.target.closest('button,#wheel') && view !== 'home' && view !== 'pick') { e.preventDefault(); return T.on ? pause() : go(); }
    if (view !== 'play') return;
    const el = $$('#surface [data-k]').find(b => b.dataset.k === e.key.toLowerCase());
    if (el) press('k' + e.code, el);
  });
  addEventListener('keyup', e => release('k' + e.code));
  addEventListener('blur', () => [...held.keys()].forEach(release));

  /* ---------- screens ---------- */
  let view = 'home';
  function show(v) {
    if (view !== v) { stop(); $('toast').classList.remove('show'); }
    view = v;
    $$('.view').forEach(e => e.hidden = e.id !== v);
    $('bar').classList.toggle('home', v === 'home'); $('lookBox').hidden = true;
    scrollTo(0, 0);
    if (v === 'home') $('resume').hidden = !S.samples.length;
    if (v === 'pick') shelf();
    if (v === 'song') { T.kind = 'song'; T.loop = $('gLoop').ariaPressed === 'true'; $('title').value = S.title; $('speed').value = S.bpm; lanes(); }
    paint();
  }
  function mode(m) { S.mode = m; document.body.classList.toggle('pro-on', m === 'pro'); $$('[data-mode-set]').forEach(b => b.ariaPressed = b.dataset.modeSet === m); save(); if (view === 'play') surface(); }

  function shelf() {
    const has = S.samples.length;
    $('pickTitle').textContent = has ? 'Create another sample' : 'Choose your instrument';
    $('toSong').hidden = $('shelf').hidden = !has;
    $('shelfList').innerHTML = S.samples.map(s => `<li><button class="nm" data-e="${s.id}">${esc(s.name)}</button><button class="sm" data-p="${s.id}">Play</button><button class="sm" data-d="${s.id}" aria-label="Delete ${esc(s.name)}">Delete</button></li>`).join('');
  }
  $('shelfList').onclick = e => {
    const d = e.target.dataset, s = S.samples.find(x => x.id === (d.e || d.p || d.d)); if (!s) return;
    if (d.e) return open(s);
    if (d.p) { const same = T.solo && cur === s; halt(false); T.solo = null; shelf(); if (same) return; cur = s; previewOnce(s); e.target.textContent = 'Stop'; return; }
    halt(false); const i = S.samples.indexOf(s); S.samples.splice(i, 1); save(); shelf();
    toast('Deleted ' + s.name, 'Undo', () => { S.samples.splice(i, 0, s); save(); shelf(); if (view === 'song') lanes(); });
  };
  function previewOnce(s) {             // hear one sample on its own
    audio(); const ev = [], t = R.ctx.currentTime + .06; loopEvents(s, 0, lenOf(s), ev);
    for (const e of ev) { const v = fire(R, e, t + e.t * unit()); if (v) T.voices.push(v); }
    T.kind = 'solo'; const mark = T.solo = {};
    setTimeout(() => { if (T.solo === mark) { T.solo = null; if (view === 'pick') shelf(); } }, lenOf(s) * unit() * 1000 + 100);
  }

  const uid = () => Date.now().toString(36) + (Math.random() * 1e6 | 0).toString(36);
  const fresh = (inst, x) => ({ id: uid(), inst, name: `${INST[inst].name} ${S.samples.filter(s => s.inst === inst).length + 1}`, notes: [], bars: 2, snap: .25, vol: 1, tone: 1, echo: 0, mute: false, slots: Array(32).fill(false).map((_, i) => i < 4), ...x });
  function open(s) {
    cur = s; undo = []; oct = 0; show('play'); T.kind = 'sample'; T.loop = true;
    $('sName').value = s.name; $('bars').value = s.bars; $('snap').value = String(s.snap).replace(/^0(?=\.)/, ''); $('bpm').value = S.bpm; $('meter').value = S.meter;
    $('fxVol').value = s.vol; $('fxTone').value = s.tone; $('fxEcho').value = s.echo;
    $$('#play .notes').forEach(e => e.hidden = !!s.clip); $('rec').hidden = $('click').hidden = !!s.clip;
    $('along').hidden = !S.samples.some(x => x !== s);
    surface(); staff(); paint();
  }
  $('tiles').innerHTML = Object.keys(INST).filter(i => i !== 'clip').map(i => `<button class="tile" data-i="${i}">${artOf(i)}${INST[i].name}</button>`).join('');
  $('tiles').onclick = e => { const b = e.target.closest('[data-i]'); if (b) open(fresh(b.dataset.i)); };

  /* import */
  async function bring(files) {
    let last = null;
    for (const f of files) {
      if (f.size > 40e6) { toast(`${f.name} is over 40 MB`); continue; }
      toast('Loading ' + f.name);
      try {
        const ab = await f.arrayBuffer(), id = uid(), buf = await decode(ab.slice(0));
        clips[id] = buf; store('readwrite', o => o.put(ab, id));
        const two = slotLen() * unit(), bars = buf.duration > two * 1.5 ? 4 : 2, L = bars / 2 * two;
        const s = fresh('clip', { name: f.name.replace(/\.[^.]+$/, '').slice(0, 28), clip: id, a: 0, z: clamp(L / buf.duration, .01, 1), rate: 1, fit: false, bars });
        S.samples.push(s); last = s;
      } catch (e) { toast(`Couldn't read ${f.name}. Try an MP3 or WAV.`); }
    }
    save();
    if (last) { toast(files.length > 1 ? 'Samples imported' : 'Sample imported'); files.length > 1 ? shelf() : open(last); }
  }
  $('file').onchange = e => { bring([...e.target.files]); e.target.value = ''; };
  for (const x of ['dragover', 'dragleave', 'drop']) addEventListener(x, e => { e.preventDefault(); $('drop').classList.toggle('over', x === 'dragover'); if (x === 'drop' && pro() && view === 'pick' && e.dataTransfer.files.length) bring([...e.dataTransfer.files]); });

  /* record screen controls */
  function go() { if (view === 'song' && !songEnd()) return toast('Switch on a block first'); if (view === 'play' && !cur.clip && !cur.notes.length) return toast('Record something first'); if (!T.on) start(T.kind === 'sample' ? T.pos % lenOf(cur) : T.pos); }
  $('rec').onclick = record; $('pPlay').onclick = $('gPlay').onclick = go; $('pPause').onclick = $('gPause').onclick = pause; $('pStop').onclick = $('gStop').onclick = stop;
  $('backPick').onclick = $('backPick2').onclick = () => show('pick');
  $('done').onclick = () => { if (!cur.clip && !cur.notes.length) toast('Nothing recorded, so nothing was saved'); show('pick'); };
  $('sName').oninput = e => { cur.name = e.target.value.trim() || INST[cur.inst].name; save(); };
  $('meter').onchange = e => { stop(); S.meter = e.target.value; save(); staff(); };
  $('bars').onchange = e => { stop(); cur.bars = +e.target.value; cur.notes = cur.notes.filter(n => n.t < lenOf(cur)); save(); staff(); if (cur.clip) surface(); };
  $('bpm').onchange = e => { setBpm(e.target.value); e.target.value = S.bpm; };
  $('snap').onchange = e => { cur.snap = +e.target.value; save(); staff(); };
  $('starter').onclick = idea;
  $('undo').onclick = () => { cur.notes = JSON.parse(undo.pop()); if (!cur.notes.length) forget(); save(); staff(); paint(); };
  $('clear').onclick = () => { remember(); cur.notes = []; forget(); stop(); save(); staff(); paint(); };
  const forget = () => { S.samples = S.samples.filter(s => s !== cur); };
  for (const id of ['click', 'along', 'gLoop']) $(id).onclick = e => { e.target.ariaPressed = e.target.ariaPressed !== 'true'; if (id === 'gLoop') T.loop = e.target.ariaPressed === 'true'; };
  for (const [id, k] of [['fxVol', 'vol'], ['fxTone', 'tone'], ['fxEcho', 'echo']]) $(id).oninput = e => { cur[k] = +e.target.value; if (R) chan(R, cur); save(); };
  $('loopAsk').onclick = e => { const l = +e.target.dataset.l; if (!l) return; const n = l * cur.bars / 2; S.slots = Math.max(S.slots, Math.ceil(n / 8) * 8); cur.slots = cur.slots.map((_, i) => i < n); save(); $('loopAsk').close(); if (step < 0) toast('Nice. Record again to add a layer, or press Done.'); };
  $('retake').onclick = () => { $('loopAsk').close(); cur.notes = []; forget(); undo = []; save(); stop(); staff(); };

  function paint() {
    const playing = T.on && !T.rec;
    $('rec').classList.toggle('on', T.rec); $('rec').ariaLabel = T.rec ? 'Finish recording' : 'Record';
    $('pPlay').classList.toggle('on', playing); $('gPlay').classList.toggle('on', playing);
    $('pPause').classList.toggle('on', !T.on && T.pos > 0); $('gPause').classList.toggle('on', !T.on && T.pos > 0);
    if (cur && view === 'play') {
      $('undo').disabled = !undo.length || T.rec; $('clear').disabled = !cur.notes.length || T.rec; $('starter').disabled = T.rec;
      const lock = cur.notes.length || S.samples.some(s => s !== cur);
      $('meter').disabled = !!lock; $('meter').title = lock ? 'Time is set by your first sample, so everything lines up' : '';
    }
  }
  let lastCell = -2;
  function frame() {
    requestAnimationFrame(frame); guide();
    const p = T.on ? now() : T.pos;
    if (view === 'play' && cur) {
      const c = T.rec && p < 0 ? String(clamp(Math.floor(p) + perBar() + 1, 1, perBar())) : '';
      if ($('count').textContent !== c) $('count').textContent = c;
      const L = lenOf(cur), vis = T.on || T.pos > 0; let x = Math.max(0, p) % L / L;
      if (cur.clip && clips[cur.clip]) { const D = clips[cur.clip].duration, r = cur.fit ? (cur.z - cur.a) * D / (L * unit()) : cur.rate; x = Math.min(cur.z, cur.a + x * L * unit() * r / D); }
      $('head').style.opacity = vis && p >= 0 ? 1 : 0; $('head').style.transform = `translateX(${x * $('score').clientWidth}px)`;
    }
    if (view === 'song') {
      const c = T.on || T.pos > 0 ? Math.floor(Math.max(0, p) / slotLen()) : -1;
      if (c !== lastCell) { lastCell = c; $$('.cell').forEach(e => e.classList.toggle('now', +e.dataset.c === c)); }
    }
  }

  /* create music */
  function lanes() {
    $('lanes').innerHTML = S.samples.map(s => { const g = mini(s); return `<div class="lane"><div class="who"><div><button class="nm" data-e="${s.id}">${esc(s.name)}</button><button class="sm" data-mu="${s.id}" aria-pressed="${s.mute}">Mute</button></div><input type="range" min="0" max="1.5" step=".01" value="${s.vol}" data-v="${s.id}" aria-label="${esc(s.name)} volume"></div><div class="cells">${Array.from({ length: S.slots }, (_, i) => `<button class="cell ${s.slots[i] ? 'on' : ''}" data-s="${s.id}" data-c="${i}" aria-pressed="${!!s.slots[i]}" aria-label="${esc(s.name)}, bars ${i * 2 + 1} to ${i * 2 + 2}">${g}</button>`).join('')}</div></div>`; }).join('') || '<p>No samples yet. Add one to start your track.</p>';
    lastCell = -2; tell();
  }
  function tell() {
    const t = Math.round(songEnd() * unit());
    $('len').textContent = `${t / 60 | 0}:${String(t % 60).padStart(2, '0')} long`; $('speedOut').textContent = S.bpm + ' bpm';
    $('more').disabled = S.slots >= 32; $('mp3').disabled = $('wav').disabled = !t;
  }
  const byId = id => S.samples.find(s => s.id === id);
  $('lanes').onclick = e => {
    const c = e.target.closest('.cell'), d = e.target.dataset;
    if (c) { const s = byId(c.dataset.s), i = +c.dataset.c; s.slots[i] = !s.slots[i]; c.classList.toggle('on', s.slots[i]); c.ariaPressed = s.slots[i]; save(); tell(); }
    else if (d.e) open(byId(d.e));
    else if (d.mu) { const s = byId(d.mu); s.mute = !s.mute; e.target.ariaPressed = s.mute; if (R) chan(R, s); save(); }
  };
  $('lanes').oninput = e => { const s = byId(e.target.dataset.v); if (s) { s.vol = +e.target.value; if (R) chan(R, s); save(); } };
  $('toSong').onclick = () => show('song');
  $('title').oninput = e => { S.title = e.target.value; save(); };
  $('speed').oninput = e => { setBpm(e.target.value); tell(); };
  $('more').onclick = () => { S.slots = Math.min(32, S.slots + 8); save(); lanes(); };

  /* download */
  async function render() {
    const u = unit(), off = new OfflineAudioContext(2, Math.ceil((songEnd() * u + 2) * Sounds.SR), Sounds.SR), r = Sounds.rack(off), ev = [];
    r.setEcho(u / M()[1] * .75);
    songEvents(0, songEnd(), ev);
    for (const e of ev) if (!e.s.mute) fire(r, e, e.t * u);
    const buf = await off.startRendering(), ch = [0, 1].map(c => buf.getChannelData(c));
    let peak = 0; for (const d of ch) for (const v of d) peak = Math.max(peak, Math.abs(v));
    if (peak > .94) for (const d of ch) for (let i = 0; i < d.length; i++) d[i] *= .94 / peak;   // no clipping
    return buf;
  }
  async function download(type) {
    const b = $(type), label = b.textContent;
    stop(); b.disabled = true; b.textContent = 'Mixing...';
    try {
      const buf = await render();
      const blob = type === 'mp3' ? await Sounds.toMp3(buf, p => b.textContent = `Making MP3 ${Math.round(p * 100)}%`) : Sounds.toWav(buf);
      const filename = (S.title.trim().replace(/[\\/:*?"<>|]/g, '') || 'DJBruhh track') + '.' + type;
      if (window.claude?.use) { const d = await window.claude.use('downloads'); if (!d) throw 0; await d.save({ filename, data: blob }); }
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); }
      toast('Your track is ready');
    } catch (e) { console.error(e); toast("The download didn't go through. Try again."); }
    b.textContent = label; b.disabled = false;
  }
  $('mp3').onclick = () => download('mp3'); $('wav').onclick = () => download('wav');

  /* ---------- looks ---------- */
  function look() {
    const L = S.look, el = document.documentElement, c = `hsl(${L.h} ${L.s}% 56%)`;
    el.dataset.look = L.mode;
    const f = n => { const k = (n + L.h / 30) % 12; return .56 - L.s / 100 * .44 * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }, lin = v => v <= .04 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
    const lum = .2126 * lin(f(0)) + .7152 * lin(f(8)) + .0722 * lin(f(4));
    el.style.setProperty('--c', c); el.style.setProperty('--onc', lum > .18 ? '#000' : '#fff');   // readable text on any colour
    $('lookDot').className = 'dot ' + L.mode; $('lookDot').style.background = L.mode === 'color' ? c : '';
    $$('[data-look]').forEach(b => { if (b !== el) b.ariaPressed = b.dataset.look === L.mode; });
    $('wheelBox').hidden = L.mode !== 'color';
    const a = L.h * Math.PI / 180, r = L.s / 2;
    $('knob').style.left = 50 + r * Math.cos(a) + '%'; $('knob').style.top = 50 + r * Math.sin(a) + '%';
    $('wheel').ariaValueNow = L.h; save();
  }
  $('lookBtn').onclick = () => { const o = $('lookBox').hidden; $('lookBox').hidden = !o; $('lookBtn').ariaExpanded = o; };
  $$('#lookBox [data-look]').forEach(b => b.onclick = () => { S.look.mode = b.dataset.look; look(); });
  addEventListener('pointerdown', e => { if (!e.target.closest('#lookBox,#lookBtn')) $('lookBox').hidden = true; });
  const spin = e => {
    const r = $('wheel').getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
    S.look.h = Math.round(Math.atan2(y, x) * 180 / Math.PI + 360) % 360; S.look.s = Math.round(clamp(Math.hypot(x, y) / (r.width / 2) * 100, 0, 100)); look();
  };
  $('wheel').onpointerdown = e => { $('wheel').setPointerCapture(e.pointerId); spin(e); };
  $('wheel').onpointermove = e => { if ($('wheel').hasPointerCapture(e.pointerId)) spin(e); };
  $('wheel').onkeydown = e => { const d = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[e.key]; if (d) { e.preventDefault(); S.look.h = (S.look.h + d + 360) % 360; look(); } };

  /* ---------- guide ----------
     Each step points at something (at) on a screen (on) and moves on by itself once you have done it (ok). */
  const got = () => cur && cur.notes.length > 0, asking = () => $('loopAsk').open, some = () => S.samples.length > 0;
  const STEPS = [
    { on: 'pick', at: '[data-i=drums]', t: 'Pick an instrument', p: 'Drums are the easiest place to start. Tap here.', ok: () => view === 'play' },
    { on: 'play', at: '#surface', t: 'Try it out', p: 'Tap around and hear what each one does. Nothing is recording yet.', next: 1 },
    { on: 'play', at: '#rec', t: 'Press record', p: 'You get a short count first. Start playing when it ends.', ok: () => T.rec || got() },
    { on: 'play', at: '#score', t: 'Now play!', p: 'Your notes show up here. Keep going until the line reaches the end.', clear: 1, top: 1, ok: () => got() && !T.rec, back: () => !T.rec && !got() && 2 },
    { on: 'play', at: '#loopAsk .loops', t: 'Loop it', p: 'Pick how many times it repeats. 4 is a good start.', ok: () => !asking() },
    { on: 'play', at: '#done', t: 'Happy with it?', p: 'Press Done to keep it. Or record again to add a layer on top.', back: () => !got() && 2, ok: () => 0 },
    { on: 'pick', need: some, at: '#drop', when: pro, t: 'Got your own sounds?', p: 'In Pro you can bring in MP3 or WAV files here.', next: 1 },
    { on: 'pick', need: some, at: '[data-i=bass]', t: 'Add a second sample', p: 'Bass goes well with drums. Tap here.', ok: () => view === 'play' },
    { on: 'play', need: some, at: '#starter', t: 'Try the shortcut', p: 'Tap this for a ready-made pattern that fits, or record your own.', ok: () => got() && !T.rec && !asking() },
    { on: 'play', need: some, at: '#done', t: 'Sounds good', p: 'Press Done to save this one too.', back: () => !got() && 8, ok: () => 0 },
    { on: 'pick', need: some, at: '#toSong', t: 'Put it all together', p: 'Tap Create music to build your track.', ok: () => view === 'song' },
    { on: 'song', need: some, at: '.cells', t: 'Arrange your track', p: 'Each block is 2 bars. Tap blocks to switch a sample on or off.', next: 1 },
    { on: 'song', need: some, at: '#gPlay', t: 'Hear it', p: 'Press play to listen to the whole thing.', ok: () => T.on },
    { on: 'song', need: some, at: '#mp3', t: 'Download your track', p: "This saves it as an MP3. That's it, you made music.", next: 1 }
  ];
  let step = -1, shown = -1;
  function guide() {
    if (step < 0) return;
    let s = STEPS[step];
    if (s.when && !s.when()) return void step++;
    const b = s.back && s.on === view && s.back(); if (b) return void (step = b);
    if (s.ok && s.ok()) return void step++;
    if (s.on !== view) {                    // wandered off, or finished this screen: find the step that fits
      const fits = x => x.on === view && (!x.need || x.need());
      let i = STEPS.findIndex((x, k) => k > step && fits(x));
      if (i < 0) i = STEPS.findIndex(fits);
      if (i >= 0) return void (step = i);
    }
    const el = document.querySelector(s.at), inBox = !!el?.closest('dialog'), G = $('guide');
    if (s.on !== view || !el || (asking() && !inBox) || !$('lookBox').hidden) return void (G.hidden = true);
    G.hidden = false;
    const host = inBox ? $('loopAsk') : document.body; if (G.parentNode !== host) host.append(G);
    if (shown !== step) {
      shown = step;
      $('tipT').textContent = s.t; $('tipP').textContent = s.p; const mine = STEPS.filter(x => !x.when || x.when()); $('tipN').textContent = `${mine.indexOf(s) + 1} of ${mine.length}`;
      $('tipNext').hidden = !s.next; $('tipNext').textContent = step === STEPS.length - 1 ? 'Finish' : 'Next';
      $('ring').className = s.clear ? 'clear' : '';
      const r = el.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight - 20) el.scrollIntoView({ block: 'center' });
    }
    const r = el.getBoundingClientRect(), tip = $('tip'), w = tip.offsetWidth, h = tip.offsetHeight, W = document.documentElement.clientWidth, below = !s.top && r.bottom + h + 34 < innerHeight;
    const L = Math.max(6, r.left - 6), Rt = Math.min(W - 6, r.right + 6);
    $('ring').style.cssText = `left:${L}px;top:${r.top - 6}px;width:${Rt - L}px;height:${r.height + 12}px`;
    const mid = (L + Rt) / 2, x = clamp(mid - w / 2, 12, W - w - 12);
    tip.classList.toggle('up', !below);
    tip.style.left = x + 'px'; tip.style.top = (below ? r.bottom + 26 : Math.max(12, r.top - h - 26)) + 'px';
    tip.style.setProperty('--ax', clamp(mid - x, 24, w - 24) + 'px');
  }
  function closeGuide() { step = shown = -1; $('guide').hidden = true; }
  const startGuide = () => { shown = -1; step = 0; show('pick'); wake(); };
  $('guideBtn').onclick = startGuide; $('guideHome').onclick = () => { mode('beginner'); startGuide(); };
  $('tipX').onclick = closeGuide;
  $('tipNext').onclick = () => { if (step === STEPS.length - 1) { closeGuide(); toast('Go make something'); } else step++; };
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (!asking()) closeGuide(); $('lookBox').hidden = true; } });

  let tt;
  function toast(msg, act, fn) {
    const t = $('toast'); t.textContent = msg; t.style.pointerEvents = act ? 'auto' : '';
    if (act) { const b = document.createElement('button'); b.textContent = act; b.className = 'link'; b.style.cssText = 'color:inherit;margin-left:14px;min-height:0'; b.onclick = () => { fn(); t.classList.remove('show'); t.style.pointerEvents = ''; }; t.append(b); }
    t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => { t.classList.remove('show'); t.style.pointerEvents = ''; }, act ? 6000 : 3200);
  }

  /* ---------- start up ---------- */
  $('wave').innerHTML = Array.from({ length: 80 }, (_, i) => {
    const env = .3 + .7 * Math.abs(Math.sin(Math.PI * i / 79)) ** .7, w = Math.abs(Math.sin(i * .42) * .55 + Math.sin(i * 1.13) * .3 + Math.sin(i * 2.9) * .25);
    return `<i style="height:${Math.round(22 + env * w * 78)}%;animation-duration:${(.5 + (i * 7 % 9) / 12).toFixed(2)}s;animation-delay:-${((i * 5 % 11) / 9).toFixed(2)}s"></i>`;
  }).join('');
  $$('[data-mode]').forEach(b => b.onclick = () => { mode(b.dataset.mode); show('pick'); wake(); });
  $$('[data-mode-set]').forEach(b => b.onclick = () => mode(b.dataset.modeSet));
  $('goHome').onclick = () => show('home');
  $('resume').onclick = () => { show('song'); wake(); };
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (view === 'play') { staff(); if (!held.size && !cur.clip) surface(); } }, 150); });
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d?.samples) S = { ...S, ...d }; } catch (e) {}
  look(); mode(S.mode); show('home'); frame();
  for (const s of S.samples) if (s.clip) store('readonly', o => o.get(s.clip)).then(ab => ab && decode(ab)).then(b => { if (b) { clips[s.clip] = b; if (view === 'song') lanes(); if (view === 'play' && cur === s) staff(); } }).catch(() => {});
}
