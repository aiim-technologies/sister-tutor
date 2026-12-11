import test from 'node:test';
import assert from 'node:assert/strict';
import block2 from '../functions/_lib/year1-block2.js';

test('Stage 26 expands the first three IPC sections to 15 distinct unverified MCQs each', () => {
  const mod = block2.learningModules.find(x => x.courseId === 'infection-prevention-control');
  assert.ok(mod);
  for (const id of ['ipc-terms', 'ipc-importance', 'ipc-programme']) {
    const section = mod.sections.find(x => x.id === id);
    assert.ok(section);
    assert.equal(section.questions.length, 15, id);
    assert.equal(new Set(section.questions.map(q => q.id)).size, 15, `${id} IDs`);
    assert.equal(new Set(section.questions.map(q => q.stem.trim().toLowerCase())).size, 15, `${id} stems`);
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
