import test from 'node:test';
import assert from 'node:assert/strict';
import block1 from '../functions/_lib/year1-block1.js';
import block2 from '../functions/_lib/year1-block2-stage17-data.js';

const newItems = [
  ...(block1.courses ?? []).flatMap(c => (c.topics ?? []).flatMap(t => (t.questions ?? []).filter(q => q.provenance?.stage === 29))),
  ...(block2.learningModules ?? []).flatMap(m => (m.sections ?? []).flatMap(s => (s.questions ?? []).filter(q => q.provenance?.stage === 29)))
];

test('Stage29 adds the consolidated source-grounded content in one pass', () => {
  assert.equal(newItems.length, 948);
  assert.equal(newItems.filter(q => q.provenance?.stage === 29 && q.reviewed === false && q.draft === true).length, 948);
});

test('Stage29 items have four distinct options, valid keys, explanations and source provenance', () => {
  for (const q of newItems) {
    assert.equal(q.options.length, 4, q.id);
    assert.equal(new Set(q.options.map(x => String(x).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim())).size, 4, q.id);
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, q.id);
    assert.ok(q.why && q.why_not && q.source, q.id);
    assert.match(q.reviewStatus, /unverified/);
    assert.ok(q.provenance.sourceSection && q.provenance.method, q.id);
    assert.ok(Array.isArray(q.provenance.riskFlags) && q.provenance.riskFlags.length > 0, q.id);
  }
});

test('Stage29 preserves Block II formal-assessment and release gates', () => {
  assert.ok(block2.learningModules.every(m => m.releaseGate?.formalAssessmentApproved !== true));
  assert.ok(block2.learningModules.every(m => m.review?.releaseApproved === false));
  assert.deepEqual(block2.papers ?? [], []);
  assert.deepEqual(block2.written ?? [], []);
});
