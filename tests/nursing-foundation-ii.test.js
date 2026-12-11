import test from 'node:test';
import assert from 'node:assert/strict';
import block2 from '../functions/_lib/year1-block2.js';
import nursing from '../functions/_lib/nursing-foundation-ii.js';
import { getCurriculum } from '../functions/_lib/curriculum.js';

test('Nursing Foundation II is available as an unverified student learning draft', () => {
  assert.equal(nursing.courseId, 'nursing-foundation-ii');
  assert.equal(nursing.status, 'student-learning-draft-unverified');
  assert.equal(nursing.review.releaseApproved, false);
  assert.match(nursing.review.studentFeedbackMode, /tutor-mediated/);
  assert.equal(nursing.sections.length, 4);
  assert.equal(block2.learningModules.some(m => m.courseId === nursing.courseId), true);
  assert.equal(getCurriculum('year1-block2').status, 'available');
});

test('Nursing Foundation II preserves the guide topics and five nursing-process steps', () => {
  const process = nursing.sections.find(s => s.id === 'nf2-nursing-process');
  const joined = process.keyPoints.join(' ').toLowerCase();
  for (const word of ['assessment', 'nursing diagnosis', 'planning', 'implementation', 'evaluation']) assert.ok(joined.includes(word));
  const theories = nursing.sections.find(s => s.id === 'nf2-nursing-theories').keyPoints.join(' ');
  for (const name of ['Florence Nightingale', 'Dorothea Orem', 'Betty Neuman', 'Virginia Henderson', 'Sister Callista Roy', 'Nancy Roper', 'Imogene King']) assert.ok(theories.includes(name));
});

test('student draft contains no formal assessment questions and remains visibly unverified', () => {
  assert.deepEqual(nursing.itemBank.mcqs, []);
  assert.deepEqual(nursing.itemBank.shortNotes, []);
  assert.deepEqual(nursing.itemBank.essays, []);
  assert.match(nursing.studentNotice, /NOT YET VERIFIED/);
  assert.equal(nursing.releaseGate.formalAssessmentApproved, false);
});
