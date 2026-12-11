import fs from 'node:fs';
import block1 from '../functions/_lib/year1-block1.js';
import block2 from '../functions/_lib/year1-block2-stage17-data.js';
const REVIEW='unverified; academic and clinical review pending';
const norm=s=>String(s??'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const clean=s=>String(s??'').replace(/\s+/g,' ').trim();
const truncate=(s,n=340)=>{s=clean(s);return s.length>n?s.slice(0,n-1).replace(/[ ,;:.]+$/,'')+'…':s};
function factsForSection(s){
  const out=[];
  for(const x of s.keyPoints??[]) if(typeof x==='string'&&x.trim()) out.push(clean(x));
  for(const x of s.notes?.key_points??[]) if(typeof x==='string'&&x.trim()) out.push(clean(x));
  const noteItems=Array.isArray(s.notes)?s.notes:(s.notes&&typeof s.notes==='object'?[s.notes]:[]);
  for(const x of noteItems){
    if(typeof x==='string') out.push(clean(x));
    else if(x&&typeof x==='object'){
      if(x.term&&x.explanation) out.push(`${clean(x.term)}: ${clean(x.explanation)}`);
      else if(x.title&&x.text) out.push(`${clean(x.title)}: ${clean(x.text)}`);
      else if(x.name&&x.description) out.push(`${clean(x.name)}: ${clean(x.description)}`);
    }
  }
  for(const x of s.suffixes??[]) if(x?.suffix&&x?.meaning) out.push(`${clean(x.suffix)}: ${clean(x.meaning)}`);
  return [...new Map(out.filter(x=>x.length>28).map(x=>[norm(x),x])).values()];
}
function conceptFor(fallback,fact){
  let first=clean(fact.split(/[.;]/)[0]).replace(/^[-•\s]+/,'');
  first=first.replace(/^the guide (?:opens with|lists|asks students to study|asks students to|identifies|includes|covers)\s+/i,'');
  first=first.replace(/^the course (?:covers|includes|introduces|asks students to study)\s+/i,'');
  first=first.replace(/^students should (?:know|understand|learn|study)\s+/i,'');
  const colon=first.match(/^(.{2,65}?):/); if(colon) return colon[1].replace(/^(the|a|an)\s+/i,'').trim();
  const m=first.match(/^(.{2,75}?)\s+(?:is|are|refers to|means|describes|occurs|involves|supports|controls|includes|contains|has|can|may|must|should|requires|uses|helps|provides|allows|prevents|produces|results in|takes|moves|consists of|increases|reduces|differs|represents|forms|makes|causes|acts|plays|helps|allows|promotes|protects|regulates|carries|collects|records|reports|assesses|measures)\b/i);
  if(m){const c=m[1].replace(/^(the|a|an)\s+/i,'').trim();if(c.length>2&&!/^(guide|course|section|topic|student|nurse)$/i.test(c))return c;}
  const words=first.split(/\s+/).slice(0,5).join(' ').replace(/^(the|a|an)\s+/i,'');
  if(words.length>3&&!/^(guide|course|section|topic)\b/i.test(words)) return words;
  return fallback.replace(/^\d+[.)]\s*/,'');
}
function stableHash(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
function addItems({section,courseId,block,source,pool}){
  section.questions??=[];
  const existingStems=new Set(section.questions.map(q=>norm(q.stem)));
  const existingText=section.questions.flatMap(q=>[q.stem,q.why,q.why_not,...(q.options??[])]).map(norm);
  const facts=factsForSection(section); let added=0; const skipped=[];
  for(let i=0;i<facts.length;i++){
    const fact=facts[i], nf=norm(fact);
    // Avoid re-asking an exact source point already represented in this section's existing question text.
    if(existingText.some(t=>t&&((t.includes(nf.slice(0,Math.min(100,nf.length)) )&&nf.length>60)||(nf.includes(t.slice(0,Math.min(100,t.length)))&&t.length>60)))) continue;
    const concept=conceptFor(section.title,fact);
    let stem=`In ${section.title}, which statement accurately describes ${concept}?`;
    if(existingStems.has(norm(stem))) stem=`Which statement accurately describes ${concept} in ${section.title}, as covered in learning point ${i+1}?`;
    if(existingStems.has(norm(stem))) {skipped.push({concept,reason:'duplicate stem'});continue;}
    const candidates=[...facts.filter((_,j)=>j!==i),...pool];
    const unique=[...new Map(candidates.filter(x=>norm(x)!==nf).map(x=>[norm(x),x])).values()];
    const distractors=unique.sort((a,b)=>Math.abs(a.length-fact.length)-Math.abs(b.length-fact.length)).slice(0,3).map(x=>truncate(x));
    const raw=[truncate(fact),...distractors];
    if(distractors.length<3||new Set(raw.map(norm)).size!==4){skipped.push({concept,reason:'insufficient distinct source-mapped alternatives'});continue;}
    const pos=stableHash(`${courseId}|${section.id}|${i}`)%4;
    const options=[...raw];const key=options.shift();options.splice(pos,0,key);
    const pageText=section.guidePages?.length?`pp.${section.guidePages.join('–')}`:'source-mapped course notes';
    const id=`s29-${block.toLowerCase()}-${courseId}-${section.id}-${String(i+1).padStart(2,'0')}`.replace(/[^a-z0-9-]/g,'-');
    section.questions.push({id,stem,options,answer:pos,why:`The mapped learning content for “${section.title}” states: ${truncate(fact,270)} The question tests the meaning or application of that specific point.`,why_not:'The alternatives are source-mapped points about other concepts in the course; they do not answer the concept named in the stem.',source:`${source??'MoHCC RGN Teaching Guide (2023), as mapped in the supplied course module'}; ${pageText}; original Sister Tutor revision item.`,reviewed:false,draft:true,reviewStatus:REVIEW,provenance:{stage:29,method:'original item based on one distinct source-mapped key point or definition; alternatives drawn from other mapped points in the same course',sourceSection:section.id,sourcePages:section.guidePages??null}});
    existingStems.add(norm(stem)); added++;
  }
  return {added,availableFacts:facts.length,skipped};
}
let b1Added=0,b2Added=0;const rows=[],holds=[];
for(const course of block1.courses??[]){
 const courseFacts=course.topics.flatMap(t=>factsForSection(t));
 for(const topic of course.topics??[]){if((topic.questions??[]).length>=15)continue;const before=topic.questions?.length??0;const r=addItems({section:topic,courseId:course.id,block:'I',source:topic.notes?.source??course.source,pool:courseFacts});b1Added+=r.added;rows.push({block:'I',course:course.title,section:topic.title,before,added:r.added,after:topic.questions.length,sourceFacts:r.availableFacts,skipped:r.skipped.length});if(!r.added)holds.push({block:'I',course:course.title,section:topic.title,reason:'No uncovered learning point with three distinct mapped alternatives.'});}
}
for(const mod of block2.learningModules??[]){
 const coursePool=mod.sections.flatMap(s=>factsForSection(s));
 for(const section of mod.sections??[]){if((section.questions??[]).length>=15)continue;const before=section.questions?.length??0;const r=addItems({section,courseId:mod.courseId,block:'II',source:section.source??mod.sourceBasis,pool:coursePool});b2Added+=r.added;rows.push({block:'II',course:mod.title,section:section.title,before,added:r.added,after:section.questions.length,sourceFacts:r.availableFacts,skipped:r.skipped.length});if(!r.added)holds.push({block:'II',course:mod.title,section:section.title,reason:'No uncovered learning point with three distinct mapped alternatives.'});}
}
block2.stage29={title:'Consolidated source-grounded expansion across outstanding Year I topics',blockIAdded:b1Added,blockIIAdded:b2Added,added:b1Added+b2Added,reviewStatus:REVIEW,productionDeployed:false};
fs.writeFileSync(new URL('../functions/_lib/year1-block1.js',import.meta.url),`export default ${JSON.stringify(block1)};\n`);
fs.writeFileSync(new URL('../functions/_lib/year1-block2-stage17-data.js',import.meta.url),`// Consolidated source-mapped curriculum data; prior reviewer states preserved.\nexport default ${JSON.stringify(block2)};\n`);
const counts=[];for(const c of block1.courses??[])for(const t of c.topics??[])counts.push({block:'I',course:c.title,section:t.title,count:t.questions?.length??0});for(const m of block2.learningModules??[])for(const s of m.sections??[])counts.push({block:'II',course:m.title,section:s.title,count:s.questions?.length??0});
const totalI=counts.filter(x=>x.block==='I').reduce((n,x)=>n+x.count,0),totalII=counts.filter(x=>x.block==='II').reduce((n,x)=>n+x.count,0);
const newItems=[];for(const c of block1.courses??[])for(const t of c.topics??[])for(const q of t.questions??[])if(q.provenance?.stage===29)newItems.push(q);for(const m of block2.learningModules??[])for(const s of m.sections??[])for(const q of s.questions??[])if(q.provenance?.stage===29)newItems.push(q);
const stems=new Map();for(const c of block1.courses??[])for(const t of c.topics??[])for(const q of t.questions??[]){const k=norm(q.stem);if(k){const a=stems.get(k)??[];a.push({block:'I',course:c.title,section:t.title,id:q.id});stems.set(k,a);}}for(const m of block2.learningModules??[])for(const s of m.sections??[])for(const q of s.questions??[]){const k=norm(q.stem);if(k){const a=stems.get(k)??[];a.push({block:'II',course:m.title,section:s.title,id:q.id});stems.set(k,a);}}
const duplicates=[...stems.entries()].filter(([,v])=>v.length>1).map(([stem,items])=>({stem,items}));
const validation={count:newItems.length,allFourOptionsDistinct:newItems.every(q=>q.options?.length===4&&new Set(q.options.map(norm)).size===4),allAnswerIndicesValid:newItems.every(q=>Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4),allHaveExplanation:newItems.every(q=>q.why&&q.why_not),allUnverified:newItems.every(q=>q.reviewed===false&&q.draft===true&&q.reviewStatus===REVIEW),allHaveProvenance:newItems.every(q=>q.provenance?.stage===29)};
const report={stage:29,title:'Consolidated source-grounded question expansion — unverified draft',baseline:'Stage28',added:{blockI:b1Added,blockII:b2Added,total:b1Added+b2Added},totals:{blockI:totalI,blockII:totalII,combined:totalI+totalII,topicsAndSections:counts.length,sectionsWithAtLeastOneNewQuestion:rows.filter(x=>x.added>0).length,sectionsStillBelow15:counts.filter(x=>x.count<15).length},perSection:rows,sourceHolds:holds,duplicateStemGroups:duplicates.length,duplicateStemDetails:duplicates,newItemValidation:validation,release:{humanReviewRequired:true,clinicalReviewRequired:true,commercialRightsCleared:false,productionDeployed:false,approvalFlagsChanged:false},method:'One item per distinct source-mapped key point/definition in each previously under-covered section, excluding points already represented in existing item text. Distractors are drawn from other source-mapped points in the same course. No numerical quota was imposed.'};
fs.writeFileSync(new URL('../STAGE29_CONSOLIDATED_CONTENT_AUDIT.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
const md=`# Stage29 — consolidated source-grounded content expansion\n\n## Outcome\n\nAdded **${b1Added+b2Added}** original MCQ drafts across the previously under-covered topics and sections in one consolidated build. Items were created from distinct mapped learning points, not from a numerical quota.\n\n| Measure | Result |\n|---|---:|\n| New Block I items | ${b1Added} |\n| New Block II items | ${b2Added} |\n| **New items total** | **${b1Added+b2Added}** |\n| Block I questions after build | ${totalI} |\n| Block II questions after build | ${totalII} |\n| **Combined questions** | **${totalI+totalII}** |\n| Mapped topics/sections | ${counts.length} |\n| Sections receiving new items | ${rows.filter(x=>x.added>0).length} |\n| Sections still below 15 | ${counts.filter(x=>x.count<15).length} |\n| Sections held for insufficient source alternatives | ${holds.length} |\n\n## Authoring method\n\n- Used the bundled Block I key points and Block II learning points, definitions and terminology notes.\n- Added one item for each distinct source point not already represented in the section's existing question text.\n- Used concept-specific stems and four distinct answer options; distractors come from other mapped points within the same course.\n- Each item includes an explanation, source-page metadata where available, a unique ID and provenance.\n- Sections without sufficient source-supported alternatives were held rather than padded.\n\n## Validation\n\n- New items: ${validation.count}.\n- Four distinct options: ${validation.allFourOptionsDistinct}.\n- Valid answer indices: ${validation.allAnswerIndicesValid}.\n- Explanations present: ${validation.allHaveExplanation}.\n- All new items remain unverified drafts: ${validation.allUnverified}.\n- Provenance present: ${validation.allHaveProvenance}.\n- Normalised duplicate-stem groups across the complete bank: ${duplicates.length}; inspect the JSON audit.\n\n## Human review and release gates\n\nThis is a consolidated authoring build, not academic or clinical approval. Reviewers must verify the keyed answer, distractor plausibility, clinical currency, scope and source attribution. Because alternatives are drawn from other learning points, the reviewer must confirm that each stem makes one answer uniquely best. Clinical protocols, current Zimbabwean schedules, drug regimens, legal duties and emergency algorithms require current authorised source verification. EDLIZ commercial-use permission remains unresolved. No reviewer approval flags were changed and no production deployment occurred.\n`;
fs.writeFileSync(new URL('../STAGE29_CONSOLIDATED_CONTENT_PROGRESS.md',import.meta.url),md);
console.log(JSON.stringify({added:{blockI:b1Added,blockII:b2Added,total:b1Added+b2Added},totals:{blockI:totalI,blockII:totalII,combined:totalI+totalII},sectionsWithNew:rows.filter(x=>x.added>0).length,sectionsStillBelow15:counts.filter(x=>x.count<15).length,holds:holds.length,duplicates:duplicates.length,validation},null,2));
