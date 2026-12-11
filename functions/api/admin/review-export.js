import {allItems} from '../reviewer/content.js';
const json=(v,s=200)=>new Response(JSON.stringify(v,null,2),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff','content-disposition':'attachment; filename="sister-tutor-review-export.json"'}});
export async function onRequestGet({request,env}){
 if(!env.ADMIN_KEY)return json({error:'Admin access is not configured.'},500);
 if((request.headers.get('x-admin-key')||'')!==env.ADMIN_KEY)return json({error:'That admin key was not accepted.'},401);
 if(!env.DB)return json({error:'Database is not connected.'},503);
 const [decisions,audit]=await Promise.all([
  env.DB.prepare('select d.question_id,d.review_type,d.decision,d.comments,d.reviewer_id,r.name as reviewer_name,r.email as reviewer_email,r.role as reviewer_role,d.created_at from review_decisions d left join reviewers r on r.id=d.reviewer_id order by d.created_at asc').all(),
  env.DB.prepare('select a.question_id,a.review_type,a.decision,a.comments,a.reviewer_id,r.name as reviewer_name,r.email as reviewer_email,r.role as reviewer_role,a.created_at from review_audit a left join reviewers r on r.id=a.reviewer_id order by a.created_at asc').all()
 ]);
 const by=new Map();for(const d of decisions.results||[]){const k=d.question_id+'|'+d.review_type;const a=by.get(k)||[];a.push(d);by.set(k,a);}
 const items=allItems().map(q=>{const aa=by.get(q.id+'|academic')||[],cc=by.get(q.id+'|clinical')||[];const clinicalRequired=(q.riskFlags||[]).some(x=>/clinical|protocol|safeguard/i.test(x));const academicApproved=aa.length>0&&aa.every(x=>x.decision==='approve');const clinicalApproved=!clinicalRequired||(cc.length>0&&cc.every(x=>x.decision==='approve'));const status=a=>a.some(x=>x.decision==='reject')?'reject':a.some(x=>x.decision==='revise')?'revise':a.length&&a.every(x=>x.decision==='approve')?'approve':'pending';return {id:q.id,block:q.block,course:q.course,section:q.section,academicDecision:status(aa),clinicalRequired,clinicalDecision:clinicalRequired?status(cc):'not-required',candidateForReviewedFlag:academicApproved&&clinicalApproved,reviewedFlagChanged:false};});
 return json({generatedAt:new Date().toISOString(),policy:'This is a review manifest only. It does not modify source question flags or unlock assessments. A content maintainer must inspect evidence and explicitly apply any approved IDs after the required sign-offs.',total:items.length,academicApproved:items.filter(x=>x.academicDecision==='approve').length,clinicalRequired:items.filter(x=>x.clinicalRequired).length,candidateForReviewedFlag:items.filter(x=>x.candidateForReviewedFlag).length,items,decisions:decisions.results||[],auditHistory:audit.results||[]});
}
