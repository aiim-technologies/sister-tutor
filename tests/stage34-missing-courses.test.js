import test from 'node:test';
import assert from 'node:assert/strict';
import block1 from '../functions/_lib/year1-block1.js';

const byId = id => block1.courses.find(c => c.id === id);

test('the five courses that were listed as "coming next" now exist', () => {
  for (const id of ['biochem', 'biophys', 'psych', 'socio', 'firstaid']) {
    assert.ok(byId(id), 'missing course ' + id);
  }
  assert.deepEqual(block1.planned, [], 'nothing should remain in the coming-next list');
});

test('every new course carries notes, sources and at least four questions per topic', () => {
  for (const id of ['biochem', 'biophys', 'psych', 'socio']) {
    const c = byId(id);
    assert.ok(c.topics.length >= 4, id + ' has too few topics');
    for (const t of c.topics) {
      assert.ok(t.notes.summary.length > 80, t.id + ' summary too short');
      assert.ok(t.notes.key_points.length >= 4, t.id + ' needs at least four key points');
      assert.ok(t.notes.source.includes('Teaching Guide'), t.id + ' needs a guide source');
      assert.ok(t.questions.length >= 4, t.id + ' needs at least four questions');
    }
  }
});

test('First Aid gained bandaging, casualty movement, HIV risk and other accidents', () => {
  const ids = byId('firstaid').topics.map(t => t.id);
  for (const id of ['fa-bandage', 'fa-move', 'fa-hiv', 'fa-otheracc']) assert.ok(ids.includes(id), 'missing ' + id);
  assert.ok(ids.length >= 8);
});

test('the whole Block I bank is structurally sound', () => {
  const qids = new Set(), tids = new Set();
  for (const c of block1.courses) {
    for (const t of c.topics) {
      assert.ok(!tids.has(t.id), 'duplicate topic id ' + t.id);
      tids.add(t.id);
      assert.equal(typeof t.weight, 'number');
      for (const q of t.questions) {
        assert.ok(!qids.has(q.id), 'duplicate question id ' + q.id);
        qids.add(q.id);
        assert.equal(q.options.length, 4, q.id);
        assert.ok(q.answer >= 0 && q.answer < 4, q.id);
        assert.equal(new Set(q.options.map(o => o.toLowerCase())).size, 4, q.id + ' duplicate options');
        assert.ok(q.why && q.source, q.id + ' needs why and source');
        assert.equal(q.reviewed, false, q.id + ' must stay unreviewed until a human signs it off');
      }
    }
  }
  assert.ok(qids.size >= 1269, 'question count dropped unexpectedly: ' + qids.size);
});

test('answer positions stay spread so a guesser gains nothing', () => {
  const pos = [0, 0, 0, 0];
  for (const c of block1.courses) for (const t of c.topics) for (const q of t.questions) pos[q.answer]++;
  const total = pos.reduce((a, b) => a + b, 0);
  for (const n of pos) assert.ok(n / total > 0.15 && n / total < 0.35, 'answer position is skewed: ' + pos.join('/'));
});

test('new questions are inside the collapsed tree, under a real course category', async () => {
  await import('../public/tree.js');
  const T = globalThis.STTree;
  const topics = [];
  for (const c of block1.courses) {
    for (const t of c.topics) {
      topics.push({ id: t.id, title: t.title, course: c.title, courseId: c.id, blockId: 'year1-block1', blockTitle: block1.block, group: t.group });
    }
  }
  const tree = T.buildTree(topics);
  assert.equal(T.countTopics(tree[0]), topics.length);
  const course = tree[0].blocks[0].courses.find(c => c.courseId === 'psych');
  assert.ok(course.categories.length >= 1);
  assert.equal(course.categories[0].name, 'Psychology');
});
