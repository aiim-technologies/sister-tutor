const json=(v,s=200)=>new Response(JSON.stringify(v),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
const b64u=b=>{let s='';for(const x of new Uint8Array(b))s+=String.fromCharCode(x);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
async function digest(s){return b64u(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));}
function random(n=24){const b=new Uint8Array(n);crypto.getRandomValues(b);return b64u(b)}
async function handle({request,env}){
 if(!env.ADMIN_KEY)return json({error:'Admin access is not configured.'},500);
 if((request.headers.get('x-admin-key')||'')!==env.ADMIN_KEY)return json({error:'That admin key was not accepted.'},401);
 if(!env.DB)return json({error:'The database is not connected.'},503);
 if(request.method==='GET'){const r=await env.DB.prepare(`select r.id,r.email,r.name,r.role,r.status,r.created_at,r.last_login,case when l.status='active' and l.expires_at<date('now') then 'expired' else l.status end as licence_status,l.expires_at as licence_expires_at,l.revoked_at from reviewers r left join reviewer_licenses l on l.id=(select id from reviewer_licenses where reviewer_id=r.id order by issued_at desc, rowid desc limit 1) order by r.created_at desc`).all();return json({ok:true,reviewers:r.results||[]});}
 if(request.method!=='POST')return json({error:'Method not allowed.'},405);
 let b;try{b=await request.json()}catch{return json({error:'Invalid request.'},400)}
 if(b.action==='invite'){
  const email=String(b.email||'').trim().toLowerCase(),name=String(b.name||'').trim().slice(0,100),role=String(b.role||'academic');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!name||!['academic','clinical','lead'].includes(role))return json({error:'Enter a valid email, reviewer name and permitted role.'},400);
  const days=Math.max(1,Math.min(365,Number(b.licenceDays)||30));
  const existing=await env.DB.prepare('select id from reviewers where email=?').bind(email).first();
  const code=random(24),hash=await digest(code),expires=new Date(Date.now()+7*86400000).toISOString();
  if(existing){
   await env.DB.prepare('insert into reviewer_invites (token_hash,email,name,role,expires_at,reviewer_id,licence_days) values (?,?,?,?,?,?,?)').bind(hash,email,name,role,expires,existing.id,days).run();
  } else {
   await env.DB.prepare('insert into reviewer_invites (token_hash,email,name,role,expires_at,reviewer_id,licence_days) values (?,?,?,?,?,?,?)').bind(hash,email,name,role,expires,null,days).run();
  }
  return json({ok:true,inviteCode:code,email,name,role,expiresAt:expires,licenceDays:days,relicensing:!!existing});
 }
 if(b.action==='disable'||b.action==='enable'){
  const id=String(b.id||'');if(!id)return json({error:'Reviewer ID required.'},400);
  await env.DB.prepare('update reviewers set status=? where id=?').bind(b.action==='disable'?'disabled':'active',id).run();
  let note='';
  if(b.action==='enable'){const l=await env.DB.prepare(`select status,expires_at from reviewer_licenses where reviewer_id=? order by issued_at desc, rowid desc limit 1`).bind(id).first();
   if(!l||l.status!=='active'||l.expires_at<new Date().toISOString().slice(0,10))note='Account enabled, but there is no valid reviewer licence. Send a new invitation to restore access.';}
  return json({ok:true,id,status:b.action==='disable'?'disabled':'active',note});
 }
 if(b.action==='revoke-licence'){
  const id=String(b.id||'');if(!id)return json({error:'Reviewer ID required.'},400);
  const lic=await env.DB.prepare(`select id from reviewer_licenses where reviewer_id=? and status='active' order by issued_at desc, rowid desc limit 1`).bind(id).first();
  if(!lic)return json({error:'No active reviewer licence was found.'},404);
  await env.DB.prepare(`update reviewer_licenses set status='revoked',revoked_at=current_timestamp,revoked_by='administrator' where id=?`).bind(lic.id).run();
  // Disable the account and rotate the password hash so old credentials cannot be reused.
  const salt=random(16),dummy=await digest(random(32));
  await env.DB.prepare(`update reviewers set status='disabled',password_salt=?,password_hash=?,failed_attempts=0,locked_until=null where id=?`).bind(salt,dummy,id).run();
  return json({ok:true,id,licenceStatus:'revoked',accountStatus:'disabled',sessionsInvalidated:true});
 }
 return json({error:'Unknown action.'},400);
}
export async function onRequest(ctx){try{return await handle(ctx)}catch(e){const m=String(e&&e.message||e);if(/no such table|no column named|no such column/i.test(m))return json({error:'Reviewer database is not fully migrated. Apply schema-reviewer.sql then schema-reviewer-licence.sql in the D1 console.',code:'MIGRATION_REQUIRED'},503);return json({error:'Reviewer administration error.',code:'SERVER_ERROR'},500)}}
