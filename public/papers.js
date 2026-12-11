'use strict';
/* Full timed exam papers for Sister Tutor.
   Loaded before app.js; uses S, LS, esc, shuffle, shuffleQ, allTopics, render,
   CONTENT and licence() from app.js at call time. */

const PK = 'st.paper';          // paper in progress
const PH = 'st.paperhistory';   // finished papers (scores only)

const paperDefs = () => (CONTENT && CONTENT.papers) || [];
const paperDef = id => paperDefs().find(p => p.id === id);
const pSave = () => { if (S.paper) LS.set(PK, S.paper); };
function paperHasOnlyApprovedContent(p) {
  return !!p && Array.isArray(p.mcq) && Array.isArray(p.sn) && Array.isArray(p.es) &&
    p.mcq.every(q => q && q.reviewed === true) && p.sn.every(w => w && w.reviewed === true) &&
    p.es.every(w => w && w.reviewed === true);
}
const mmss = ms => {
  const s = Math.max(0, Math.round(ms / 1000));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0');
};

/* ---------- approved content pools and paper construction ---------- */
function paperPools(def) {
  const topics = allTopics().filter(t =>
    (def.courses.indexOf(t.courseId) >= 0 || (def.extra || []).indexOf(t.id) >= 0) && (t.weight || 0) > 0
  ).map(t => Object.assign({}, t, { questions: t.questions.filter(q => q.reviewed === true) }))
    .filter(t => t.questions.length);
  const written = (CONTENT.written || []).filter(w =>
    w.reviewed === true && (w.papers || []).indexOf(def.id) >= 0
  );
  return { topics: topics, written: written, mcqCount: topics.reduce((n, t) => n + t.questions.length, 0),
    shortCount: written.filter(w => w.type === 'Short note').length,
    essayCount: written.filter(w => w.type === 'Essay').length };
}
function paperReadiness(def) {
  const pools = paperPools(def);
  const ready = pools.mcqCount >= def.mcq && pools.shortCount >= def.short && pools.essayCount >= def.essay;
  return Object.assign({ ready: ready }, pools);
}
function buildPaper(def) {
  const pools = paperReadiness(def);
  if (!pools.ready) return null;
  const tops = pools.topics;
  const total = tops.reduce((a, t) => a + t.weight, 0);
  let alloc = tops.map(t => ({ t: t, n: Math.min(t.questions.length, Math.round(def.mcq * t.weight / total)) }));
  let have = alloc.reduce((a, x) => a + x.n, 0);
  const byWeight = alloc.slice().sort((a, b) => b.t.weight - a.t.weight);
  let guard = 0;
  while (have < def.mcq && guard++ < 500) {
    const x = byWeight.find(a => a.n < a.t.questions.length && a.n < Math.ceil(def.mcq * a.t.weight / total) + 2);
    if (!x) break; x.n++; have++;
  }
  guard = 0;
  while (have > def.mcq && guard++ < 500) {
    const x = alloc.slice().sort((a, b) => b.n - a.n)[0]; if (!x || !x.n) break; x.n--; have--;
  }
  const mcq = shuffle(alloc.flatMap(a => shuffle(a.t.questions).slice(0, a.n)
    .map(q => shuffleQ(Object.assign({ topic: a.t.title }, q)))));
  const pool = pools.written;
  // one written question per subject in a sitting, so a short note never repeats an essay
  const used = new Set();
  const key = w => (w.topic || w.id).toLowerCase().replace(/^primary health.*/, 'phc').replace(/.*nursing process.*/, 'process');
  const pick = (type, n) => {
    const all = shuffle(pool.filter(w => w.type === type)), out = [];
    all.forEach(w => { if (out.length < n && !used.has(key(w))) { out.push(w); used.add(key(w)); } });
    all.forEach(w => { if (out.length < n && out.indexOf(w) < 0) out.push(w); });
    return out;
  };
  const es = pick('Essay', def.essay);
  const sn = pick('Short note', def.short);
  const now = Date.now();
  return { id: def.id, title: def.title, minutes: def.minutes, choose: def.choose || es.length,
    phase: 'exam', started: now, ends: now + def.minutes * 60000, sec: 'A',
    mcq: mcq, ans: mcq.map(() => null), sn: sn, es: es, draft: {}, ticks: {} };
}

/* ---------- scoring ---------- */
function itemScore(it, ticks) {
  const got = it.outline.filter((_, i) => ticks && ticks[i]).length;
  return Math.round(got / it.outline.length * it.marks * 10) / 10;
}
function scorePaper(p) {
  let a = 0; const wrongQ = []; const byTopic = {};
  p.mcq.forEach((q, i) => {
    const ok = p.ans[i] === q.answer;
    if (ok) a++; else wrongQ.push(Object.assign({ chosen: p.ans[i] }, q));
    const b = byTopic[q.topic] || (byTopic[q.topic] = { n: 0, c: 0 }); b.n++; if (ok) b.c++;
  });
  const sn = p.sn.map(it => ({ it: it, got: itemScore(it, p.ticks[it.id]) }));
  const bMax = p.sn.reduce((x, it) => x + it.marks, 0);
  const bGot = sn.reduce((x, r) => x + r.got, 0);
  const es = p.es.map(it => ({ it: it, got: itemScore(it, p.ticks[it.id]), tried: !!(p.ticks[it.id] && Object.keys(p.ticks[it.id]).some(k => p.ticks[it.id][k])) }));
  // When essay maxima differ, compare percentage achieved, not raw marks.
  // The denominator must be the marks available on those same selected essays.
  const ranked = es.slice().sort((x, y) => {
    const xr = x.it.marks ? x.got / x.it.marks : 0;
    const yr = y.it.marks ? y.got / y.it.marks : 0;
    return yr - xr || y.got - x.got;
  });
  const counted = ranked.slice(0, p.choose);
  const cGot = counted.reduce((x, r) => x + r.got, 0);
  const cMax = counted.reduce((x, r) => x + r.it.marks, 0);
  const got = a + bGot + cGot, max = p.mcq.length + bMax + cMax;
  return { a: a, aMax: p.mcq.length, bGot: bGot, bMax: bMax, cGot: cGot, cMax: cMax, got: got, max: max,
    pct: max ? Math.round(got / max * 100) : 0, wrongQ: wrongQ, byTopic: byTopic, sn: sn, es: es, counted: counted.map(r => r.it.id) };
}
function bandOf(pct) {
  return pct >= 75 ? { t: 'Distinction range', c: 'var(--teal)' }
    : pct >= 50 ? { t: 'Pass', c: 'var(--amber)' } : { t: 'Below the 50% pass mark', c: 'var(--badline)' };
}

/* ---------- views ---------- */
function paperList() {
  const lic = licence();
  let act = LS.get(PK);
  if (act && !paperHasOnlyApprovedContent(act)) { LS.del(PK); if (S.paper && S.paper.id === act.id) S.paper = null; act = null; }
  const hist = LS.get(PH, []);
  let h = '<a class="back" href="#/test">&lsaquo; Tests</a><h1>Full exam papers</h1>' +
    '<p class="sub">Timed like the real thing: multiple choice, short notes and essays, one sitting. ' +
    'Aim for 75% or more in every paper.</p>';
  if (lic.mode === 'expired') return h + '<div class="card"><p class="muted">Renew to unlock exam papers.</p><button class="btn" data-act="renew">Enter a code</button></div>';
  if (act && act.phase !== 'result') {
    h += '<div class="hero"><div class="lab">Paper in progress</div><h2>' + esc(act.title) + '</h2>' +
      '<p>' + (act.phase === 'exam' ? 'Time left ' + mmss(act.ends - Date.now()) : 'Waiting to be marked') + '</p>' +
      '<a class="cta" href="#/paper/' + act.id + '"><span>Continue</span><span>&rarr;</span></a></div>';
  }
  h += '<div class="list">' + paperDefs().map(d => {
    const best = hist.filter(x => x.id === d.id).reduce((m, x) => Math.max(m, x.pct), -1);
    return '<a class="row" href="#/paper/' + d.id + '" style="text-decoration:none;color:inherit">' +
      '<span class="num">' + (d.minutes >= 60 ? (d.minutes / 60) + 'h' : d.minutes + 'm') + '</span><span class="txt">' +
      '<span class="ttl">' + esc(d.title) + '</span><span class="meta">' + d.mcq + ' MCQs, ' + d.short + ' short notes, ' +
      d.essay + (d.essay === 1 ? ' essay' : ' essays') + ' (answer ' + (d.choose || d.essay) + ')' + (best >= 0 ? ' · best ' + best + '%' : '') + '</span></span>' +
      '<span class="chev">&rsaquo;</span></a>';
  }).join('') + '</div>';
  if (hist.length) {
    h += '<h3>Your recent papers</h3><div class="card">' + hist.slice(-6).reverse().map(x =>
      '<div class="stat"><span>' + esc(x.title) + ' · ' + esc(x.date) + '</span><span>' + x.pct + '%</span></div>').join('') + '</div>';
  }
  return h;
}

function paperIntro(def) {
  const pools = paperReadiness(def);
  const sn = pools.shortCount, es = pools.essayCount;
  const thin = !pools.ready;
  return '<a class="back" href="#/paper">&lsaquo; Exam papers</a><h1>' + esc(def.title) + '</h1>' +
    '<p class="sub">' + (def.minutes / 60 >= 1 ? (def.minutes / 60) + ' hour' + (def.minutes === 60 ? '' : 's') : def.minutes + ' minutes') + ' · one sitting</p>' +
    '<div class="card"><div class="stat"><span>Section A</span><span>' + def.mcq + ' multiple choice, 1 mark each</span></div>' +
    '<div class="stat"><span>Section B</span><span>' + def.short + ' short notes, answer all</span></div>' +
    '<div class="stat"><span>Section C</span><span>' + def.essay + (def.essay === 1 ? ' essay' : ' essays') + ', answer ' + (def.choose || def.essay) + '</span></div>' +
    '<div class="stat"><span>Pass mark</span><span>50%</span></div></div>' +
    '<h3>Rules</h3><div class="note"><ul>' +
    '<li>The clock starts when you press Start and does not stop. When it reaches zero the paper closes.</li>' +
    '<li>Write Sections B and C on paper, as in the exam. You may also type notes in the boxes.</li>' +
    '<li>Suggested split: Section A ' + def.splitA + ' minutes, Section B ' + def.splitB + ', Section C ' + def.splitC + '.</li>' +
    '<li>After the paper, you mark your own written answers against a marking outline. Be honest: one tick per point you really covered.</li></ul></div>' +
    (thin ? '<p class="src" style="margin-top:12px">This paper is not available yet. Approved pool: ' + pools.mcqCount + '/' + def.mcq + ' MCQs, ' + sn + '/' + def.short + ' short notes and ' + es + '/' + def.essay + ' essays. Only content explicitly marked reviewed by the human reviewer can enter a formal paper.</p>' : '') +
    (pools.ready ? '<button class="btn" data-act="p-start" data-id="' + def.id + '">Start the paper</button>' : '<button class="btn" disabled>Awaiting content review</button>');
}

function mcqCard(q, i, chosen) {
  return '<div class="card pq" data-qi="' + i + '" style="margin-bottom:12px"><p class="src" style="margin-bottom:4px">Question ' + (i + 1) + '</p>' +
    '<p class="q" style="font-size:var(--t3);margin:0 0 12px">' + esc(q.stem) + '</p><div class="opts">' +
    q.options.map((o, k) => '<button class="opt' + (chosen === k ? ' chosen' : '') + '" data-act="p-ans" data-q="' + i + '" data-i="' + k + '">' + esc(o) + '</button>').join('') +
    '</div></div>';
}
function writtenCard(it, n, p) {
  return '<div class="card" style="margin-bottom:12px"><p class="src" style="margin-bottom:4px">' + esc(it.type) + ' ' + n + ' · ' + it.marks + ' marks · about ' + it.minutes + ' min</p>' +
    '<p class="q" style="font-size:var(--t3);margin:0 0 10px">' + esc(it.prompt) + '</p>' +
    '<textarea class="ta" data-draft="' + it.id + '" rows="5" placeholder="Write on paper, or type key points here">' +
    esc(p.draft[it.id] || '') + '</textarea></div>';
}
const answeredCount = p => p.ans.filter(a => a !== null).length;

function paperExam() {
  const p = S.paper;
  const sec = p.sec || 'A';
  const tabs = [['A', 'A · MCQ', answeredCount(p) + '/' + p.mcq.length], ['B', 'B · Short notes', p.sn.length], ['C', 'C · Essays', p.es.length]];
  let h = '<div class="pstick">' +
    '<div style="display:flex;justify-content:space-between;align-items:center"><b>' + esc(p.title) + '</b>' +
    '<span class="timer" id="ptimer">' + mmss(p.ends - Date.now()) + '</span></div>' +
    '<div class="tabrow">' + tabs.map(t =>
      '<button class="btn ' + (t[0] === sec ? '' : 'ghost') + '" data-act="p-sec" data-s="' + t[0] + '">' + t[1] +
      '<br><span id="pcount-' + t[0] + '" style="opacity:.8;font-size:var(--t1)">' + t[2] + '</span></button>').join('') + '</div></div>';
  if (sec === 'A') h += p.mcq.map((q, i) => mcqCard(q, i, p.ans[i])).join('');
  else if (sec === 'B') h += p.sn.map((it, i) => writtenCard(it, i + 1, p)).join('') || '<p class="muted">No short notes in this paper yet.</p>';
  else h += '<p class="src" style="margin-bottom:10px">Answer ' + p.choose + ' of the ' + p.es.length + ' essays.</p>' +
    (p.es.map((it, i) => writtenCard(it, i + 1, p)).join('') || '<p class="muted">No essays in this paper yet.</p>');
  h += '<button class="btn" data-act="p-submit" style="margin-top:14px">Hand in the paper</button>';
  return h;
}

function paperMark() {
  const p = S.paper;
  const markCard = (it, n) => {
    const t = p.ticks[it.id] || {};
    const got = it.outline.filter((_, i) => t[i]).length;
    return '<div class="card" style="margin-bottom:12px" data-mid="' + it.id + '"><p class="src" style="margin-bottom:4px">' + esc(it.type) + ' ' + n + ' · ' + it.marks + ' marks</p>' +
      '<p class="q" style="font-size:var(--t3);margin:0 0 10px">' + esc(it.prompt) + '</p>' +
      (p.draft[it.id] ? '<p class="src" style="margin-bottom:10px;white-space:pre-wrap">Your notes: ' + esc(p.draft[it.id]) + '</p>' : '') +
      '<div class="opts">' + it.outline.map((o, i) => '<button class="opt' + (t[i] ? ' correct' : '') + '" data-act="p-tick" data-id="' + it.id + '" data-i="' + i + '">' + esc(o) + '</button>').join('') + '</div>' +
      '<p class="src" style="margin-top:10px">Points covered: <b class="pgot">' + got + '</b> of ' + it.outline.length + '</p></div>';
  };
  return '<h1>Mark your written answers</h1><p class="sub">Section A is already marked. Tick each point your written answer really covered. ' +
    'For essays, mark every essay you wrote; the best ' + p.choose + ' will count.</p>' +
    (p.sn.length ? '<h3>Section B · Short notes</h3>' + p.sn.map((it, i) => markCard(it, i + 1)).join('') : '') +
    (p.es.length ? '<h3>Section C · Essays</h3>' + p.es.map((it, i) => markCard(it, i + 1)).join('') : '') +
    '<button class="btn" data-act="p-finish">Finish marking and see my result</button>';
}

function paperResult() {
  const p = S.paper, r = scorePaper(p), b = bandOf(r.pct);
  const used = Math.min(p.finishedAt || Date.now(), p.ends) - p.started;
  let h = '<p class="sub" style="margin-bottom:6px">' + esc(p.title) + ' · time used ' + mmss(used) + ' of ' + p.minutes + ' min</p>' +
    '<p class="big" style="color:' + b.c + '">' + r.pct + '%</p>' +
    '<p class="sub">' + r.got.toFixed(1).replace(/\.0$/, '') + ' of ' + r.max + ' marks · ' + b.t + '</p>' +
    '<p class="src" style="margin:-12px 0 16px">The pass mark is 50%. 75% is our study target for distinction; your school may set its own cut-off.</p>' +
    '<div class="card"><div class="stat"><span>Section A · MCQ</span><span>' + r.a + ' / ' + r.aMax + '</span></div>' +
    '<div class="stat"><span>Section B · Short notes</span><span>' + r.bGot.toFixed(1).replace(/\.0$/, '') + ' / ' + r.bMax + '</span></div>' +
    '<div class="stat"><span>Section C · Essays</span><span>' + r.cGot.toFixed(1).replace(/\.0$/, '') + ' / ' + r.cMax + '</span></div></div>';
  const topics = Object.keys(r.byTopic).map(k => ({ k: k, n: r.byTopic[k].n, c: r.byTopic[k].c })).filter(x => x.c < x.n)
    .sort((x, y) => (x.c / x.n) - (y.c / y.n));
  if (topics.length) h += '<h3>Revise these first</h3><div class="card">' + topics.map(x =>
    '<div class="stat"><span>' + esc(x.k) + '</span><span>' + x.c + ' / ' + x.n + '</span></div>').join('') + '</div>';
  const missed = r.sn.concat(r.es.filter(e => r.counted.indexOf(e.it.id) >= 0)).filter(x => {
    const t = p.ticks[x.it.id] || {}; return x.it.outline.some((_, i) => !t[i]);
  });
  if (missed.length) {
    h += '<h3>Points you missed in written answers</h3>';
    missed.forEach(x => {
      const t = p.ticks[x.it.id] || {};
      h += '<div class="card" style="margin-bottom:10px"><p class="q" style="font-size:var(--t3);margin:0 0 8px">' + esc(x.it.prompt) + '</p><ul style="margin-left:18px">' +
        x.it.outline.map((o, i) => t[i] ? '' : '<li style="margin:5px 0">' + esc(o) + '</li>').join('') + '</ul></div>';
    });
  }
  if (r.wrongQ.length) {
    h += '<h3>Multiple choice you missed</h3>';
    r.wrongQ.forEach(q => {
      h += '<div class="card" style="margin-bottom:10px"><p class="q" style="font-size:var(--t3);margin:0 0 8px">' + esc(q.stem) + '</p>' +
        '<p class="src">You chose: ' + (q.chosen === null ? 'No answer' : esc(q.options[q.chosen])) + '</p>' +
        '<p style="color:var(--teal);font-weight:700;margin-top:6px">' + esc(q.options[q.answer]) + '</p>' +
        '<p style="margin-top:8px">' + esc(q.why) + '</p>' +
        '<p class="src" style="margin-top:8px">' + esc(q.topic) + '</p></div>';
    });
  }
  return h + '<a class="btn" href="#/paper" style="margin-top:14px">Back to exam papers</a>';
}

function viewPaper() {
  const lic = licence();
  if (!S.paperId) return paperList();
  const def = paperDef(S.paperId);
  if (!def) return '<p class="muted">Paper not found.</p>';
  if (lic.mode === 'expired') return '<div class="card"><p class="muted">Renew to unlock exam papers.</p><button class="btn" data-act="renew">Enter a code</button></div>';
  if (!S.paper || S.paper.id !== def.id) {
    const saved = LS.get(PK);
    if (saved && saved.id === def.id && saved.phase !== 'result') S.paper = saved;
  }
  let p = S.paper && S.paper.id === def.id ? S.paper : null;
  if (p && !paperHasOnlyApprovedContent(p)) { S.paper = null; LS.del(PK); p = null; }
  if (p && p.phase === 'exam' && Date.now() >= p.ends) { p.phase = 'mark'; p.finishedAt = p.ends; pSave(); }
  if (!p) return paperIntro(def);
  if (p.phase === 'exam') return paperExam();
  if (p.phase === 'mark') return paperMark();
  return paperResult();
}

/* ---------- timer and live updates ---------- */
function paperAfterRender() {
  const p = S.paper;
  if (!p || p.phase !== 'exam' || !S.paperId) return;
  tick = setInterval(() => {
    const left = p.ends - Date.now();
    const el = document.getElementById('ptimer');
    if (el) {
      el.textContent = mmss(left);
      el.style.color = left < 5 * 60000 ? 'var(--badline)' : left < 15 * 60000 ? 'var(--err)' : '';
    }
    if (left <= 0) { clearInterval(tick); tick = null; p.phase = 'mark'; p.finishedAt = p.ends; pSave(); render(); }
  }, 1000);
}

document.addEventListener('input', e => {
  const t = e.target.closest && e.target.closest('textarea[data-draft]');
  if (!t || !S.paper) return;
  S.paper.draft[t.dataset.draft] = t.value; pSave();
});

function paperAct(act, t) {
  const p = S.paper;
  if (act === 'p-start') {
    const def = paperDef(t.dataset.id);
    const paper = buildPaper(def);
    if (!paper) { render(); return true; }
    S.paper = paper; S.paperId = def.id; pSave(); render(); return true;
  }
  if (act === 'p-sec') { if (p) { p.sec = t.dataset.s; pSave(); render(); } return true; }
  if (act === 'p-ans') {
    if (!p || p.phase !== 'exam') return true;
    const qi = Number(t.dataset.q), k = Number(t.dataset.i);
    p.ans[qi] = p.ans[qi] === k ? null : k; pSave();
    const card = t.closest('.pq');
    if (card) card.querySelectorAll('.opt').forEach((b, idx) => b.classList.toggle('chosen', p.ans[qi] === idx));
    const c = document.getElementById('pcount-A'); if (c) c.textContent = answeredCount(p) + '/' + p.mcq.length;
    return true;
  }
  if (act === 'p-submit') {
    if (!p) return true;
    const open = p.mcq.length - answeredCount(p);
    if (!confirm((open ? open + ' multiple choice question' + (open === 1 ? ' is' : 's are') + ' unanswered. ' : '') +
      'Hand in the paper now? You cannot go back to the exam.')) return true;
    if (tick) { clearInterval(tick); tick = null; }
    p.phase = 'mark'; p.finishedAt = Date.now(); pSave(); render(); return true;
  }
  if (act === 'p-tick') {
    if (!p) return true;
    const id = t.dataset.id, i = Number(t.dataset.i);
    const tk = p.ticks[id] || (p.ticks[id] = {});
    tk[i] = !tk[i]; pSave();
    t.classList.toggle('correct', !!tk[i]);
    const card = t.closest('[data-mid]');
    const g = card && card.querySelector('.pgot');
    if (g) g.textContent = card.querySelectorAll('.opt.correct').length;
    return true;
  }
  if (act === 'p-finish') {
    if (!p) return true;
    const r = scorePaper(p);
    const hist = LS.get(PH, []);
    hist.push({ id: p.id, title: p.title, pct: r.pct, date: today() });
    LS.set(PH, hist.slice(-40));
    p.phase = 'result'; pSave(); render(); return true;
  }
  return false;
}
