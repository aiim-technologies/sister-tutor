import test from 'node:test';
import assert from 'node:assert/strict';
import block from '../functions/_lib/year1-block2.js';
const m = block.learningModules.find(x => x.courseId === 'nursing-foundation-ii');
test('Stage 19 adds 15 original draft MCQs to each Nursing Foundation II section', () => {
  assert.equal(m.sections.length, 4);
  for (const s of m.sections) assert.equal(s.questions.length, 15, s.id);
});
test('all new Nursing Foundation II items are complete and remain unverified', () => {
  const qs=m.sections.flatMap(s=>s.questions);
  assert.equal(qs.length,60);
  assert.equal(new Set(qs.map(q=>q.id)).size,60);
  for (const q of qs) {
    assert.equal(q.reviewed,false); assert.equal(q.draft,true);
    assert.match(q.reviewStatus,/unverified/);
    assert.equal(q.options.length,4);
    assert.ok(q.answer>=0 && q.answer<4);
    assert.ok(q.stem.length>25 && q.why.length>30 && q.why_not.length>30 && q.source);
    assert.ok(q.options.every(x=>typeof x==='string' && x.length>3));
  }
  assert.equal(m.review.academicReviewed,false);
  assert.equal(m.review.clinicalReviewed,false);
  assert.equal(m.review.assessmentReviewed,false);
  assert.equal(m.review.releaseApproved,false);
});
test('no Nursing Foundation II written papers or formal assessment approval are created', () => {
  assert.deepEqual(block.written,[]); assert.deepEqual(block.papers,[]);
});
