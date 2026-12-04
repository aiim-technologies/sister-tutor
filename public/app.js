'use strict';

const K = { lic:'st.licence', prog:'st.progress', trial:'st.trial',
            device:'st.device', content:'st.content' };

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

function deviceId() {
  let d = LS.get(K.device);
  if (!d) { d = 'dev-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36); LS.set(K.device, d); }
  return d;
}

function licence() {
  const lic = LS.get(K.lic);
  if (lic && lic.exp) {
    return lic.exp >= today() ? Object.assign({ mode: 'active' }, lic)
                              : Object.assign({ mode: 'expired' }, lic);
  }
  const t = LS.get(K.trial);
  if (t) {
    const used = days(t.started, today());
    if (used < 3) return { mode: 'trial', daysLeft: 3 - used };
    return { mode: 'expired', trial: true };
  }
  return { mode: 'new' };
}

let CONTENT = null;
async function loadContent() {
  if (CONTENT) return CONTENT;
  try {
    const r = await fetch('/content/year1-block1.json', { cache: 'no-store' });
    if (!r.ok) throw new Error('no content');
    CONTENT = await r.json();
    LS.set(K.content, CONTENT);
  } catch (e) {
    CONTENT = LS.get(K.content, null);
  }
  return CONTENT;
}

function allTopics() {
  if (!CONTENT || !CONTENT.courses) return [];
  const out = [];
  CONTENT.courses.forEach(c => (c.topics || []).forEach(t => {
    out.push({ id: t.id, title: t.title, course: c.title, notes: t.notes, questions: t.questions || [] });
  }));
  return out;
}
const topicById = id => allTopics().find(t => t.id === id);
const allQuestions = () => allTopics().flatMap(t => t.questions.map(q => Object.assign({ topic: t.title }, q)));

const S = { view: 'home', topicId: null, session: null, result: null };
let tick = null;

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
  } catch (e) { /* offline is fine */ }
}

function record(qid, correct) {
  const p = LS.get(K.prog, {});
  const e = p[qid] || { n: 0, c: 0 };
  e.n++; if (correct) e.c++;
  p[qid] = e;
  LS.set(K.prog, p);
}

function render() {
  if (tick) { clearInterval(tick); tick = null; }
  const chip = document.getElementById('licchip');
  const lic = licence();
  chip.className = 'chip' + (lic.mode === 'active' ? ' ok' : lic.mode === 'expired' ? ' bad' : '');
  chip.textContent = lic.mode === 'active' ? 'Active' : lic.mode === 'trial' ? 'Trial' : lic.mode === 'expired' ? 'Ended' : 'New';

  const app = document.getElementById('app');
  if (!CONTENT) { app.innerHTML = '<p class="muted">Loading…</p>'; return; }

  let html = '';
  if (S.view === 'topic') html = viewTopic();
  else if (S.view === 'notes') html = viewNotes();
  else if (S.view === 'session') html = viewSession();
  else if (S.view === 'result') html = viewResult();
  else html = viewHome();
  app.innerHTML = html + '<p class="foot">Sister Tutor · Year I Block I · content under review</p>';
  window.scrollTo(0, 0);

  if (S.view === 'session' && S.session && S.session.mode === 'paper' && S.session.ends) startTimer();
}

function activateCard() {
  return '<div class="card">' +
    '<label for="code">Access code</label>' +
    '<input id="code" type="text" inputmode="text" autocomplete="off" placeholder="ST-XXXX-XXXX">' +
    '<p id="err" class="muted" style="color:#a02a2a;min-height:1.2em;margin:.5rem 0 0"></p>' +
    '<button class="btn wide" data-act="activate" style="margin-top:.4rem">Activate</button>' +
    '<button class="btn ghost wide" data-act="trial" style="margin-top:.5rem">Try it free for 3 days</button>' +
    '</div>';
}

function viewHome() {
  const lic = licence();
  let head = '';
  if (lic.mode === 'new') {
    head = '<h1>Revision for student nurses</h1>' +
      '<p class="muted">Year I Block I is ready. The first topic is free forever; a code opens the rest.</p>' + activateCard();
  } else if (lic.mode === 'expired') {
    head = '<h1>Your access has ended</h1><p class="muted">' +
      (lic.trial ? 'Your three-day trial is over.' : 'This licence expired on ' + esc(lic.exp) + '.') +
      ' Notes stay open and questions are paused. Send your payment and your code will be extended.</p>' + activateCard();
  } else {
    const sub = lic.mode === 'trial'
      ? 'Trial · ' + lic.daysLeft + ' day' + (lic.daysLeft === 1 ? '' : 's') + ' left'
      : 'Active until ' + esc(lic.exp);
    head = '<h1>' + (lic.learner ? esc(lic.learner) : 'Revision') + '</h1>' +
      '<p class="muted">Year I Block I · ' + sub + '</p>';
  }

  const topics = allTopics();
  const prog = LS.get(K.prog, {});
  let list = '';
  topics.forEach(t => {
    const done = t.questions.filter(q => prog[q.id]).length;
    list += '<li><a class="item" href="#/topic/' + t.id + '"><span>' + esc(t.title) +
      '<small>' + esc(t.course) + ' · ' + done + ' of ' + t.questions.length + ' answered</small></span>' +
      '<span class="go">Open</span></a></li>';
  });

  const modes = lic.mode === 'expired' ? '' :
    '<h2>Test yourself</h2><div class="card soft">' +
    '<a class="btn wide" href="#" data-act="mixed">Mixed revision, 20 questions</a>' +
    '<a class="btn ghost wide" href="#" data-act="paper" style="margin-top:.5rem">Paper practice, 30 questions, 60 minutes</a>' +
    '<p class="muted" style="font-size:.85rem;margin:.7rem 0 0">Mixed revision explains each answer as you go. ' +
    'Paper practice marks at the end and shows every question you missed.</p></div>';

  return head + '<h2>Topics</h2><ul class="list">' + list + '</ul>' + modes;
}

function viewTopic() {
  const t = topicById(S.topicId);
  if (!t) return '<p class="muted">Topic not found.</p>';
  const lic = licence();
  const locked = lic.mode === 'expired' && t.id !== 'cell';
  return '<p class="muted"><a href="#/">Back</a></p>' +
    '<h1>' + esc(t.title) + '</h1><p class="muted">' + esc(t.course) + '</p>' +
    '<div class="card soft"><p>' + esc(t.notes.summary) + '</p>' +
    '<a class="btn ghost wide" href="#/notes/' + t.id + '">Read the revision notes</a></div>' +
    (locked
      ? '<div class="card"><p class="muted">Questions are paused until your access is renewed.</p></div>'
      : '<a class="btn wide" data-act="practice" data-id="' + t.id + '">Practice, ' + t.questions.length + ' questions</a>' +
        '<a class="btn ghost wide" data-act="test" data-id="' + t.id + '" style="margin-top:.5rem">Topic test, marked at the end</a>');
}

function viewNotes() {
  const t = topicById(S.topicId);
  if (!t) return '<p class="muted">Topic not found.</p>';
  const n = t.notes;
  const sec = (h, arr) => arr && arr.length
    ? '<h3>' + h + '</h3><ul>' + arr.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '';
  return '<p class="muted"><a href="#/topic/' + t.id + '">Back</a></p>' +
    '<h1>' + esc(t.title) + '</h1><div class="note">' +
    '<p>' + esc(n.summary) + '</p>' +
    sec('Key points', n.key_points) +
    sec('Numbers to know', n.numbers) +
    sec('Red flags', n.red_flags) +
    sec('Exam traps', n.exam_traps) +
    '<p class="src">Source: ' + esc(n.source) + '</p></div>' +
    '<a class="btn wide" data-act="practice" data-id="' + t.id + '">Practise this topic</a>';
}

function startSession(mode, qs, extra) {
  if (!qs.length) { alert('No questions in that set yet.'); return; }
  S.session = Object.assign({ mode: mode, qs: qs, i: 0, answers: new Array(qs.length).fill(null), revealed: false }, extra || {});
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
    fb = '<div class="feedback' + (ok ? '' : ' bad') + '">' +
      '<h4>' + (ok ? 'Correct' : 'The answer is ' + esc(q.options[q.answer])) + '</h4>' +
      '<p>' + esc(q.why) + '</p>' +
      (q.why_not ? '<h4>Why the others are wrong</h4><p>' + esc(q.why_not) + '</p>' : '') +
      '<h4>Source</h4><p class="src">' + esc(q.source) + '</p>' +
      (q.reviewed ? '' : '<p><span class="flag">Not yet reviewed by a nurse educator</span></p>') +
      '</div>';
  }

  const last = s.i === s.qs.length - 1;
  const btn = s.revealed
    ? '<button class="btn wide" data-act="next">' + (last ? 'Finish' : 'Next question') + '</button>'
    : (s.mode === 'test' || s.mode === 'paper')
      ? '<button class="btn wide" data-act="next"' + (chosen === null ? ' disabled' : '') + '>' +
        (last ? 'Submit' : 'Next') + '</button>' : '';

  return '<div class="row"><span class="muted">' + esc(s.label || '') + '</span>' + timer + '</div>' +
    '<div class="progress"><span style="width:' + pct + '%"></span></div>' +
    '<p class="muted" style="font-size:.85rem">Question ' + (s.i + 1) + ' of ' + s.qs.length + '</p>' +
    '<p class="q">' + esc(q.stem) + '</p>' +
    '<div class="opts">' + opts + '</div>' + fb + btn;
}

function finishSession() {
  const s = S.session;
  const wrong = [];
  let score = 0;
  s.qs.forEach((q, i) => {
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
  let h = '<h1>' + r.score + ' of ' + r.total + '</h1>' +
    '<p class="big">' + pct + '%</p>' +
    '<p class="muted">' + (pct >= 50 ? 'A pass at the 50% mark.' : 'Below the 50% pass mark.') + '</p>' +
    '<a class="btn wide" href="#/">Back to topics</a>';
  if (!r.wrong.length) {
    return h + '<div class="card soft"><p>Nothing wrong. That is a clean paper.</p></div>';
  }
  h += '<h2>Questions you missed</h2>';
  r.wrong.forEach(q => {
    const yours = q.chosen === null ? 'No answer' : esc(q.options[q.chosen]);
    h += '<div class="card"><p class="q" style="font-size:1rem">' + esc(q.stem) + '</p>' +
      '<p class="muted" style="font-size:.9rem">You chose: ' + yours + '</p>' +
      '<p><strong>' + esc(q.options[q.answer]) + '</strong></p>' +
      '<p>' + esc(q.why) + '</p>' +
      (q.why_not ? '<p class="muted">' + esc(q.why_not) + '</p>' : '') +
      '<p class="src">' + esc(q.source) + ' · ' + esc(q.topic) + '</p>' +
      (q.reviewed ? '' : '<p><span class="flag">Not yet reviewed by a nurse educator</span></p>') +
      '</div>';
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
    LS.set(K.lic, { code: d.code, token: d.token, exp: d.expires, learner: d.learner || '' });
    render();
  } catch (e) {
    err.textContent = 'No connection. Activation needs the internet once.';
  }
}

document.addEventListener('click', async e => {
  const t = e.target.closest('[data-act]');
  if (!t) return;
  const act = t.dataset.act;
  if (act !== 'answer') e.preventDefault();

  if (act === 'activate') return activate();

  if (act === 'trial') {
    if (!LS.get(K.trial)) LS.set(K.trial, { started: today() });
    render(); return;
  }
  if (act === 'practice') {
    const tp = topicById(t.dataset.id);
    startSession('practice', shuffle(tp.questions), { label: tp.title });
    return;
  }
  if (act === 'test') {
    const tp = topicById(t.dataset.id);
    startSession('test', shuffle(tp.questions), { label: tp.title + ' test' });
    return;
  }
  if (act === 'mixed') {
    startSession('practice', shuffle(allQuestions()).slice(0, 20), { label: 'Mixed revision' });
    return;
  }
  if (act === 'paper') {
    startSession('paper', shuffle(allQuestions()).slice(0, 30),
      { label: 'Paper practice', ends: Date.now() + 60 * 60000 });
    return;
  }
  if (act === 'answer') {
    const s = S.session;
    if (!s) return;
    const i = Number(t.dataset.i);
    if (s.revealed) return;
    s.answers[s.i] = i;
    if (s.mode === 'practice') {
      s.revealed = true;
      record(s.qs[s.i].id, i === s.qs[s.i].answer);
    }
    render(); return;
  }
  if (act === 'next') {
    const s = S.session;
    if (!s) return;
    if (s.revealed) s.revealed = false;
    if (s.i < s.qs.length - 1) { s.i++; render(); }
    else finishSession();
    return;
  }
});

async function boot() {
  await loadContent();
  if (!CONTENT) {
    document.getElementById('app').innerHTML =
      '<p class="muted">Content could not be loaded. Check your connection once, then reopen.</p>';
    return;
  }
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
  window.addEventListener('hashchange', () => {
    const h = location.hash.replace(/^#/, '') || '/';
    const p = h.split('/').filter(Boolean);
    if (p[0] === 'topic') { S.view = 'topic'; S.topicId = p[1]; }
    else if (p[0] === 'notes') { S.view = 'notes'; S.topicId = p[1]; }
    else if (p[0] === 'session') S.view = 'session';
    else if (p[0] === 'result') S.view = 'result';
    else S.view = 'home';
    render();
  });
  S.view = 'home';
  render();
  checkin().then(render);
}

boot();
