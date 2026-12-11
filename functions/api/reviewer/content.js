import block1 from '../../_lib/year1-block1.js';
import block2 from '../../_lib/year1-block2.js';
import {authenticateReviewer,reviewerJson} from '../../_lib/reviewer-auth.js';
export function allItems(){
 const out=[];
 for(const course of block1.courses||[])for(const section of course.topics||[])for(const q of section.questions||[])out.push({id:q.id,kind:'mcq',block:'I',courseId:course.id,course:course.title,sectionId:section.id,section:section.title,stem:q.stem,options:q.options,answer:q.answer,why:q.why||'',whyNot:q.why_not||'',source:q.source||'',reviewed:q.reviewed===true,riskFlags:q.provenance?.riskFlags||[]});
 for(const course of block2.learningModules||[])for(const section of course.sections||[])for(const q of section.questions||[])out.push({id:q.id,kind:'mcq',block:'II',courseId:course.courseId,course:course.title,sectionId:section.id,section:section.title,stem:q.stem,options:q.options,answer:q.answer,why:q.why||'',whyNot:q.why_not||'',source:q.source||'',reviewed:q.reviewed===true,riskFlags:q.provenance?.riskFlags||['clinical-review-required']});
 const writtenGroups=new Map();for(const w of block1.written||[]){const section=w.topic||'Uncategorised written questions';const sectionId='written-'+section.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');writtenGroups.set(section,(writtenGroups.get(section)||0)+1);out.push({id:w.id,kind:'written',block:'I',courseId:'block1-written',course:'Written questions',sectionId,section,stem:w.prompt,options:[],answer:null,why:(w.outline||[]).join('\n'),whyNot:'',source:w.source||'',reviewed:w.reviewed===true,riskFlags:['clinical-review-required'],writtenType:w.type,marks:w.marks,minutes:w.minutes});}
 return out;
}
export async function onRequestGet({request,env}){
 const auth=await authenticateReviewer(request,env);if(auth.response)return auth.response;
 const url=new URL(request.url),block=url.searchParams.get('block')||'',course=url.searchParams.get('course')||'',section=url.searchParams.get('section')||'',q=(url.searchParams.get('q')||'').trim().toLowerCase();
 const offset=Math.max(0,Math.min(100000,Number(url.searchParams.get('offset'))||0)),limit=Math.max(1,Math.min(50,Number(url.searchParams.get('limit'))||30));
 let items=allItems();if(block)items=items.filter(x=>x.block===block);if(course)items=items.filter(x=>x.courseId===course);if(section)items=items.filter(x=>x.sectionId===section);if(q)items=items.filter(x=>(x.stem+' '+x.course+' '+x.section+' '+x.id).toLowerCase().includes(q));
 const decisions=await env.DB.prepare('select question_id,review_type,decision,comments,reviewer_id,created_at from review_decisions order by created_at asc').all();
 const by=new Map();for(const d of decisions.results||[]){const k=d.question_id+'|'+d.review_type;const a=by.get(k)||[];a.push(d);by.set(k,a)}
 const status=(list)=>{if(!list.length)return null;const latest=list[list.length-1];const decision=list.some(d=>d.decision==='reject')?'reject':list.some(d=>d.decision==='revise')?'revise':list.every(d=>d.decision==='approve')?'approve':latest.decision;return {decision,comments:latest.comments,reviewerId:latest.reviewer_id,at:latest.created_at,votes:list.length};};
 const rows=items.map(x=>({...x,academicReview:status(by.get(x.id+'|academic')||[]),clinicalReview:status(by.get(x.id+'|clinical')||[])}));
 return reviewerJson({ok:true,total:rows.length,offset,limit,items:rows.slice(offset,offset+limit),role:auth.reviewer.role});
}
