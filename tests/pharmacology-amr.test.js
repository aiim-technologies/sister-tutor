import test from 'node:test';
import assert from 'node:assert/strict';
import pharmacology from '../functions/_lib/pharmacology-amr.js';
import block2 from '../functions/_lib/year1-block2.js';

test('Pharmacology and AMR is registered as a visible unverified Block II module', () => {
  assert.equal(pharmacology.courseId, 'pharmacology-amr');
  assert.equal(pharmacology.status, 'student-learning-draft-unverified');
  assert.equal(pharmacology.review.academicReviewed, false);
  assert.equal(pharmacology.review.clinicalReviewed, false);
  assert.equal(pharmacology.review.protocolVerified, false);
  assert.equal(pharmacology.review.releaseApproved, false);
  assert.ok(block2.learningModules.some(m => m.courseId === 'pharmacology-amr'));
});

test('Pharmacology module covers the teaching guide scope and exact class lists', () => {
  const all = pharmacology.sections.map(s => `${s.title} ${s.summary} ${(s.keyPoints ?? []).join(' ')}`).join(' ').toLowerCase();
  for (const term of ['pharmacokinetics','pharmacodynamics','generic','trade','intrathecal','weight','drug interactions','antimicrobial resistance','penicillins','antiretroviral','cardiovascular','cytotoxic']) assert.ok(all.includes(term), term);
  assert.deepEqual(pharmacology.sourceBasis[0].pages, '126–134');
});

test('no unverified medication regimens or formal assessment items are included', () => {
  assert.deepEqual(pharmacology.itemBank.mcqs, []);
  assert.deepEqual(pharmacology.itemBank.shortNotes, []);
  assert.deepEqual(pharmacology.itemBank.essays, []);
  assert.equal(pharmacology.releaseGate.protocolVerified, false);
  assert.equal(pharmacology.releaseGate.formalAssessmentApproved, false);
  assert.match(pharmacology.studentNotice, /NOT YET VERIFIED/);
  assert.match(pharmacology.studentNotice, /Do not use it to guide patient care/);
  const text = JSON.stringify(pharmacology.sections);
  assert.doesNotMatch(text, /\b\d+\s?(mg|mcg|g)\b/i);
  assert.match(text, /does not provide.*dose/i);
});
