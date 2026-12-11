import {allItems} from './content.js';
import {authenticateReviewer,reviewerJson} from '../../_lib/reviewer-auth.js';
export async function onRequest({request,env}){
 const auth=await authenticateReviewer(request,env);if(auth.response)return auth.response;
 if(request.method==='GET'){
  const rows=await env.DB.prepare('select question_id,review_type,decision,comments,reviewer_id,created_at from review_decisions order by created_at desc').all();
  const summary=await env.DB.prepare(`select question_id, review_type, decision, count(*) as votes from review_decisions group by question_id,review_type,decision`).all();
  return reviewerJson({ok:true,decisions:rows.results||[],summary:summary.results||[]});
 }
 if(request.method!=='POST')return reviewerJson({error:'Method not allowed.'},405);
 let b;try{b=await request.json()}catch{return reviewerJson({error:'Invalid request.'},400)}
 const id=String(b.questionId||''),type=String(b.reviewType||''),decision=String(b.decision||''),comments=String(b.comments||'').trim().slice(0,4000);
 if(!/^[A-Za-z0-9_-]{2,120}$/.test(id)||!['academic','clinical'].includes(type)||!['approve','revise','reject'].includes(decision))return reviewerJson({error:'Choose a valid question, review type and decision.'},400);
 if(!allItems().some(q=>q.id===id))return reviewerJson({error:'Question ID was not found in the current curriculum.'},404);
 if(auth.reviewer.role==='academic'&&type!=='academic')return reviewerJson({error:'Your reviewer role can submit academic reviews only.'},403);
 if(auth.reviewer.role==='clinical'&&type!=='clinical')return reviewerJson({error:'Your reviewer role can submit clinical reviews only.'},403);
 await env.DB.prepare(`insert into review_decisions (question_id,review_type,decision,comments,reviewer_id) values (?,?,?,?,?) on conflict(question_id,review_type,reviewer_id) do update set decision=excluded.decision,comments=excluded.comments,created_at=current_timestamp`).bind(id,type,decision,comments,auth.reviewer.id).run();
 await env.DB.prepare('insert into review_audit (question_id,review_type,decision,comments,reviewer_id) values (?,?,?,?,?)').bind(id,type,decision,comments,auth.reviewer.id).run();
 return reviewerJson({ok:true,questionId:id,reviewType:type,decision,saved:true});
}
