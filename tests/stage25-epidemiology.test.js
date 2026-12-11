import test from 'node:test';
import assert from 'node:assert/strict';
import data from '../functions/_lib/year1-block2-stage17-data.js';
const epi=data.learningModules.find(m=>m.courseId==='epidemiology');
test('Stage 25 completes mapped Epidemiology section minimums with 45 unverified drafts',()=>{
 for(const id of ['epi-healthcare-use','epi-epidemics','epi-hiv']){
  const s=epi.sections.find(x=>x.id===id); assert.ok(s); assert.ok(s.questions.length>=15);
 }
 const added=epi.sections.flatMap(s=>s.questions).filter(q=>q.id?.endsWith('-s25'));
 assert.equal(added.length,45);
 assert.ok(added.every(q=>q.reviewed===false&&q.draft===true&&/unverified/.test(q.reviewStatus)));
 assert.ok(added.every(q=>q.options.length===4&&new Set(q.options).size===4&&q.answer>=0&&q.answer<4&&q.why&&q.why_not&&q.source));
});
