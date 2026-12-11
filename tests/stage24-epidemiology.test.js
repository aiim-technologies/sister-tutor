import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const source = await readFile(new URL('../functions/_lib/year1-block2-stage17-data.js', import.meta.url), 'utf8');
const data = (await import('../functions/_lib/year1-block2-stage17-data.js')).default;
const epi = data.learningModules.find(m => m.courseId === 'epidemiology');
test('Stage 24 expands Epidemiology sections 4–6 with 45 original unverified items', () => {
  for (const id of ['epi-causation','epi-measures-prevention','epi-data']) {
    const section = epi.sections.find(s => s.id === id);
    assert.ok(section);
    assert.ok(section.questions.length >= 15);
  }
  const added = epi.sections.flatMap(s => s.questions).filter(q => q.id?.endsWith('-s24'));
  assert.equal(added.length, 45);
  assert.ok(added.every(q => q.reviewed === false && q.draft === true && /unverified/.test(q.reviewStatus)));
  assert.ok(added.every(q => q.options.length === 4 && new Set(q.options).size === 4 && q.answer >= 0 && q.answer < 4));
});
