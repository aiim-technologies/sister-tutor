import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../public/papers.js', import.meta.url), 'utf8');
function loadPaperModule({ topics = [], written = [] } = {}) {
  const context = {
    CONTENT: { papers: [], written },
    S: { paper: null, paperId: null },
    LS: { get: (_key, fallback) => fallback, set() {} },
    allTopics: () => topics,
    shuffle: values => values.slice(),
    shuffleQ: q => q,
    esc: value => String(value),
    render() {},
    licence: () => ({ mode: 'active' }),
    document: { addEventListener() {} },
    Date,
    Math,
    Set,
    Object,
    Array,
    String,
    Number,
    confirm: () => true,
    today: () => '2026-12-10'
  };
  vm.createContext(context);
  vm.runInContext(source, context);
  return context;
}

const def = { id: 'p-test', title: 'Test paper', minutes: 60, courses: ['c1'], extra: [],
  mcq: 2, short: 1, essay: 2, choose: 1 };

test('formal paper pools exclude unreviewed and missing review flags', () => {
  const context = loadPaperModule({
    topics: [{ id: 't1', courseId: 'c1', weight: 1, questions: [
      { id: 'approved', reviewed: true }, { id: 'pending', reviewed: false }, { id: 'unset' }
    ] }],
    written: [
      { id: 'sn-ok', type: 'Short note', reviewed: true, papers: ['p-test'], marks: 5 },
      { id: 'sn-pending', type: 'Short note', reviewed: false, papers: ['p-test'], marks: 5 },
      { id: 'essay-pending', type: 'Essay', reviewed: false, papers: ['p-test'], marks: 10 }
    ]
  });
  const readiness = context.paperReadiness(def);
  assert.equal(readiness.mcqCount, 1);
  assert.equal(readiness.shortCount, 1);
  assert.equal(readiness.essayCount, 0);
  assert.equal(readiness.ready, false);
  assert.equal(context.buildPaper(def), null);
});

test('paper generation uses only explicitly approved questions and written items', () => {
  const context = loadPaperModule({
    topics: [{ id: 't1', title: 'Topic', courseId: 'c1', weight: 1, questions: [
      { id: 'q1', reviewed: true }, { id: 'q2', reviewed: true }, { id: 'q3', reviewed: false }
    ] }],
    written: [
      { id: 'sn1', type: 'Short note', reviewed: true, papers: ['p-test'], marks: 5, outline: ['a'] },
      { id: 'e1', type: 'Essay', reviewed: true, papers: ['p-test'], marks: 10, outline: ['a'] },
      { id: 'e2', type: 'Essay', reviewed: true, papers: ['p-test'], marks: 10, outline: ['a'] },
      { id: 'e3', type: 'Essay', reviewed: false, papers: ['p-test'], marks: 10, outline: ['a'] }
    ]
  });
  const paper = context.buildPaper(def);
  assert.ok(paper);
  assert.deepEqual(Array.from(paper.mcq, q => q.id).sort(), ['q1', 'q2']);
  assert.equal(paper.sn[0].id, 'sn1');
  assert.equal(paper.es.length, 2);
  assert.ok(paper.es.every(item => item.reviewed === true));
});

test('essay selection compares percentage and denominator matches selected essays', () => {
  const context = loadPaperModule();
  const outline10 = Array.from({ length: 10 }, (_, i) => 'a' + i);
  const outline20 = Array.from({ length: 20 }, (_, i) => 'b' + i);
  const paper = {
    mcq: [], ans: [], sn: [], es: [
      { id: 'essay-10', marks: 10, outline: outline10 },
      { id: 'essay-20', marks: 20, outline: outline20 }
    ],
    choose: 1,
    ticks: {
      'essay-10': Object.fromEntries(outline10.slice(0, 9).map((_, i) => [i, true])),
      'essay-20': Object.fromEntries(outline20.slice(0, 16).map((_, i) => [i, true]))
    }
  };
  const result = context.scorePaper(paper);
  assert.equal(result.counted[0], 'essay-10'); // 90% beats 80%, despite fewer raw marks
  assert.equal(result.cGot, 9);
  assert.equal(result.cMax, 10); // denominator belongs to the selected essay
  assert.equal(result.max, 10);
  assert.equal(result.pct, 90);
});

test('previously saved papers containing pending content are invalidated', () => {
  const context = loadPaperModule();
  const approved = { mcq: [{ reviewed: true }], sn: [{ reviewed: true }], es: [{ reviewed: true }] };
  assert.equal(context.paperHasOnlyApprovedContent(approved), true);
  approved.mcq.push({ reviewed: false });
  assert.equal(context.paperHasOnlyApprovedContent(approved), false);
  assert.equal(context.paperHasOnlyApprovedContent({ mcq: [], sn: [], es: [{}] }), false);
});
