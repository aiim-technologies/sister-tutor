import test from 'node:test';
import assert from 'node:assert/strict';
import block2 from '../functions/_lib/year1-block2.js';
const ids = ['tropical-infectious-diseases', 'family-planning', 'community-health-nursing-i', 'child-health-paediatrics-i', 'sexually-transmitted-infections', 'hiv-aids', 'asrh', 'gender-based-violence', 'child-abuse', 'palliative-care'];
test('all remaining Year I Block II courses are registered exactly once', () => {
  for (const id of ids) assert.equal(block2.learningModules.filter(m => m.courseId === id).length, 1, id);
  assert.equal(block2.learningModules.length, 19);
});
test('remaining course drafts are structurally complete and remain unapproved', () => {
  for (const id of ids) {
    const m = block2.learningModules.find(x => x.courseId === id);
    assert.equal(m.status, 'student-learning-draft-unverified', id);
    assert.equal(m.review.academicReviewed, false, id);
    assert.equal(m.review.clinicalReviewed, false, id);
    assert.equal(m.review.protocolVerified, false, id);
    assert.equal(m.review.releaseApproved, false, id);
    assert.ok(m.sections.length >= 6, id);
    const course = block2.courses.find(c => c.id === id);
    assert.ok(course, id);
    assert.equal(m.teachingGuideHours.total, course.detailHours, id);
    assert.equal(m.sourceBasis[0].pages, `${course.sourcePages[0]}–${course.sourcePages[1]}`, id);
    assert.ok(m.sections.every(s => s.id && s.title && s.keyPoints.length >= 2 && s.caution), id);
    assert.deepEqual(m.written, [], id);
    assert.deepEqual(m.papers, [], id);
    assert.match(m.studentNotice, /NOT YET VERIFIED/);
  }
});
test('source-critical topic lists are represented in the relevant drafts', () => {
  const tropical = JSON.stringify(block2.learningModules.find(m => m.courseId === 'tropical-infectious-diseases'));
  for (const term of ['cholera', 'typhoid', 'amoebic dysentery', 'bacillary dysentery', 'blackwater fever', 'schistosomiasis', 'filariasis', 'brucellosis', 'trypanosomiasis', 'typhus', 'yellow fever', 'roundworm', 'tapeworm', 'hookworm', 'sandworm', 'pinworm']) assert.match(tropical, new RegExp(term, 'i'));
  const fp = JSON.stringify(block2.learningModules.find(m => m.courseId === 'family-planning'));
  assert.match(fp, /breast and pelvic examination/i);
});
test('clinical protocol-sensitive details are explicitly deferred to current approved sources', () => {
  const all = ids.map(id => block2.learningModules.find(m => m.courseId === id)).map(m => JSON.stringify(m)).join('\n');
  assert.match(all, /No .* regimen|No .* protocol|No .* algorithm|No .* schedule|No .* dose|No .* flowchart/i);
  assert.doesNotMatch(all, /\b\d+\s?mg\/kg|\b\d+\s?mg\s+(once|daily|twice)/i);
});
