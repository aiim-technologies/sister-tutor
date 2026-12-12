'use strict';

const K = { lic:'st.licence', prog:'st.progress', localProg:'st.progress.device', trial:'st.trial',
            device:'st.device', content:'st.content', seen:'st.seen',
            last:'st.last', theme:'st.theme', showDrafts:'st.dev.showUnverified' };

const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};

const esc = s => String(s == null ? '' : s)
  .replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
const today = () => new Date().toISOString().slice(0, 10);
const days = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);
function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function theme() { return LS.get(K.theme, 'dark'); }
// Development visibility is a local presentation preference, not an approval flag.
// Default ON so draft content remains available during the current testing phase.
function showUnverifiedContent() { return LS.get(K.showDrafts, true) !== false; }
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.content = t === 'light' ? '#f8f5ea' : '#002b36';
}

function deviceId() {
  let d = LS.get(K.device);
  if (!d) { d = 'dev-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36); LS.set(K.device, d); }
  return d;
}

function licence() {
  const lic = LS.get(K.lic);
  if (lic && lic.exp) {
    const mode = lic.exp >= today() ? 'active' : 'expired';
    return Object.assign({ mode: mode }, lic, { name: lic.learner || '' });
  }
  // Legacy browser-only trials were resettable and cannot authorise protected content.
  LS.del(K.trial);
  return { mode: 'new' };
}

let CONTENT = null;
async function loadContent() {
  if (CONTENT) return CONTENT;
  const lic = LS.get(K.lic);
  if (!lic || !lic.token || !lic.code || !lic.exp || lic.exp < today()) return null;
  try {
    const r = await fetch('/api/content', { cache: 'no-store', headers: {
      authorization: 'Bearer ' + lic.token, 'x-device-id': deviceId()
    }});
    if (!r.ok) {
      if (r.status === 401 || r.status === 403) LS.del(K.content);
      return null;
    }
    CONTENT = await r.json();
    LS.set(K.content, { savedAt: Date.now(), data: CONTENT });
    return CONTENT;
  } catch (e) {
    // Offline convenience only: browser storage is not DRM or copy prevention.
    const cached = LS.get(K.content, null);
    if (cached && cached.data && cached.savedAt && lic.exp >= today()) CONTENT = cached.data;
    return CONTENT;
  }
}

function allTopics() {
  if (!CONTENT || !CONTENT.courses) return [];
  const out = [];
  CONTENT.courses.forEach(c => (c.topics || []).forEach(t => {
    out.push({ id: t.id, title: t.title, course: String(c.title).replace(/ \(progression\)$/, ''), courseId: c.id, blockId: 'year1-block1', blockTitle: 'Year I Block I', group: t.group || '', weight: t.weight, ahead: !!t.ahead, notes: t.notes, questions: t.questions || [], draft: !!t.draft });
  }));
  (CONTENT.learningModules || []).forEach(m => (m.sections || []).forEach(section => {
    const id = m.courseId + '--' + section.id;
    out.push({ id, sourceSectionId: section.id, title: section.title, course: m.title, courseId: m.courseId,
      blockId: 'year1-block2', blockTitle: 'Year I Block II', group: section.group || 'Core learning',
      weight: 0, ahead: false, draft: true, questions: section.questions || [], notes: {
      summary: section.summary || (section.notes && section.notes[0]) || 'Learning draft section.',
      key_points: section.keyPoints || (section.notes || []).slice(1),
      numbers: section.numbers || [], mnemonics: section.mnemonics || [], red_flags: section.redFlags || [],
      hiv: section.hivNote ? [section.hivNote] : [], answer_frame: section.answerFrame || [],
      exam_traps: section.examTraps || [], source: section.source || (m.sourceBasis || []).map(x => x.title + ', pp. ' + x.pages).join('; ')
    }});
  }));
  return showUnverifiedContent() ? out : out.filter(t => !t.draft);
}
const topicById = id => allTopics().find(t => t.id === id);
const allQuestions = () => allTopics().flatMap(t => t.questions.map(q => Object.assign({ topic: t.title, draft: !!t.draft, blockId: t.blockId }, q)));

const S = { view: 'learn', topicId: null, session: null, result: null, wr: null, paper: null, paperId: null };

// Shuffle the options of a question and remap the answer index, so the
// correct answer is not always in the same position.
function shuffleQ(q) {
  const order = shuffle(q.options.map((_, i) => i));
  return Object.assign({}, q, {
    options: order.map(i => q.options[i]),
    answer: order.indexOf(q.answer)
  });
}
const prepared = qs => qs.map(shuffleQ);
const WK = 'st.written';
const weakQuestions = () => {
  const p = LS.get(K.prog, {});
  return allQuestions().filter(q => p[q.id] && p[q.id].n > p[q.id].c);
};
let tick = null;

const first = n => (n || '').trim().split(/\s+/)[0] || '';
function greet() {
  const f = first(licence().name);
  const seen = LS.get(K.seen, false);
  if (!f) return seen ? 'Welcome back' : 'Welcome';
  return (seen ? 'Welcome back, ' : 'Welcome, ') + f;
}
function progressOf(t) {
  const p = LS.get(K.prog, {});
  const done = t.questions.filter(q => p[q.id]).length;
  return { done: done, total: t.questions.length, pct: t.questions.length ? Math.round(done / t.questions.length * 100) : 0 };
}
function nextUp() {
  const last = LS.get(K.last);
  if (last) { const t = topicById(last.id); if (t) return t; }
  const p = LS.get(K.prog, {});
  return allTopics().find(t => t.questions.some(q => !p[q.id])) || allTopics()[0];
}

async function checkin() {
  const lic = LS.get(K.lic);
  if (!lic || !lic.code) return;
  try {
    const r = await fetch('/api/checkin', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ code: lic.code, deviceId: deviceId(), token: lic.token })
    });
    const d = await r.json();
    if (r.ok && d.ok) LS.set(K.lic, Object.assign({}, lic, { token: d.token, exp: d.expires }));
    else if (d && d.fatal) LS.set(K.lic, Object.assign({}, lic, { exp: '2000-01-01' }));
  } catch (e) { /* offline is expected */ }
}

let progressSyncBusy = false;
async function syncProgress() {
  const lic = LS.get(K.lic);
  if (!lic || !lic.token || !lic.code || !navigator.onLine || progressSyncBusy) return;
  progressSyncBusy = true;
  try {
    let local = LS.get(K.localProg, null);
    if (!local) { local = LS.get(K.prog, {}); LS.set(K.localProg, local); }
    const entries = Object.entries(local);
    const last = LS.get(K.last, null); if (last && last.id) entries.push(['__last_topic__', { n: 0, c: 0, topicId: last.id, updatedAt: last.updatedAt || 0 }]);
    for (let i = 0; i < entries.length; i += 200) {
      const records = entries.slice(i, i + 200).map(([itemKey, state]) => ({ itemKey, state, updatedAt: state.updatedAt || 0 }));
      const r = await fetch('/api/progress', { method: 'POST', cache: 'no-store', headers: {
        'content-type': 'application/json', authorization: 'Bearer ' + lic.token, 'x-device-id': deviceId()
      }, body: JSON.stringify({ records }) });
      if (!r.ok) return;
    }
    const g = await fetch('/api/progress', { cache: 'no-store', headers: { authorization: 'Bearer ' + lic.token, 'x-device-id': deviceId() } });
    if (!g.ok) return;
    const data = await g.json(), aggregate = {};
    (data.records || []).forEach(row => {
      const key = row.itemKey, state = row.state || {};
      if (key === '__last_topic__') {
        const saved = LS.get(K.last, null);
        if (state.topicId && (!saved || Number(row.updatedAt || 0) > Number(saved.updatedAt || 0))) LS.set(K.last, { id: state.topicId, updatedAt: Number(row.updatedAt || 0) });
        return;
      }
      const current = aggregate[key] || { n: 0, c: 0, updatedAt: 0 };
      if (row.deviceId === deviceId()) {
        const own = local[key];
        const chosen = own && Number(own.updatedAt || 0) > Number(row.updatedAt || 0) ? own : state;
        current.n += Number(chosen.n || 0); current.c += Number(chosen.c || 0);
        current.updatedAt = Math.max(current.updatedAt, Number(chosen.updatedAt || 0));
      } else {
        current.n += Number(state.n || 0); current.c += Number(state.c || 0);
        current.updatedAt = Math.max(current.updatedAt, Number(state.updatedAt || row.updatedAt || 0));
      }
      aggregate[key] = current;
    });
    // Preserve this device's unsynced/offline entries if the server has no row yet.
    Object.entries(local).forEach(([key, state]) => {
      if (!aggregate[key]) aggregate[key] = { n: Number(state.n || 0), c: Number(state.c || 0), updatedAt: Number(state.updatedAt || 0) };
    });
    LS.set(K.prog, aggregate);
  } catch (_) { /* queued in local storage until the next connection */ }
  finally { progressSyncBusy = false; }
}
function record(qid, correct) {
  const local = LS.get(K.localProg, LS.get(K.prog, {}));
  const own = local[qid] || { n: 0, c: 0 };
  own.n++; if (correct) own.c++; own.updatedAt = Math.max(Date.now(), Number(own.updatedAt || 0) + 1); local[qid] = own; LS.set(K.localProg, local);
  const aggregate = LS.get(K.prog, {}), current = aggregate[qid] || { n: 0, c: 0 };
  current.n++; if (correct) current.c++; current.updatedAt = own.updatedAt; aggregate[qid] = current; LS.set(K.prog, aggregate);
  syncProgress();
}

const TABS = [
  { id: 'learn', href: '#/', label: 'Learn',
    svg: '<path d="M4 4h6a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4z"/><path d="M20 4h-3a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h3z"/>' },
  { id: 'test', href: '#/test', label: 'Test',
    svg: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>' },
  { id: 'notes', href: '#/notes', label: 'Notes',
    svg: '<path d="M6 3h8l4 4v14H6z"/><path d="M9 12h7M9 16h5"/>' },
  { id: 'me', href: '#/me', label: 'Me',
    svg: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>' }
];

function render() {
  // A practice or test session runs full screen: no tab bar competing with the question.
  document.body.classList.toggle('focus', S.view === 'session');
  if (tick) { clearInterval(tick); tick = null; }
  const lic = licence();
  const chip = document.getElementById('licchip');
  const tabs = document.getElementById('tabs');
  chip.className = 'pill' + (lic.mode === 'active' ? '' : lic.mode === 'trial' ? ' off' : ' bad');
  chip.textContent = lic.mode === 'active' ? 'Active' : lic.mode === 'trial' ? 'Trial'
    : lic.mode === 'expired' ? 'Ended' : 'Start';

  const app = document.getElementById('app');
  if (!CONTENT && lic.mode !== 'new' && lic.mode !== 'expired') { app.innerHTML = '<p class="muted">Loading…</p>'; tabs.hidden = true; return; }

  tabs.hidden = lic.mode === 'new';
  if (!tabs.hidden) {
    const active = (S.view === 'test' || S.view === 'written' || S.view === 'wr' || S.view === 'paper') ? 'test' : (S.view === 'notes' || S.view === 'note') ? 'notes'
      : S.view === 'me' ? 'me' : 'learn';
    tabs.innerHTML = TABS.map(t =>
      '<a class="tab' + (t.id === active ? ' on' : '') + '" href="' + t.href + '">' +
      '<svg viewBox="0 0 24 24">' + t.svg + '</svg>' + t.label + '</a>').join('');
  }

  let html;
  if (lic.mode === 'new') html = viewWelcome();
  else if (S.view === 'topic') html = viewTopic();
  else if (S.view === 'note') html = viewNote();
  else if (S.view === 'session') html = viewSession();
  else if (S.view === 'result') html = viewResult();
  else if (S.view === 'paper') html = viewPaper();
  else if (S.view === 'written') html = viewWrittenList();
  else if (S.view === 'wr') html = viewWritten();
  else if (S.view === 'test') html = viewTest();
  else if (S.view === 'notes') html = viewNotes();
  else if (S.view === 'me') html = viewMe();
  else html = viewLearn();
  app.innerHTML = html;
  window.scrollTo(0, 0);

  if (S.view === 'session' && S.session && S.session.mode === 'paper' && S.session.ends) startTimer();
  if (S.view === 'paper') paperAfterRender();
}

function viewWelcome() {
  return '<div style="text-align:center;padding:26px 0 8px">' +
    '<img src="/brand/icon.png" alt="" style="height:74px;width:74px;margin:0 auto 16px">' +
    '<h1>Sister Tutor</h1><p class="tag">Know it before Sister asks.</p></div>' +
    '<p class="sub" style="text-align:center">Revision for Zimbabwean student nurses. Year I Block I is ready.</p>' +
    '<div class="card">' +
    '<label for="code">Access code</label>' +
    '<input id="code" type="text" autocomplete="off" autocapitalize="characters" placeholder="ST-XXXX-XXXX">' +
    '<p class="err" id="err"></p>' +
    '<button class="btn" data-act="activate">Activate</button>' +
    '<p class="muted" style="margin-top:18px">A free sample is being prepared. An access code is needed for the full question bank.</p>' +
    '</div>';
}

/* ----- progress and areas to revise ----- */
function topicStats(t) {
  const p = LS.get(K.prog, {});
  let n = 0, c = 0, done = 0;
  t.questions.forEach(q => { const e = p[q.id]; if (e) { done++; n += e.n; c += e.c; } });
  return { n: n, c: c, done: done, total: t.questions.length, acc: n ? Math.round(c / n * 100) : null };
}
// Topics the learner keeps getting wrong: at least 5 answers recorded and under 75% right.
function weakTopics() {
  return allTopics().filter(t => !t.ahead).map(t => Object.assign({ t: t }, topicStats(t)))
    .filter(x => x.n >= 5 && x.acc < 75).sort((a, b) => a.acc - b.acc);
}

// ---- Collapsible curriculum tree (Year > Block > Course > Category > Topic) ----
// Everything is collapsed on every fresh sign-in. Open state lives in sessionStorage only,
// so it survives opening a topic and coming back, and is forgotten when the app is closed.
const TREE_KEY = 'st.tree.open.v1';
function treeOpen() { try { return JSON.parse(sessionStorage.getItem(TREE_KEY) || '[]'); } catch (e) { return []; } }
function treeSetOpen(arr) { try { sessionStorage.setItem(TREE_KEY, JSON.stringify(arr)); } catch (e) {} }
function treeReset() { try { sessionStorage.removeItem(TREE_KEY); } catch (e) {} }
document.addEventListener('toggle', e => {
  const d = e.target;
  if (!d.classList || !d.classList.contains('tr')) return;
  const id = d.dataset.nid, set = new Set(treeOpen());
  if (d.open) set.add(id); else {
    set.delete(id);
    // closing a parent also forgets its descendants, so re-opening it shows a tidy collapsed list
    d.querySelectorAll('details.tr[data-nid]').forEach(x => { set.delete(x.dataset.nid); if (x.open) x.open = false; });
  }
  treeSetOpen(Array.from(set));
}, true);
function treeControls() {
  return '<div class="tr-ctl"><button class="tr-btn" data-act="tree-collapse">Collapse all</button>' +
    '<button class="tr-btn" data-act="tree-expand-year">Show blocks</button></div>';
}
// Compact one-line row used inside every category in Learn / Notes / Test.
function treeRow(attrs, num, ttl, meta, tag, prog) {
  const obj = prog && typeof prog === 'object';
  const total = obj ? (prog.total || 0) : 0;
  const doneN = obj ? (prog.done || 0) : 0;
  const pct = total ? Math.round(doneN / total * 100) : 0;
  const full = obj ? (total > 0 && pct === 100) : !!prog;
  const bar = total ? '<span class="pbar" aria-hidden="true"><span style="width:' + pct + '%"></span></span>' : '';
  const metaTxt = meta ? '<span class="meta">' + meta + '</span>'
    : (total ? '<span class="meta">' + doneN + ' of ' + total + ' answered</span>' : '');
  return '<' + tag + ' class="row cp' + (full ? ' full' : '') + '" ' + attrs + '>' +
    '<span class="num' + (full ? ' done' : '') + '">' + num + '</span>' +
    '<span class="txt"><span class="ttl">' + esc(ttl) + '</span>' + metaTxt + bar + '</span>' +
    '<span class="chev">&rsaquo;</span></' + tag + '>';
}

// ---- Search: one box across topics, notes and questions ----
// The whole curriculum is already on the device, so search is instant and works offline.
const SEARCH_MIN = 2;
let SEARCH_INDEX = null;
function searchIndex() {
  if (SEARCH_INDEX) return SEARCH_INDEX;
  SEARCH_INDEX = allTopics().map(t => {
    const n = t.notes || {};
    const parts = [t.title, t.course, t.group || '', n.summary || ''].concat(
      n.key_points || [], n.numbers || [], n.mnemonics || [], n.red_flags || [],
      n.hiv || [], n.answer_frame || [], n.exam_traps || []);
    (t.questions || []).forEach(q => parts.push(q.stem, (q.options || []).join(' ')));
    const raw = parts.join(' \u00b7 ');
    return { t: t, raw: raw, low: raw.toLowerCase() };
  });
  return SEARCH_INDEX;
}
function searchBox(tab) {
  return '<div class="sbox"><input id="q" class="search" type="search" data-tab="' + tab + '" ' +
    'placeholder="Search topics, notes and questions" autocomplete="off" ' +
    'aria-label="Search topics, notes and questions"></div><div id="qres"></div>';
}
function searchRun(term, tab) {
  const q = String(term || '').trim().toLowerCase();
  if (q.length < SEARCH_MIN) return '';
  const hits = searchIndex().filter(x => x.low.indexOf(q) >= 0).slice(0, 40);
  if (!hits.length) return '<p class="muted small" style="padding:10px 2px">Nothing matched "' + esc(term) + '".</p>';
  const act = tab === 'notes' ? 'note' : tab === 'test' ? 'test-topic' : 'open';
  return '<p class="src" style="padding:10px 2px 4px">' + hits.length + ' topic' + (hits.length === 1 ? '' : 's') +
    ' matched, best first</p><div class="list">' + hits.map(x => {
      const i = x.low.indexOf(q);
      const snip = x.raw.slice(Math.max(0, i - 30), i + 70).replace(/\s+/g, ' ').trim();
      return treeRow('data-act="' + act + '" data-id="' + x.t.id + '"', '&#9906;', x.t.title,
        esc(x.t.course) + ' \u00b7 \u2026' + esc(snip) + '\u2026', 'button', progressOf(x.t));
    }).join('') + '</div>';
}
document.addEventListener('input', e => {
  if (!e.target || e.target.id !== 'q') return;
  const box = document.getElementById('qres');
  const wrap = document.getElementById('treewrap');
  const term = e.target.value;
  if (box) box.innerHTML = searchRun(term, e.target.dataset.tab || 'learn');
  if (wrap) wrap.hidden = String(term).trim().length >= SEARCH_MIN;
});

function viewLearn() {
  const lic = licence();
  const t = nextUp();
  const p = t ? progressOf(t) : { done: 0, total: 0, pct: 0 };
  const sub = lic.mode === 'trial'
    ? 'Year I · trial, ' + lic.daysLeft + ' day' + (lic.daysLeft === 1 ? '' : 's') + ' left'
    : 'Year I · licensed until ' + esc(lic.exp);
  const heading = greet();
  LS.set(K.seen, true);

  // No topic is pushed at a learner who has not started anything: on a fresh licence the
  // curriculum is the whole screen. The strip appears only to resume work already begun.
  let hero = '';
  if (lic.mode === 'expired') {
    hero = '<div class="hero"><div class="lab">Access ended</div><h2>Renew to keep going</h2>' +
      '<p>Notes stay open. Send your payment and your code gets extended.</p>' +
      '<button class="cta" data-act="renew"><span>Enter a code</span><span>&rarr;</span></button></div>';
  } else if (t && p.done > 0) {
    // One slim line, not a billboard: the collapsed curriculum stays the focus of the screen.
    hero = '<button class="resume" data-act="open" data-id="' + t.id + '">' +
      '<span class="rs-lab">Continue</span>' +
      '<span class="rs-t">' + esc(t.title) + '</span>' +
      '<span class="rs-m">' + p.done + ' of ' + p.total + '</span>' +
      '<span class="rs-go">&rarr;</span></button>';
  } else if (!t) {
    hero = '<div class="hero"><div class="lab">Everything answered</div><h2>Ready for a paper?</h2>' +
      '<p>Try a mixed set or a timed paper.</p>' +
      '<a class="cta" href="#/paper"><span>Full exam papers</span><span>&rarr;</span></a></div>';
  }

  // Areas to revise
  const weak = weakTopics();
  let revise = '';
  if (weak.length) {
    revise = '<h3>Areas to revise</h3><div class="card revise">' +
      '<p class="muted" style="margin-bottom:6px">You are scoring under 75% here. Read the notes, then practise again.</p>' +
      weak.slice(0, 4).map(x =>
        '<div class="rv"><div class="rvt"><b>' + esc(x.t.title) + '</b><span class="rva">' + x.acc + '%</span></div>' +
        '<span class="bar-p"><i style="width:' + x.acc + '%"></i></span>' +
        '<div class="rvb"><a class="btn ghost" href="#/notes/' + x.t.id + '">Read notes</a>' +
        '<button class="btn" data-act="practice" data-id="' + x.t.id + '">Practise</button></div></div>').join('') +
      (weak.length > 4 ? '<p class="src" style="margin-top:10px">and ' + (weak.length - 4) + ' more. See the Me tab for all topics.</p>' : '') +
      '</div>';
  }

  // Year > Block > Course > Category > Topic. Collapsed by default on every sign-in.
  let n = 0;
  const tree = STTree.buildTree(allTopics());
  const learnMeta = (node, level) => {
    const items = [];
    (function walk(x) { if (x.items) items.push.apply(items, x.items); (x.categories || x.courses || x.blocks || []).forEach(walk); })(node);
    const sts = items.map(topicStats);
    const done = sts.reduce((a, s) => a + s.done, 0), total = sts.reduce((a, s) => a + s.total, 0);
    const att = sts.reduce((a, s) => a + s.n, 0), cor = sts.reduce((a, s) => a + s.c, 0);
    return items.length + (items.length === 1 ? ' topic' : ' topics') + (total ? ' · ' + Math.round(done / total * 100) + '% started' : '') + (att ? ' · ' + Math.round(cor / att * 100) + '% right' : '');
  };
  const groups = STTree.renderTree(tree, {
    openSet: treeOpen(), progress: id => progressOf(topicById(id) || { questions: [] }),
    meta: learnMeta,
    leaf: x => {
      const q = progressOf(x), st = topicStats(x);
      return treeRow('data-act="open" data-id="' + x.id + '"', String(++n).padStart(2, '0'), x.title,
        q.done + ' of ' + q.total + ' answered' + (st.acc !== null ? ' · ' + st.acc + '% right' : ''), 'button', q);
    }
  });

  return '<h1>' + heading + '</h1><p class="sub">' + sub + '</p>' + hero + searchBox('learn') + revise +
    '<div id="treewrap"><h3>Curriculum</h3>' + treeControls() + '<div class="subjs">' + groups + '</div></div>' +
    '<a class="row" href="#/paper" style="text-decoration:none;color:inherit;margin-top:14px"><span class="num">&#9201;</span>' +
    '<span class="txt"><span class="ttl">Full exam papers</span><span class="meta">Timed, like the real sitting</span></span><span class="chev">&rsaquo;</span></a>' +
    (CONTENT.planned && CONTENT.planned.length
      ? '<h3>Coming next</h3><div class="card"><p class="muted">Still to be added for Year I Block I: ' +
        esc(CONTENT.planned.join(', ')) + '.</p></div>' : '');
}

function viewTopic() {
  const t = topicById(S.topicId);
  if (!t) return '<p class="muted">Topic not found.</p>';
  LS.set(K.last, { id: t.id, at: Date.now() });
  const lic = licence();
  const locked = lic.mode === 'expired' && t.id !== 'cell';
  const q = progressOf(t);
  return '<a class="back" href="#/">&lsaquo; All topics</a>' +
    '<h1>' + esc(t.title) + '</h1><p class="sub">' + esc(t.course) + ' · ' + q.done + ' of ' + q.total + ' answered</p>' +
    (t.draft ? '<div class="card"><strong>LEARNING DRAFT — NOT YET VERIFIED</strong><p class="muted">Available for student study and feedback. Do not use as clinical instruction or to guide patient care. Raise uncertainties with your tutor.</p></div>' : '') +
    '<div class="card"><p>' + esc(t.notes.summary) + '</p>' +
    '<button class="btn ghost" data-act="note" data-id="' + t.id + '">Read the revision notes</button></div>' +
    (locked
      ? '<div class="card" style="margin-top:12px"><p class="muted">Questions are paused until your access is renewed.</p>' +
        '<button class="btn" data-act="renew">Enter a code</button></div>'
      : (t.questions.length ? '<button class="btn" data-act="practice" data-id="' + t.id + '">Practise, ' + t.questions.length + ' questions</button>' +
        '<button class="btn ghost" data-act="test-topic" data-id="' + t.id + '">Topic test, marked at the end</button>' : '<p class="muted">Revision content only. Questions will be added separately after review.</p>'));
}

function viewNote() {
  const t = topicById(S.topicId);
  if (!t) return '<p class="muted">Topic not found.</p>';
  const n = t.notes;
  const sec = (h, arr) => arr && arr.length
    ? '<h3>' + h + '</h3><ul>' + arr.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '';
  return '<a class="back" href="#/topic/' + t.id + '">&lsaquo; ' + esc(t.title) + '</a>' +
    '<h1>' + esc(t.title) + '</h1><p class="sub">' + esc(t.course) + (t.draft ? ' · learning draft' : t.ahead ? ' · ahead of Block I' : '') + '</p>' +
    (t.draft ? '<div class="card"><strong>UNVERIFIED LEARNING DRAFT</strong><p>Use for study and feedback only. Not clinical guidance. Follow current authorised protocols and tutor direction in practice.</p></div>' : '') + '<div class="note">' +
    '<p>' + esc(n.summary) + '</p>' + sec('Key points', n.key_points) +
    sec('Numbers to know', n.numbers) + sec('Remember it', n.mnemonics) +
    sec('Red flags', n.red_flags) + sec('HIV and AIDS link', n.hiv) +
    sec('Written answer framework', n.answer_frame) + sec('Exam traps', n.exam_traps) +
    '<p class="src" style="margin-top:16px">Source: ' + esc(n.source) + '</p></div>' +
    (t.questions.length ? '<button class="btn" data-act="practice" data-id="' + t.id + '">Practise this topic</button>' : '');
}

function viewTest() {
  const lic = licence();
  let h = '<h1>Test yourself</h1><p class="sub">Revision explains as you go. Tests mark at the end.</p>';
  if (lic.mode === 'expired') return h + '<div class="card"><p class="muted">Renew to unlock tests.</p>' +
    '<button class="btn" data-act="renew">Enter a code</button></div>';
  const row = (attrs, num, ttl, meta, tag) => '<' + tag + ' class="row" ' + attrs + (tag === 'a' ? ' style="text-decoration:none;color:inherit"' : '') + '>' +
    '<span class="num">' + num + '</span><span class="txt"><span class="ttl">' + ttl + '</span><span class="meta">' + meta +
    '</span></span><span class="chev">&rsaquo;</span></' + tag + '>';
  const paused = LS.get('st.paper');
  h += '<div class="list">' +
    row('href="#/paper"', '&#9201;', 'Full exam papers', (paused && paused.phase !== 'result' ? 'A paper is in progress. ' : '') + 'Timed sittings with MCQs, short notes and essays', 'a') +
    row('data-act="mixed"', '20', 'Mixed revision', '20 questions from every topic, explained as you go', 'button') +
    row('data-act="weak"', weakQuestions().length, 'Weak spots', 'Questions you have got wrong before', 'button') +
    row('href="#/written"', (CONTENT.written || []).length, 'Written practice', 'One short note or essay at a time, with a marking outline', 'a') +
    '</div>';
  const tree = STTree.buildTree(allTopics());
  h += searchBox('test') + '<div id="treewrap"><h3>Topic tests</h3>' + treeControls() + '<div class="subjs">' + STTree.renderTree(tree, {
    openSet: treeOpen(), progress: id => progressOf(topicById(id) || { questions: [] }),
    leaf: t => treeRow('data-act="test-topic" data-id="' + t.id + '"', t.questions.length, t.title + (t.ahead ? ' (ahead of block)' : ''), '', 'button', progressOf(t))
  }) + '</div></div>';
  return h;
}

function viewNotes() {
  const tree = STTree.buildTree(allTopics());
  return '<h1>Revision notes</h1><p class="sub">Open a block, then a course, then a category.</p>' + searchBox('notes') +
    '<div id="treewrap">' + treeControls() +
    '<div class="subjs">' + STTree.renderTree(tree, {
      openSet: treeOpen(), progress: id => progressOf(topicById(id) || { questions: [] }),
      leaf: t => treeRow('data-act="note" data-id="' + t.id + '"', '&#9636;', t.title, '', 'button', progressOf(t))
    }) + '</div></div>';
}


function viewWrittenList() {
  const sc = LS.get(WK, {});
  const items = CONTENT.written || [];
  return '<a class="back" href="#/test">&lsaquo; Tests</a><h1>Written paper practice</h1>' +
    '<p class="sub">Guide format: essays, short notes and MCQs. Write your answer on paper first, then mark yourself against the outline.</p>' +
    '<div class="list">' + items.map(it => {
      const best = sc[it.id];
      return '<a class="row" href="#/written/' + it.id + '" style="text-decoration:none;color:inherit">' +
        '<span class="num">' + it.marks + '</span><span class="txt"><span class="ttl">' + esc(it.prompt) + '</span>' +
        '<span class="meta">' + esc(it.type) + ' · ' + esc(it.topic) + ' · ' + it.minutes + ' min' +
        (best ? ' · last ' + best.got + '/' + best.of : '') + '</span></span><span class="chev">&rsaquo;</span></a>';
    }).join('') + '</div>';
}

function viewWritten() {
  const it = (CONTENT.written || []).find(x => x.id === S.wrId);
  if (!it) return '<p class="muted">Question not found.</p>';
  if (!S.wr || S.wr.id !== it.id) S.wr = { id: it.id, shown: false, ticks: {} };
  const w = S.wr;
  const got = Object.keys(w.ticks).filter(k => w.ticks[k]).length;
  let h = '<a class="back" href="#/written">&lsaquo; Written practice</a>' +
    '<p class="sub" style="margin-bottom:6px">' + esc(it.type) + ' · ' + esc(it.topic) + ' · ' + it.marks + ' marks · about ' + it.minutes + ' minutes</p>' +
    '<p class="q">' + esc(it.prompt) + '</p>';
  if (!w.shown) {
    return h + '<div class="card"><p class="muted">Write your answer on paper first. Set a timer for ' + it.minutes +
      ' minutes. Then reveal the outline and tick every point you covered.</p></div>' +
      '<button class="btn" data-act="wr-show">Reveal marking outline</button>';
  }
  h += '<h3>Tick what you covered</h3><div class="opts">' + it.outline.map((o, i) =>
    '<button class="opt' + (w.ticks[i] ? ' correct' : '') + '" data-act="wr-tick" data-i="' + i + '">' + esc(o) + '</button>').join('') + '</div>';
  const pct = Math.round(got / it.outline.length * 100);
  h += '<div class="feedback"><h4>' + got + ' of ' + it.outline.length + ' points · ' + pct + '%</h4>' +
    '<p>' + (pct >= 50 ? 'That is above the 50% pass mark. Learn the points you missed.' : 'Below 50%. Read the revision notes for this topic, then try again.') + '</p>' +
    '<p class="src">Source: ' + esc(it.source) + '</p>' +
    (it.reviewed ? '' : '<span class="flag">Not yet reviewed</span>') + '</div>' +
    '<button class="btn" data-act="wr-save">Save my score</button>';
  return h;
}

function progressCard() {
  const rows = allTopics().filter(t => !t.ahead).map(t => Object.assign({ t: t }, topicStats(t))).filter(x => x.n > 0)
    .sort((x, y) => x.acc - y.acc);
  if (!rows.length) return '<h3>Your accuracy</h3><div class="card"><p class="muted">Answer some practice questions and your weakest topics will show here.</p></div>';
  return '<h3>Your accuracy by topic</h3><div class="card">' + rows.map(x =>
    '<div class="stat"><span>' + esc(x.t.title) + '<br><span class="src">' + x.n + ' answers</span></span>' +
    '<span style="color:' + (x.acc >= 75 ? 'var(--teal)' : x.n >= 5 ? 'var(--badline)' : 'var(--muted)') + '">' + x.acc + '%</span></div>').join('') +
    '</div><p class="src" style="margin-top:8px">75% and above is the study target. Topics under it, with at least five answers, appear as areas to revise on the Learn tab.</p>';
}
async function saveName(value) {
  const name = String(value || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  if (name.length < 2) { alert('Please enter at least two characters for your name.'); return; }
  const lic = LS.get(K.lic);
  if (!lic || !lic.token) { alert('Activate a licence first.'); return; }
  try {
    const r = await fetch('/api/profile', {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: 'Bearer ' + lic.token, 'x-device-id': deviceId() },
      body: JSON.stringify({ name: name })
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || 'Could not save your name.');
    LS.set(K.lic, Object.assign({}, lic, { learner: d.name || name }));
    S.editName = false;
    render();
  } catch (e) {
    alert(e.message || 'Could not save your name. Check your connection.');
  }
}

function viewMe() {
  const lic = licence();
  const status = lic.mode === 'active' ? 'Active until ' + esc(lic.exp)
    : lic.mode === 'trial' ? 'Trial, ' + lic.daysLeft + ' days left'
    : lic.mode === 'expired' ? 'Ended' : 'Not activated';
  const isLight = theme() === 'light';
  const all = allTopics(); const answered = all.reduce((n, t) => n + progressOf(t).done, 0); const total = all.reduce((n, t) => n + t.questions.length, 0);
  return '<h1>' + (first(lic.name) ? esc(first(lic.name)) : 'You') + '</h1>' +
    '<p class="sub">Your licence, your device, your look.</p><div class="card">' +
    (S.editName
      ? '<div class="namerow"><input id="nameinput" type="text" maxlength="60" autocomplete="name" ' +
        'value="' + esc(lic.name) + '" placeholder="Your full name"><div class="nb">' +
        '<button class="btn" data-act="save-name">Save</button>' +
        '<button class="btn ghost" data-act="cancel-name">Cancel</button></div>' +
        '<p class="src">Your name appears on your licence in the administrator portal.</p></div>'
      : '<div class="stat"><span>Name</span><span>' + (esc(lic.name) || 'Not set') +
        ' <button class="sbtn" data-act="edit-name">Edit</button></span></div>') +
    '<div class="stat"><span>Status</span><span>' + status + '</span></div>' +
    '<div class="stat"><span>Code</span><span>' + (esc(lic.code) || 'Trial') + '</span></div>' +
    '<div class="stat"><span>Device</span><span>' + esc(deviceId().slice(-6)) + '</span></div>' +
    '<div class="stat"><span>Appearance</span><span>' + (isLight ? 'Clinic light' : 'Night shift') + '</span></div>' +
    '</div>' +
    '<h3>Learning progress</h3><div class="card"><div class="stat"><span>Questions answered</span><strong>' + answered + ' / ' + total + '</strong></div><div class="stat"><span>Progress sync</span><strong>' + (navigator.onLine ? 'Online · syncing' : 'Offline · saved on this device') + '</strong></div><p class="muted">Progress is saved locally and synchronised to your licence when online, so it can follow you to another authorised device.</p></div>' +
    '<h3>Development visibility</h3><div class="card"><div class="stat"><span>Unverified learning content</span><strong>' + (showUnverifiedContent() ? 'Shown' : 'Hidden') + '</strong></div>' +
    '<p class="muted">Testing control for this device only. It changes visibility, not the review status or formal-exam eligibility of any content.</p>' +
    '<button class="btn" data-act="toggle-unverified">' + (showUnverifiedContent() ? 'Hide unverified content' : 'Show unverified content') + '</button></div>' +
    progressCard() +
    '<button class="btn ghost" data-act="theme">Switch to ' + (isLight ? 'Night shift' : 'Clinic light') + '</button>' +
    '<button class="btn" data-act="renew">Enter a code</button>' +
    '<button class="btn ghost" data-act="reset">Clear progress on this device</button>' +
    '<p class="foot">Know it before Sister asks.</p>';
}

function startSession(mode, qs, extra) {
  if (!qs.length) { alert('No questions in that set yet.'); return; }
  S.session = Object.assign({ mode: mode, qs: prepared(qs), i: 0, answers: new Array(qs.length).fill(null), revealed: false }, extra || {});
  location.hash = '#/session';
}

function viewSession() {
  const s = S.session;
  if (!s) return '<p class="muted">No session running.</p>';
  const q = s.qs[s.i];
  const chosen = s.answers[s.i];
  const pct = Math.round((s.i / s.qs.length) * 100);
  const timer = s.mode === 'paper' ? '<span class="timer" id="timer"></span>' : '';

  let opts = '';
  q.options.forEach((o, idx) => {
    let cls = 'opt';
    if (s.revealed) {
      if (idx === q.answer) cls += ' correct';
      else if (idx === chosen) cls += ' wrong';
    } else if (chosen === idx) cls += ' chosen';
    opts += '<button class="' + cls + '" data-act="answer" data-i="' + idx + '">' + esc(o) + '</button>';
  });

  let fb = '';
  if (s.revealed) {
    const ok = chosen === q.answer;
    // Keep the verdict and the one-paragraph explanation in view; tuck the long tails away
    // so a question and its feedback fit on one phone screen.
    const extra = (q.why_not || q.source)
      ? '<details class="more"><summary>More on this question</summary>' +
        (q.why_not ? '<h4>Why the others are wrong</h4><p>' + esc(q.why_not) + '</p>' : '') +
        (q.source ? '<h4>Source</h4><p class="src">' + esc(q.source) + '</p>' : '') +
        '</details>'
      : '';
    fb = '<div class="feedback' + (ok ? '' : ' bad') + '">' +
      '<h4>' + (ok ? 'Correct' : 'Answer: ' + esc(q.options[q.answer])) + '</h4>' +
      '<p>' + esc(q.why) + '</p>' + extra +
      (q.reviewed ? '' : '<span class="flag">Not yet reviewed</span>') + '</div>';
  }

  const last = s.i === s.qs.length - 1;
  const btn = s.revealed
    ? '<div class="actbar"><button class="btn" data-act="next">' + (last ? 'Finish' : 'Next question') + '</button></div>'
    : (s.mode === 'test' || s.mode === 'paper')
      ? '<div class="actbar"><button class="btn" data-act="next"' + (chosen === null ? ' disabled' : '') + '>' +
        (last ? 'Submit' : 'Next') + '</button></div>' : '';

  return '<div style="display:flex;justify-content:space-between;align-items:center">' +
    '<a class="back" href="#/" style="margin:0">&lsaquo; Exit</a>' + timer + '</div>' +
    '<div class="progress"><span style="width:' + pct + '%"></span></div>' +
    '<p class="sub" style="margin-bottom:10px">' + esc(s.label || '') + ' \u00b7 ' + (s.i + 1) + ' of ' + s.qs.length +
    (q.draft ? ' <span class="chip">unverified draft</span>' : '') + '</p>' +
    '<p class="q">' + esc(q.stem) + '</p><div class="opts">' + opts + '</div>' + fb + btn;
}

function finishSession() {
  const s = S.session;
  const wrong = [];
  let score = 0;
  s.qs.forEach((q, i) => {
    if (s.mode !== 'practice' && s.answers[i] !== null) record(q.id, s.answers[i] === q.answer);
    if (s.answers[i] === q.answer) score++;
    else wrong.push(Object.assign({ chosen: s.answers[i] }, q));
  });
  S.result = { score: score, total: s.qs.length, wrong: wrong, label: s.label || '' };
  S.session = null;
  location.hash = '#/result';
}

function viewResult() {
  const r = S.result;
  if (!r) return '<p class="muted">No result.</p>';
  const pct = Math.round((r.score / r.total) * 100);
  let h = '<p class="sub" style="margin-bottom:6px">' + esc(r.label) + '</p>' +
    '<p class="big">' + pct + '%</p>' +
    '<p class="sub">' + r.score + ' of ' + r.total + ' correct · ' +
    (pct >= 50 ? 'a pass at the 50% mark' : 'below the 50% pass mark') + '</p>' +
    '<a class="btn" href="#/">Back to topics</a>';
  if (!r.wrong.length) return h + '<div class="card" style="margin-top:16px"><p>A clean paper. Nothing to review.</p></div>';
  const byT = {};
  r.wrong.forEach(q => { byT[q.topic] = (byT[q.topic] || 0) + 1; });
  const tl = allTopics();
  const rev = Object.keys(byT).map(k => ({ title: k, n: byT[k], t: tl.find(x => x.title === k) })).filter(x => x.t).sort((x, y) => y.n - x.n);
  if (rev.length) {
    h += '<h3>Revise these topics</h3><div class="card">' + rev.slice(0, 5).map(x =>
      '<div class="stat"><span>' + esc(x.title) + '<br><span class="src">' + x.n + ' missed</span></span>' +
      '<a href="#/notes/' + x.t.id + '" style="color:var(--amber);font-weight:700">Read notes</a></div>').join('') + '</div>';
  }
  h += '<h3>Questions you missed</h3>';
  r.wrong.forEach(q => {
    const yours = q.chosen === null ? 'No answer' : esc(q.options[q.chosen]);
    h += '<div class="card" style="margin-bottom:10px"><p class="q" style="font-size:var(--t3)">' + esc(q.stem) + '</p>' +
      '<p class="src">You chose: ' + yours + '</p>' +
      '<p style="color:var(--teal);font-weight:700;margin-top:6px">' + esc(q.options[q.answer]) + '</p>' +
      '<p style="margin-top:8px">' + esc(q.why) + '</p>' +
      (q.why_not ? '<p class="src" style="margin-top:8px">' + esc(q.why_not) + '</p>' : '') +
      '<p class="src" style="margin-top:8px">' + esc(q.source) + ' · ' + esc(q.topic) + '</p>' +
      (q.reviewed ? '' : '<span class="flag">Not yet reviewed</span>') + '</div>';
  });
  return h;
}

function startTimer() {
  const s = S.session;
  const upd = () => {
    const left = Math.max(0, s.ends - Date.now());
    const m = Math.floor(left / 60000), sec = Math.floor((left % 60000) / 1000);
    const el = document.getElementById('timer');
    if (el) el.textContent = m + ':' + String(sec).padStart(2, '0');
    if (left <= 0) { clearInterval(tick); tick = null; finishSession(); }
  };
  upd();
  tick = setInterval(upd, 1000);
}

async function activate() {
  const code = (document.getElementById('code').value || '').trim().toUpperCase();
  const err = document.getElementById('err');
  err.textContent = '';
  if (!code) { err.textContent = 'Enter the access code you were given.'; return; }
  try {
    const r = await fetch('/api/activate', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ code: code, deviceId: deviceId(), label: (navigator.userAgent || '').slice(0, 60) })
    });
    const d = await r.json();
    if (!r.ok || !d.ok) { err.textContent = d.error || 'That code could not be activated.'; return; }
    treeReset();
    LS.set(K.lic, { code: d.code, token: d.token, exp: d.expires, learner: d.learner || '' });
    await checkin();
    CONTENT = null;
    await loadContent();
    render();
  } catch (e) {
    err.textContent = 'No connection. Activation needs the internet once.';
  }
}

document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]');
  if (!t) return;
  const act = t.dataset.act;
  if (act !== 'answer') e.preventDefault();
  if (act.indexOf('p-') === 0 && paperAct(act, t)) return;

  if (act === 'theme') {
    const next = theme() === 'light' ? 'dark' : 'light';
    LS.set(K.theme, next); applyTheme(next); render(); return;
  }
  if (act === 'toggle-unverified') {
    const next = !showUnverifiedContent();
    LS.set(K.showDrafts, next);
    if (!next && S.view === 'topic' && S.topicId && !topicById(S.topicId)) { location.hash = '#/'; }
    else render();
    return;
  }
  if (act === 'activate') return activate();
  if (act === 'open') { LS.set(K.last, { id: t.dataset.id, updatedAt: Date.now() }); syncProgress(); location.hash = '#/topic/' + t.dataset.id; return; }
  if (act === 'note') { location.hash = '#/notes/' + t.dataset.id; return; }
  if (act === 'renew') { LS.del(K.lic); render(); return; }
  if (act === 'edit-name') { S.editName = true; render(); return; }
  if (act === 'cancel-name') { S.editName = false; render(); return; }
  if (act === 'save-name') { saveName(document.getElementById('nameinput').value); return; }
  if (act === 'reset') {
    if (!confirm('Clear your answers on this device? Your licence stays.')) return;
    LS.del(K.prog); LS.del(K.last); render(); return;
  }
  if (act === 'practice') {
    const tp = topicById(t.dataset.id);
    startSession('practice', shuffle(tp.questions), { label: tp.title }); return;
  }
  if (act === 'test-topic') {
    const tp = topicById(t.dataset.id);
    startSession('test', shuffle(tp.questions), { label: tp.title + ' test' }); return;
  }
  if (act === 'mixed') { startSession('practice', shuffle(allQuestions()).slice(0, 20), { label: 'Mixed revision' }); return; }
  if (act === 'paper') {
    startSession('paper', shuffle(allQuestions()).slice(0, 30),
      { label: 'Paper practice', ends: Date.now() + 60 * 60000 }); return;
  }
  if (act === 'weak') { startSession('practice', shuffle(weakQuestions()).slice(0, 20), { label: 'Weak spots' }); return; }
  if (act === 'wr-show') { if (S.wr) S.wr.shown = true; render(); return; }
  if (act === 'wr-tick') { const i = t.dataset.i; if (S.wr) S.wr.ticks[i] = !S.wr.ticks[i]; render(); return; }
  if (act === 'wr-save') {
    const it = (CONTENT.written || []).find(x => x.id === S.wrId);
    const got = Object.keys(S.wr.ticks).filter(k => S.wr.ticks[k]).length;
    const sc = LS.get(WK, {}); sc[it.id] = { got: got, of: it.outline.length, at: today() }; LS.set(WK, sc);
    location.hash = '#/written'; return;
  }
  if (act === 'tree-collapse') { treeReset(); render(); return; }
  if (act === 'tree-expand-year') { treeSetOpen(Array.from(document.querySelectorAll('details.tr-year')).map(x => x.dataset.nid)); render(); return; }
  if (act === 'answer') {
    const s = S.session;
    if (!s || s.revealed) return;
    const i = Number(t.dataset.i);
    s.answers[s.i] = i;
    if (s.mode === 'practice') { s.revealed = true; record(s.qs[s.i].id, i === s.qs[s.i].answer); }
    render(); return;
  }
  if (act === 'next') {
    const s = S.session;
    if (!s) return;
    if (s.revealed) s.revealed = false;
    if (s.i < s.qs.length - 1) { s.i++; render(); }
    else finishSession();
  }
});

function route() {
  const h = location.hash.replace(/^#/, '') || '/';
  const p = h.split('/').filter(Boolean);
  if (p[0] === 'topic') { S.view = 'topic'; S.topicId = p[1]; }
  else if (p[0] === 'notes' && p[1]) { S.view = 'note'; S.topicId = p[1]; }
  else if (p[0] === 'notes') S.view = 'notes';
  else if (p[0] === 'paper') { S.view = 'paper'; S.paperId = p[1] || null; }
  else if (p[0] === 'written' && p[1]) { S.view = 'wr'; S.wrId = p[1]; }
  else if (p[0] === 'written') S.view = 'written';
  else if (p[0] === 'test') S.view = 'test';
  else if (p[0] === 'me') S.view = 'me';
  else if (p[0] === 'session') S.view = 'session';
  else if (p[0] === 'result') S.view = 'result';
  else S.view = 'learn';
  render();
}

function setBarHeight() {
  const b = document.querySelector('.bar');
  if (b) document.documentElement.style.setProperty('--bar-h', b.offsetHeight + 'px');
}
async function boot() {
  setBarHeight();
  window.addEventListener('resize', setBarHeight);
  window.addEventListener('orientationchange', setBarHeight);
  const q = new URLSearchParams(location.search).get('theme');
  if (q === 'light' || q === 'dark') LS.set(K.theme, q);
  applyTheme(theme());
  await checkin();
  await loadContent();
  await syncProgress();
  window.addEventListener('online', syncProgress);
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
  window.addEventListener('hashchange', route);
  if (CONTENT || licence().mode === 'new' || licence().mode === 'expired') route();
  else document.getElementById('app').innerHTML =
    '<p class="muted">Study content could not be loaded. Connect to the internet and reopen Sister Tutor. Your saved offline copy is available only while your licence remains active.</p>'; 
}

boot();
