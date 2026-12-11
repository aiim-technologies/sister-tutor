import test from 'node:test';
import assert from 'node:assert/strict';
import ipc from '../functions/_lib/infection-prevention-control.js';
import block2 from '../functions/_lib/year1-block2.js';

test('IPC is registered as a student-visible unverified Block II learning draft', () => {
  assert.equal(ipc.courseId, 'infection-prevention-control');
  assert.equal(ipc.status, 'student-learning-draft-unverified');
  assert.equal(ipc.review.academicReviewed, false);
  assert.equal(ipc.review.clinicalReviewed, false);
  assert.equal(ipc.review.protocolVerified, false);
  assert.equal(ipc.review.releaseApproved, false);
  assert.ok(block2.learningModules.some(m => m.courseId === ipc.courseId));
});

test('IPC module follows the guide topics, order, source pages and 14-hour allocation', () => {
  assert.equal(ipc.sourceBasis[0].pages, '135–138');
  assert.equal(ipc.teachingGuideHours.total, 14);
  assert.equal(ipc.teachingGuideHours.topics.reduce((n, x) => n + x.hours, 0), 14);
  const text = JSON.stringify(ipc.sections).toLowerCase();
  for (const term of ['healthcare-associated infection', 'ipc focal person', 'ipc quality cycle', 'standard precautions', 'personal protective equipment', 'hand hygiene', 'linen management', 'healthcare waste', 'sputum specimen', 'isolation', 'risk assessment', 'surveillance', 'outbreaks']) assert.ok(text.includes(term), term);
  assert.match(ipc.sections[3].summary, /chain of infection/i);
});

test('IPC draft contains no formal assessment items or unsupported operational protocols', () => {
  assert.deepEqual(ipc.written, []);
  assert.deepEqual(ipc.papers, []);
  assert.match(ipc.studentNotice, /NOT YET VERIFIED/);
  assert.match(ipc.studentNotice, /Do not use it to direct patient care/);
  const text = JSON.stringify(ipc.sections);
  assert.match(text, /does not provide/i);
  assert.match(text, /current.*guidance|current.*policy/i);
  assert.doesNotMatch(text, /\b\d+\s?(ml\/l|ppm|minutes? contact time)\b/i);
});
