import test from 'node:test';
import assert from 'node:assert/strict';
import nursingScienceArtII from '../functions/_lib/nursing-science-art-ii.js';
import block2 from '../functions/_lib/year1-block2.js';

test('Nursing Sciences and Art is registered as a visible unverified Block II learning module', () => {
  assert.equal(nursingScienceArtII.courseId, 'nursing-science-art-ii');
  assert.equal(nursingScienceArtII.status, 'student-learning-draft-unverified');
  assert.equal(nursingScienceArtII.review.academicReviewed, false);
  assert.equal(nursingScienceArtII.review.clinicalReviewed, false);
  assert.equal(nursingScienceArtII.review.protocolVerified, false);
  assert.equal(nursingScienceArtII.review.releaseApproved, false);
  assert.ok(block2.learningModules.some(m => m.courseId === nursingScienceArtII.courseId));
});

test('Module follows Year I Block II course scope and prescribed reference list', () => {
  assert.equal(nursingScienceArtII.sourceBasis[0].pages, '142–148');
  assert.equal(nursingScienceArtII.teachingGuideHours.total, 70);
  assert.match(JSON.stringify(nursingScienceArtII.sourceBasis), /Potter and Perry/);
  assert.match(JSON.stringify(nursingScienceArtII.sourceBasis), /Vlok/);
  const all = JSON.stringify(nursingScienceArtII.sections).toLowerCase();
  for (const term of [
    'asepsis', 'sterility', 'contamination', 'lotions', 'dressings', 'bandaging',
    'suturing', 'suture removal', 'clip removal', 'drains', 'sinus irrigation',
    'drug administration', 'intravenous fluids', 'fluid balance', 'blood transfusion',
    'catheterisation', 'operating theatre', 'family planning', 'jadelle', 'iucd',
    'vmmc', 'logbook'
  ]) assert.ok(all.includes(term), term);
});

test('EDLIZ principles are attributed and unsupported bedside procedures are not invented', () => {
  const edliz = nursingScienceArtII.sourceBasis.find(s => s.title.startsWith('EDLIZ'));
  assert.ok(edliz);
  assert.equal(edliz.pages, '531–537');
  const all = JSON.stringify(nursingScienceArtII.sections);
  assert.match(all, /repeated clinical evaluation/);
  assert.match(all, /avoiding transfusions wherever possible/);
  assert.match(all, /compatibility checks/);
  assert.match(all, /No cannulation steps/);
  assert.match(all, /No implant or IUCD insertion\/removal steps/);
  assert.match(nursingScienceArtII.studentNotice, /Do not use it to guide patient care/);
});

test('No examination items or clinical competency claims are added', () => {
  assert.deepEqual(nursingScienceArtII.written, []);
  assert.deepEqual(nursingScienceArtII.papers, []);
  assert.match(nursingScienceArtII.studentNotice, /NOT YET VERIFIED/);
  const logbook = nursingScienceArtII.sections.find(s => s.id === 'nsa-attachment-logbook');
  assert.match(JSON.stringify(logbook), /five Jadelle insertions/);
  assert.match(JSON.stringify(logbook), /eleven IUCD insertions/);
  assert.match(JSON.stringify(logbook), /ten VMMC procedures/);
});
