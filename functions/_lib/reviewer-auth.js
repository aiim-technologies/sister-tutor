import { verifyToken } from './token.js';
const json = (value, status=200) => new Response(JSON.stringify(value), {status, headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
export async function authenticateReviewer(request, env) {
  if (!env.DB || typeof env.TOKEN_KEY !== 'string' || env.TOKEN_KEY.length < 32) return {response:json({error:'Reviewer service is not configured.'},503)};
  const match=(request.headers.get('authorization')||'').match(/^Bearer\s+(.+)$/i);
  const sessionId=(request.headers.get('x-reviewer-session')||'').trim();
  if(!match||!sessionId||sessionId.length>128) return {response:json({error:'Please sign in as a reviewer.'},401)};
  let payload; try { const raw=match[1].split('.')[0].replace(/-/g,'+').replace(/_/g,'/'); payload=JSON.parse(atob(raw+'='.repeat((4-raw.length%4)%4))); } catch { return {response:json({error:'Invalid reviewer session.'},401)}; }
  const reviewerId=payload?.code;
  if(typeof reviewerId!=='string'||!await verifyToken(match[1],env.TOKEN_KEY,{code:reviewerId,deviceId:sessionId})) return {response:json({error:'Reviewer session expired. Sign in again.'},401)};
  let reviewer;try{reviewer=await env.DB.prepare(`select r.id,r.email,r.name,r.role,r.status, l.status as licence_status,l.expires_at as licence_expires_at from reviewers r left join reviewer_licenses l on l.id=(select id from reviewer_licenses where reviewer_id=r.id order by issued_at desc, rowid desc limit 1) where r.id=?`).bind(reviewerId).first();}catch(e){return {response:json({error:'Reviewer licensing database is not fully migrated. Apply schema-reviewer.sql and schema-reviewer-licence.sql.',code:'MIGRATION_REQUIRED'},503)}}
  if(!reviewer) return {response:json({error:'Reviewer account not found. Sign in again.'},401)};
  
  const today=new Date().toISOString().slice(0,10);
  if(reviewer.licence_status==='revoked') return {response:json({error:'Your reviewer licence was revoked. Contact the Sister Tutor administrator.',code:'LICENCE_REVOKED'},403)};
  if(reviewer.status!=='active') return {response:json({error:'This reviewer account is disabled. Contact the administrator.',code:'ACCOUNT_DISABLED'},403)};
  if(reviewer.licence_status!=='active'||!reviewer.licence_expires_at||reviewer.licence_expires_at<today) return {response:json({error:'Your reviewer licence has expired. Contact the Sister Tutor administrator to renew it.',code:'LICENCE_EXPIRED'},403)};
  return {reviewer,sessionId};
}
export { json as reviewerJson };
