import test from 'node:test';
import assert from 'node:assert/strict';
import block from '../functions/_lib/year1-block2.js';
const m=block.learningModules.find(x=>x.courseId==='health-assessment');
test('Stage 20 adds 15 original MCQ drafts to each of the first three Health Assessment sections',()=>{
  for(const id of ['ha-purpose','ha-ethics','ha-principles-interview']){
    const s=m.sections.find(x=>x.id===id); assert.equal(s.questions.length,15,id);
  }
});
test('Stage 20 items have complete fields, distinct stems and remain unverified',()=>{
  const qs=m.sections.filter(s=>['ha-purpose','ha-ethics','ha-principles-interview'].includes(s.id)).flatMap(s=>s.questions);
  assert.equal(qs.length,45); assert.equal(new Set(qs.map(q=>q.id)).size,45);
  assert.equal(new Set(qs.map(q=>q.stem.trim().toLowerCase())).size,45);
  for(const q of qs){
    assert.equal(q.reviewed,false); assert.equal(q.draft,true); assert.match(q.reviewStatus,/unverified/);
    assert.equal(q.options.length,4); assert.equal(new Set(q.options).size,4);
    assert.ok(q.answer>=0 && q.answer<4); assert.ok(q.why.length>30 && q.why_not.length>30 && q.source);
  }
  assert.equal(m.review.academicReviewed,false); assert.equal(m.review.clinicalReviewed,false);
  assert.equal(m.review.assessmentReviewed,false); assert.equal(m.review.releaseApproved,false);
});
test('Stage 21 completes all nine Health Assessment sections at 15 draft MCQs each',()=>{
  assert.equal(m.sections.length,9);
  for(const s of m.sections){ assert.equal(s.questions.length,15,s.id); }
  const all=m.sections.flatMap(s=>s.questions);
  assert.equal(all.length,135); assert.equal(new Set(all.map(q=>q.id)).size,135);
  assert.equal(new Set(all.map(q=>q.stem.trim().toLowerCase())).size,135);
  assert.ok(all.every(q=>q.reviewed===false && q.draft===true && /unverified/.test(q.reviewStatus)));
  assert.deepEqual(block.written,[]); assert.deepEqual(block.papers,[]);
});
