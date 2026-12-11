import test from 'node:test';
import assert from 'node:assert/strict';
import content from '../functions/_lib/year1-block1.js';
const topics = content.courses.flatMap(course => (course.topics || []).map(topic => ({ course, topic })));
const questions = topics.flatMap(({ course, topic }) => (topic.questions || []).map(question => ({ course, topic, question })));

test('content bundle identifies its scope and contains the expected Year I Block I structure', () => {
  assert.equal(content.block, 'Year I Block I');
  assert.equal(content.block_hours, 520);
  assert.ok(content.courses.length > 0);
  assert.ok(topics.length > 0);
});

test('all MCQs have unique IDs and complete machine-readable fields', () => {
  const ids = questions.map(x => x.question.id);
  assert.equal(new Set(ids).size, ids.length, 'question IDs must be unique');
  for (const { question: q } of questions) {
    assert.ok(q.id && q.stem && q.why && q.source, `required text missing for ${q.id || 'unknown question'}`);
    assert.ok(Array.isArray(q.options) && q.options.length >= 2, `options missing for ${q.id}`);
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `answer index invalid for ${q.id}`);
  }
});

test('written questions and exam-paper definitions are structurally usable', () => {
  assert.ok(Array.isArray(content.written));
  assert.ok(content.written.length > 0);
  for (const item of content.written) {
    assert.ok(item.id && item.prompt && Array.isArray(item.outline) && item.outline.length > 0, `written item invalid: ${item.id}`);
  }
  assert.ok(Array.isArray(content.papers) && content.papers.length > 0);
  for (const paper of content.papers) {
    assert.ok(paper.id && Number.isFinite(paper.minutes) && paper.minutes > 0);
    assert.ok(Array.isArray(paper.courses));
  }
});

import { getCurriculum, defaultCurriculumId } from '../functions/_lib/curriculum.js';

test('curriculum registry keeps Block I and student-draft Block II content available', () => {
  assert.equal(defaultCurriculumId, 'year1-block1');
  assert.equal(getCurriculum('year1-block1').status, 'available');
  const block2 = getCurriculum('year1-block2');
  assert.equal(block2.status, 'available');
  assert.equal(block2.content.block, 'Year I Block II');
  assert.equal(block2.content.courses.length, 19);
  assert.equal(block2.content.learningModules.length, 19);
  assert.equal(block2.content.learningModules.every(m => m.review.releaseApproved === false), true);
  assert.ok(block2.content.courses.every(course => course.sourcePages?.length === 2));
  assert.deepEqual(block2.content.written, []);
  assert.deepEqual(block2.content.papers, []);
  assert.equal(block2.content.coverage.sourceStatus, 'teaching-guide-mapped');
  assert.ok(block2.content.learningModules.flatMap(m => m.sections.flatMap(s => s.questions || [])).length >= 514);
});

test('unknown curriculum identifiers are not silently mapped to another block', () => {
  assert.equal(getCurriculum('year2-block1'), null);
});
