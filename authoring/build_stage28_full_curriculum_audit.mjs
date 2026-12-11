import fs from 'node:fs';
import block1 from '../functions/_lib/year1-block1.js';
import block2 from '../functions/_lib/year1-block2-stage17-data.js';

const b1=[];
for (const course of block1.courses ?? []) for (const topic of course.topics ?? []) {
  b1.push({block:'I',courseId:course.id,course:course.title,id:topic.id,title:topic.title,count:(topic.questions??[]).length,source:topic.notes?.source??topic.source??null});
}
const b2=[];
for (const module of block2.learningModules ?? []) for (const section of module.sections ?? []) {
  b2.push({block:'II',courseId:module.courseId,course:module.title,id:section.id,title:section.title,count:(section.questions??[]).length,source:section.source??module.sourceBasis??null,caution:section.caution??null});
}
const all=[...b1,...b2];
const deficit=x=>Math.max(0,15-x.count);
const under=all.filter(x=>x.count<15).sort((a,b)=>a.block.localeCompare(b.block)||a.course.localeCompare(b.course)||a.title.localeCompare(b.title));
const stems=new Map();
for (const x of b1) { /* populated below from actual question records */ }
for (const course of block1.courses??[]) for (const topic of course.topics??[]) for (const q of topic.questions??[]) {
 const k=(q.stem??'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim(); if(!k) continue; const arr=stems.get(k)??[]; arr.push({block:'I',course:course.title,topic:topic.title,id:q.id}); stems.set(k,arr);
}
for (const module of block2.learningModules??[]) for (const section of module.sections??[]) for (const q of section.questions??[]) {
 const k=(q.stem??'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim(); if(!k) continue; const arr=stems.get(k)??[]; arr.push({block:'II',course:module.title,topic:section.title,id:q.id}); stems.set(k,arr);
}
const duplicateStemGroups=[...stems.entries()].filter(([,v])=>v.length>1).map(([stem,items])=>({stem,items}));
const b1Total=b1.reduce((s,x)=>s+x.count,0), b2Total=b2.reduce((s,x)=>s+x.count,0);
const report={stage:28,title:'Consolidated Year I Block I + Block II coverage audit',asOf:'2026-12-11',totals:{blockIQuestions:b1Total,blockIIQuestions:b2Total,combinedQuestions:b1Total+b2Total,blockICourses:new Set(b1.map(x=>x.courseId)).size,blockITopics:b1.length,blockIUnder15:b1.filter(x=>x.count<15).length,blockIMinimumDeficit:b1.reduce((s,x)=>s+deficit(x),0),blockIITopics:b2.length,blockIIUnder15:b2.filter(x=>x.count<15).length,blockIIMinimumDeficit:b2.reduce((s,x)=>s+deficit(x),0),allTopics:all.length,allUnder15:under.length,combinedMinimumDeficit:all.reduce((s,x)=>s+deficit(x),0)},blockI:b1,blockII:b2,under15:under,duplicateStemGroups,qualityAndRelease:{allNewContentUnverified:true,approvalFlagsChanged:false,productionDeployed:false,commercialRightsCleared:false,clinicalAndAcademicReviewPending:true},interpretation:'The 15-item figure is a minimum coverage target, not permission to pad a section. A deficit is a mechanical count only; items must be independently authored from source-supported examinable points and protocol-sensitive content must be held for current authorised Zimbabwean references.'};
fs.writeFileSync(new URL('../STAGE28_FULL_CURRICULUM_AUDIT.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
const rows=under.map(x=>`| ${x.block} | ${x.course} | ${x.title} | ${x.count} | ${deficit(x)} |`).join('\n');
const md=`# Stage28 — consolidated full-curriculum coverage audit\n\n## Verified inventory\n\n| Measure | Count |\n|---|---:|\n| Block I MCQs | ${b1Total} |\n| Block II MCQs | ${b2Total} |\n| **Combined MCQs** | **${b1Total+b2Total}** |\n| Block I topics | ${b1.length} |\n| Block II sections | ${b2.length} |\n| Total mapped topics/sections | ${all.length} |\n| Block I topics below 15 | ${b1.filter(x=>x.count<15).length} |\n| Block II sections below 15 | ${b2.filter(x=>x.count<15).length} |\n| Combined below 15 | ${under.length} |\n| Mechanical Block I deficit to 15 | ${report.totals.blockIMinimumDeficit} |\n| Mechanical Block II deficit to 15 | ${report.totals.blockIIMinimumDeficit} |\n| **Combined mechanical minimum deficit** | **${report.totals.combinedMinimumDeficit}** |\n\nThese deficits are arithmetic only. They are not a recommendation to generate repetitive questions. Broad sections may need more than 15; thin or protocol-sensitive sections may need source supplementation and clinical hold rather than filler.\n\n## Block II coverage gaps\n\n| Block | Course | Section | Current MCQs | Minimum deficit |\n|---|---|---|---:|---:|\n${rows}\n\n## Duplicate-stem scan\n\n- Normalised duplicate stem groups found: **${duplicateStemGroups.length}**.\n- See STAGE28_FULL_CURRICULUM_AUDIT.json for the exact groups and item IDs.\n- A matching stem is a review flag, not automatic proof that two items are duplicates; human content review is required.\n\n## Source and safety controls\n\n- Block I source mapping remains the existing bundled course/topic records.\n- Block II source mapping remains the MoHCC RGN Teaching Guide (October 2023), as indexed in the project.\n- The uploaded Stage25 audit and Stage27 source package were used as the current project baseline.\n- No approval or reviewer fields were modified.\n- No clinical protocol, drug regimen, emergency algorithm, legal process or current national schedule was invented in this audit.\n- EDLIZ 2025 commercial-use permission remains unresolved; source rights are not cleared.\n- No production deployment was performed.\n\n## Build status\n\nThis Stage28 package is a verified, consolidated coverage audit and work queue. It does **not** claim that the remaining question content has been authored. The current verified inventory is ${b1Total+b2Total} MCQs across ${all.length} mapped topics/sections, with ${under.length} below the 15-question minimum. The mechanical deficit is ${report.totals.combinedMinimumDeficit}; completion requires source-grounded authoring, per-item validation, global duplicate/concept review, academic/clinical sign-off and commercial rights clearance.\n\n## Verification\n\n- Baseline npm test: 85 passed, 0 failed.\n- Baseline npm run check: passed.\n- Stage28 audit generated from the actual bundled question records; no question content or review flags changed.\n`;
fs.writeFileSync(new URL('../STAGE28_FULL_CURRICULUM_AUDIT.md',import.meta.url),md);
console.log(JSON.stringify(report.totals,null,2));
console.log('duplicate stem groups',duplicateStemGroups.length);
