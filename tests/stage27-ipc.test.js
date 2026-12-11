import test from 'node:test';
import assert from 'node:assert/strict';
import block2 from '../functions/_lib/year1-block2.js';

test('Stage 27 completes all nine IPC sections to at least 15 unverified draft MCQs', () => {
  const mod = block2.learningModules.find(x => x.courseId === 'infection-prevention-control');
  assert.ok(mod);
  assert.equal(mod.sections.length, 9);
  for (const section of mod.sections) {
    assert.ok(section.questions.length >= 15, `${section.id}: ${section.questions.length}`);
    assert.equal(new Set(section.questions.map(q => q.id)).size, section.questions.length, `${section.id} IDs`);
    assert.equal(new Set(section.questions.map(q => q.stem.trim().toLowerCase())).size, section.questions.length, `${section.id} stems`);
    for (const q of section.questions) {
      assert.equal(q.reviewed, false);
      assert.equal(q.draft, true);
      assert.match(q.reviewStatus, /unverified/);
      assert.equal(q.options.length, 4);
      assert.equal(new Set(q.options).size, 4);
      assert.ok(q.why && q.why_not && q.source);
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4);
    }
  }
  assert.equal(mod.review.releaseApproved, false);
});

test('Stage 27 does not add operational IPC protocols or formal assessment items', () => {
  const mod = block2.learningModules.find(x => x.courseId === 'infection-prevention-control');
  assert.deepEqual(mod.written, []);
  assert.deepEqual(mod.papers, []);
  assert.equal(mod.review.clinicalReviewed, false);
  assert.equal(mod.review.protocolVerified, false);
  assert.equal(mod.review.releaseApproved, false);
});
