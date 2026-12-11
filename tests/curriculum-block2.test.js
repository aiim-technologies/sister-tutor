import test from 'node:test';
import assert from 'node:assert/strict';
import block2 from '../functions/_lib/year1-block2.js';
import { getCurriculum } from '../functions/_lib/curriculum.js';

test('Block II syllabus map preserves official scope and remains unreleased', () => {
  assert.equal(block2.block, 'Year I Block II');
  assert.equal(block2.status, 'student-draft-available; formal-assessment-locked');
  assert.equal(block2.block_hours, 463);
  assert.equal(block2.duration_weeks, 12);
  assert.equal(block2.courses.length, 19);
  assert.equal(block2.coverage.sourceStatus, 'teaching-guide-mapped');
  assert.equal(block2.coverage.contentStatus, 'student-learning-drafts-available-pending-human-review');
  assert.equal(getCurriculum('year1-block2').status, 'available');
});

test('Block II course IDs are unique and each course has source traceability', () => {
  const ids = block2.courses.map(c => c.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const c of block2.courses) {
    assert.ok(c.title && c.id);
    assert.ok(Array.isArray(c.sourcePages) && c.sourcePages.length === 2);
    assert.ok(Array.isArray(c.topics) && c.topics.length > 0);
    assert.equal(c.reviewStatus, 'source-mapped; academic review pending');
  }
});

test('Block II draft MCQs are available but written papers and approval remain locked', () => {
  assert.deepEqual(block2.written, []);
  assert.deepEqual(block2.papers, []);
  const items = block2.learningModules.flatMap(m => m.sections.flatMap(s => s.questions || []));
  assert.ok(items.length >= 514);
  assert.ok(items.every(q => q.reviewed === false && q.draft === true));
  assert.ok(block2.learningModules.every(m => m.review.assessmentReviewed === false && m.review.releaseApproved === false));
});

test('source discrepancies are explicit rather than silently reconciled', () => {
  assert.ok(block2.sourceNotes.some(x => x.includes('463 total hours')));
  assert.ok(block2.sourceNotes.some(x => x.includes('STIs as 19 hours')));
  assert.ok(block2.sourceNotes.some(x => x.includes('ASRH as 14 hours')));
  assert.ok(block2.sourceNotes.some(x => x.includes('Obstetrics')));
  assert.ok(block2.assessmentBlueprint.note.includes('do not arithmetically total seven'));
  assert.equal(block2.relocatedItems[0].title, 'Obstetrics');
});

test('Block II exam blueprint and clinical placements preserve the guide structure', () => {
  assert.equal(block2.assessmentBlueprint.durationMinutesPerPaper, 180);
  assert.equal(block2.assessmentBlueprint.questionsPerPaper, 7);
  assert.equal(block2.assessmentBlueprint.passMarkPercent, 50);
  assert.equal(block2.assessmentBlueprint.papers.length, 3);
  assert.deepEqual(block2.clinicalPlacement.map(x => x.durationWeeks), [4, 6, 2]);
});
