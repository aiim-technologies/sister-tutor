import test from 'node:test';
import assert from 'node:assert/strict';
import operatingTheatreTechnique from '../functions/_lib/operating-theatre-technique.js';
import block2 from '../functions/_lib/year1-block2.js';

test('Operating Theatre Technique is registered as an unverified student learning draft', () => {
  assert.equal(operatingTheatreTechnique.courseId, 'operating-theatre-technique');
  assert.equal(operatingTheatreTechnique.status, 'student-learning-draft-unverified');
  assert.ok(block2.learningModules.some(m => m.courseId === operatingTheatreTechnique.courseId));
  assert.equal(operatingTheatreTechnique.review.academicReviewed, false);
  assert.equal(operatingTheatreTechnique.review.clinicalReviewed, false);
  assert.equal(operatingTheatreTechnique.review.protocolVerified, false);
  assert.equal(operatingTheatreTechnique.review.releaseApproved, false);
});

test('Module preserves the teaching guide source scope and seven-hour allocation', () => {
  assert.equal(operatingTheatreTechnique.sourceBasis[0].pages, '149–150');
  assert.equal(operatingTheatreTechnique.teachingGuideHours.total, 7);
  assert.equal(operatingTheatreTechnique.teachingGuideHours.topics.length, 8);
  assert.match(JSON.stringify(operatingTheatreTechnique.sourceBasis), /Beery & Kohn/);
  const all = JSON.stringify(operatingTheatreTechnique.sections).toLowerCase();
  for (const term of [
    'perioperative', 'asepsis', 'disinfection', 'sterilization', 'theatre design',
    'runner', 'scrub nurse', 'anaesthetist assistant', 'infection control',
    'specimens', 'instruments', 'sutures', 'medico-legal', 'recovery room'
  ]) assert.ok(all.includes(term), term);
});

test('EDLIZ peri-operative principles are attributed without inventing clinical algorithms', () => {
  const edliz = operatingTheatreTechnique.sourceBasis.find(s => s.title.startsWith('EDLIZ'));
  assert.ok(edliz);
  assert.equal(edliz.pages, '569');
  const all = JSON.stringify(operatingTheatreTechnique.sections);
  assert.match(all, /patient identity and the planned procedure/);
  assert.match(all, /continuous individual observation/);
  assert.match(all, /responsibility of the anaesthetist/);
  assert.match(all, /No vital-sign thresholds/);
  assert.match(all, /No labelling sequence/);
  assert.match(all, /No hand-scrub sequence/);
});

test('No exam items or competency claims are added and draft notice remains explicit', () => {
  assert.deepEqual(operatingTheatreTechnique.written, []);
  assert.deepEqual(operatingTheatreTechnique.papers, []);
  assert.match(operatingTheatreTechnique.studentNotice, /NOT YET VERIFIED/);
  assert.match(operatingTheatreTechnique.studentNotice, /Do not use it to guide patient care/);
});
