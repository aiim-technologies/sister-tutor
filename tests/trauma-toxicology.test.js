import test from 'node:test';
import assert from 'node:assert/strict';
import trauma from '../functions/_lib/trauma-toxicology.js';
import block2 from '../functions/_lib/year1-block2.js';

test('Trauma and Emergency Care and Toxicology is registered in Year I Block II', () => {
  assert.ok(block2.learningModules.some(module => module.courseId === 'trauma-toxicology'));
  assert.ok(block2.courses.some(course => course.id === 'trauma-toxicology' && course.sourcePages[0] === 151 && course.sourcePages[1] === 156));
});

test('module preserves Teaching Guide scope, allocations and suggested skills caveat', () => {
  assert.equal(trauma.title, 'Trauma and Emergency Care and Toxicology');
  assert.equal(trauma.teachingGuideHours.total, 20);
  assert.equal(trauma.teachingGuideHours.topics.length, 19);
  assert.deepEqual(trauma.sourceBasis[0].pages, '151–156');
  assert.ok(trauma.recommendedSkills.guidePages.includes(155));
  assert.match(trauma.recommendedSkills.note, /non-exhaustive list/i);
  assert.ok(trauma.sections.some(section => section.id === 'trauma-toxicology'));
  assert.ok(trauma.sections.some(section => section.id === 'trauma-ethics'));
});

test('all clinical, legal and release gates remain closed and student notice is explicit', () => {
  assert.deepEqual(trauma.review, {
    academicReviewed: false,
    clinicalReviewed: false,
    protocolVerified: false,
    releaseApproved: false,
    studentFeedbackMode: 'tutor-mediated; in-app submission not yet implemented'
  });
  assert.match(trauma.studentNotice, /NOT YET VERIFIED/);
  assert.match(trauma.studentNotice, /not emergency medical direction/);
  assert.match(trauma.studentNotice, /supervision/);
});

test('no exam questions, formal papers, dosing tables or invented emergency algorithms are added', () => {
  assert.deepEqual(trauma.written, []);
  assert.deepEqual(trauma.papers, []);
  const content = JSON.stringify(trauma);
  assert.doesNotMatch(content, /mg\/kg|ml\/kg|repeat every|infuse at|dose:/i);
  assert.match(content, /No resuscitation sequence/);
  assert.match(content, /No METTEG or SALT colour\/category criteria/);
  assert.match(content, /No antidote selection, dose/);
});
