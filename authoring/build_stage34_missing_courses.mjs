// Stage 34: add the five Block I courses the student app was still listing as "coming next",
// and remove them from that list. Merges authoring/stage34_part_a.json and _part_b.json into
// functions/_lib/year1-block1.js, preserving every existing course untouched.
import fs from 'node:fs';

const ROOT = new URL('../', import.meta.url).pathname;
const FILE = ROOT + 'functions/_lib/year1-block1.js';

const raw = fs.readFileSync(FILE, 'utf8');
const data = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1));

const partA = JSON.parse(fs.readFileSync(ROOT + 'authoring/stage34_part_a.json', 'utf8'));
const partB = JSON.parse(fs.readFileSync(ROOT + 'authoring/stage34_part_b.json', 'utf8'));
const incoming = [...partA.courses, ...partB.courses];

const byId = new Map(data.courses.map(c => [c.id, c]));
const added = [], appended = [];

for (const c of incoming) {
  const existing = byId.get(c.id);
  if (existing) {
    // append: add only topics whose ids are not already present
    const have = new Set(existing.topics.map(t => t.id));
    for (const t of c.topics) {
      if (have.has(t.id)) continue;
      existing.topics.push(t);
      appended.push(c.id + '/' + t.id);
    }
  } else {
    const course = { id: c.id, title: c.title, topics: c.topics };
    data.courses.push(course);
    byId.set(c.id, course);
    added.push(c.id);
  }
}

// These are no longer "coming next".
const supplied = new Set(incoming.map(c => c.id));
data.planned = (data.planned || []).filter(p => {
  const name = p.split(':')[0].trim().toLowerCase();
  return ![...supplied].some(id => id === name || (name === 'first aid' && id === 'firstaid'));
});

// Integrity: unique ids, valid answers, no duplicate question ids across the whole block.
const seenQ = new Set();
const seenT = new Set();
for (const c of data.courses) {
  if (seenT.has(c.id)) throw new Error('duplicate course id ' + c.id);
  seenT.add(c.id);
  for (const t of c.topics) {
    if (seenQ.has(t.id)) throw new Error('duplicate topic id ' + t.id);
    seenQ.add(t.id);
    for (const q of t.questions) {
      if (seenQ.has(q.id)) throw new Error('duplicate question id ' + q.id);
      seenQ.add(q.id);
      if (!Array.isArray(q.options) || q.options.length !== 4) throw new Error(q.id + ' needs 4 options');
      if (!(q.answer >= 0 && q.answer < 4)) throw new Error(q.id + ' has a bad answer index');
      if (new Set(q.options.map(o => o.toLowerCase())).size !== 4) throw new Error(q.id + ' has duplicate options');
      if (!q.source) throw new Error(q.id + ' has no source');
    }
    if (!t.notes || !t.notes.summary || !t.notes.source) throw new Error(t.id + ' notes incomplete');
  }
}

fs.writeFileSync(FILE, 'export default ' + JSON.stringify(data) + ';\n');
console.log('courses added:', added.join(', ') || 'none');
console.log('topics appended:', appended.join(', ') || 'none');
console.log('planned now:', JSON.stringify(data.planned));
console.log('courses:', data.courses.length, '| topics:', data.courses.reduce((n, c) => n + c.topics.length, 0),
  '| questions:', data.courses.reduce((n, c) => n + c.topics.reduce((m, t) => m + t.questions.length, 0), 0));
