import test from 'node:test';
import assert from 'node:assert/strict';
import health from '../functions/_lib/health-assessment.js';
import block2 from '../functions/_lib/year1-block2.js';

test('Health Assessment is included as a visible but unverified Block II learning module', () => {
  assert.equal(health.courseId, 'health-assessment');
  assert.equal(health.status, 'student-learning-draft-unverified');
  assert.equal(health.review.academicReviewed, false);
  assert.equal(health.review.clinicalReviewed, false);
  assert.equal(health.review.releaseApproved, false);
  assert.equal(block2.learningModules.some(m => m.courseId === 'health-assessment'), true);
});

test('Health Assessment follows the guide topics and history list', () => {
  const history = health.sections.find(s => s.id === 'ha-history').keyPoints.join(' ').toLowerCase();
  for (const term of ['demographic data', 'chief complaint', 'history of present illness', 'past medical history', 'past surgical history', 'past obstetric history', 'allergies', '24 hours', 'genogram', 'review of systems', 'psychological history']) assert.ok(history.includes(term), term);
});

test('the distinct abdominal examination sequence is preserved exactly', () => {
  const exam = health.sections.find(s => s.id === 'ha-examination-techniques');
  assert.deepEqual(exam.sequence.otherSystems, ['Inspection', 'Palpation', 'Percussion', 'Auscultation']);
  assert.deepEqual(exam.sequence.abdomen, ['Inspection', 'Auscultation', 'Percussion', 'Palpation']);
});

test('system sequence and source-hour allocations are preserved', () => {
  const sequence = health.sections.find(s => s.id === 'ha-systematic-sequence').sequence;
  assert.equal(sequence[0].item, 'General appearance and condition of patient');
  assert.equal(sequence.at(-1).item, 'Neurologic system and mental status');
  assert.equal(sequence.at(-1).hours, 4);
  assert.equal(sequence.find(x => x.item === 'Rectum').hours, null);
});

test('Health Assessment draft contains no formal exam items and carries safety notice', () => {
  assert.deepEqual(health.itemBank.mcqs, []);
  assert.deepEqual(health.itemBank.shortNotes, []);
  assert.deepEqual(health.itemBank.essays, []);
  assert.match(health.studentNotice, /NOT YET VERIFIED/);
  assert.match(health.studentNotice, /Do not use it to guide patient care/);
});
