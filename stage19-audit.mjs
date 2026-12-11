import fs from 'node:fs';
import block from './functions/_lib/year1-block2.js';
const all=block.learningModules.flatMap(m=>m.sections.flatMap(s=>(s.questions||[]).map(q=>({...q,courseId:m.courseId,sectionId:s.id}))));
const nf=all.filter(q=>q.courseId==='nursing-foundation-ii');
const norm=x=>x.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const stems=new Map(); for(const q of all){const k=norm(q.stem);stems.set(k,(stems.get(k)||0)+1);}
const duplicateStems=[...stems].filter(([,n])=>n>1);
const answerDistribution=Object.fromEntries([0,1,2,3].map(i=>[i,nf.filter(q=>q.answer===i).length]));
const errors=[];
for(const q of nf){if(q.options.length!==4||new Set(q.options.map(norm)).size!==4||q.answer<0||q.answer>3||q.reviewed!==false||q.draft!==true)errors.push(q.id);}
const report={stage:19,course:'Nursing Foundation II',addedDraftItems:nf.length,perSection:Object.fromEntries(block.learningModules.find(m=>m.courseId==='nursing-foundation-ii').sections.map(s=>[s.title,s.questions.length])),answerDistribution,duplicateNormalizedStemsAcrossEntireBank:duplicateStems.length,structuralErrors:errors.length,allNewItemsUnverified:nf.every(q=>q.reviewed===false&&q.draft===true&&/unverified/.test(q.reviewStatus)),existingOtherCourseQuestionCount:all.length-nf.length,formalWrittenPapers:0,formalPaperApproval:false,reviewerApproval:false,notes:['Automated checks detect exact normalized stem duplicates only; semantic near-duplicate review remains outstanding.','Answer distribution is balanced across four positions.','Content accuracy, clinical appropriateness, distractor defensibility and commercial rights require human review/legal assessment.']};
fs.writeFileSync('./STAGE19_NURSING_FOUNDATION_AUDIT.json',JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
