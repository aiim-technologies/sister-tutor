import {signToken} from '../../_lib/token.js';
const json=(v,s=200)=>new Response(JSON.stringify(v),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
const b64u=b=>{let s='';for(const x of new Uint8Array(b))s+=String.fromCharCode(x);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
function random(n=16){const b=new Uint8Array(n);crypto.getRandomValues(b);return b64u(b)}
async function sha(s){return b64u(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));}
async function derive(password,salt){const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);return b64u(await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:210000,hash:'SHA-256'},key,256));}
const cleanCode=v=>String(v||'').normalize('NFKC').replace(/[\s\u200B-\u200D\uFEFF"'`]/g,'').slice(0,256);
const dbError=(e)=>{const m=String(e&&e.message||e);if(/no such table|no column named|no such column/i.test(m))return json({error:'Reviewer licensing database is not fully migrated. Ask the administrator to apply schema-reviewer.sql and schema-reviewer-licence.sql.',code:'MIGRATION_REQUIRED'},503);return json({error:'Reviewer service error. Please try again or contact the administrator.',code:'SERVER_ERROR'},500)};
const addDays=n=>{const d=new Date();d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
async function handle({request,env}){
 if(!env.DB||typeof env.TOKEN_KEY!=='string'||env.TOKEN_KEY.length<32)return json({error:'Reviewer authentication is not configured.'},503);
 let b;try{b=await request.json()}catch{return json({error:'Invalid request.'},400)}
 if(b.action==='activate'){
  const code=cleanCode(b.inviteCode),password=String(b.password||'');if(!code)return json({error:'Paste the invitation code you were sent.',code:'INVITE_MISSING'},400);if(password.length<12||password.length>1024)return json({error:'Choose a password of at least 12 characters.',code:'PASSWORD_SHORT'},400);
  const hash=await sha(code),invite=await env.DB.prepare('select * from reviewer_invites where token_hash=?').bind(hash).first();
  if(!invite)return json({error:'That invitation code was not recognised. Copy it again exactly as shown (it is case-sensitive) or ask for a new one.',code:'INVITE_UNKNOWN'},400);
  if(invite.used_at)return json({error:'This invitation has already been used. Sign in with your email and password, or ask the administrator for a new invitation.',code:'INVITE_USED'},400);
  if(invite.expires_at<new Date().toISOString())return json({error:'This invitation expired. Ask the administrator for a new one.',code:'INVITE_EXPIRED'},400);
  const salt=random(16),pw=await derive(password,salt);
  let existing=invite.reviewer_id?{id:invite.reviewer_id}:await env.DB.prepare('select id from reviewers where email=?').bind(invite.email).first();
  const id=existing?existing.id:('rv_'+random(12));
  if(existing){
   await env.DB.prepare("update reviewers set name=?,role=?,password_salt=?,password_hash=?,status='active',failed_attempts=0,locked_until=null where id=?").bind(invite.name,invite.role,salt,pw,id).run();
  } else {
   await env.DB.prepare('insert into reviewers (id,email,name,role,password_salt,password_hash,status) values (?,?,?,?,?,?,?)').bind(id,invite.email,invite.name,invite.role,salt,pw,'active').run();
  }
  const days=Math.max(1,Math.min(365,Number(invite.licence_days)||30));
  const expires=addDays(days),licenseId='rl_'+random(12);
  await env.DB.prepare(`update reviewer_licenses set status='revoked',revoked_at=current_timestamp,revoked_by='reissued' where reviewer_id=? and status='active'`).bind(id).run();
  await env.DB.prepare('insert into reviewer_licenses (id,reviewer_id,code_hash,status,issued_at,expires_at) values (?,?,?,?,current_timestamp,?)').bind(licenseId,id,await sha('reviewer-license:'+licenseId+':'+random(24)),'active',expires).run();
  await env.DB.prepare('update reviewer_invites set used_at=current_timestamp where token_hash=?').bind(hash).run();
  return json({ok:true,message:'Reviewer account activated with a time-limited licence.',licenceExpiresAt:expires});
 }
 if(b.action==='login'){
  const email=String(b.email||'').trim().toLowerCase().slice(0,254),password=String(b.password||'');
  if(!email||!password||password.length>1024)return json({error:'Email or password was not accepted.',code:'BAD_CREDENTIALS'},401);
  const row=await env.DB.prepare(`select r.*,l.status as licence_status,l.expires_at as licence_expires_at from reviewers r left join reviewer_licenses l on l.id=(select id from reviewer_licenses where reviewer_id=r.id order by issued_at desc, rowid desc limit 1) where r.email=?`).bind(email).first();
  if(!row)return json({error:'Email or password was not accepted.',code:'BAD_CREDENTIALS'},401);
  if(row.locked_until&&row.locked_until>new Date().toISOString().replace('T',' ').slice(0,19))return json({error:'Sign-in temporarily locked after repeated failed attempts. Try again in 15 minutes.',code:'LOCKED'},429);
  const check=await derive(password,row.password_salt);
  if(check!==row.password_hash){await env.DB.prepare(`update reviewers set failed_attempts=failed_attempts+1, locked_until=case when failed_attempts+1>=5 then datetime('now','+15 minutes') else locked_until end where id=?`).bind(row.id).run();return json({error:'Email or password was not accepted.',code:'BAD_CREDENTIALS'},401);}
  // Password is correct from here, so it is safe to tell the reviewer exactly why access is refused.
  if(!row.licence_status)return json({error:'No reviewer licence has been issued for this account. Contact the administrator.',code:'NO_LICENCE'},403);
  if(row.licence_status==='revoked')return json({error:'Your reviewer licence was revoked. Contact the administrator for a new invitation.',code:'LICENCE_REVOKED'},403);
  if(row.status!=='active')return json({error:'This reviewer account is disabled. Contact the administrator.',code:'ACCOUNT_DISABLED'},403);
  const todayIso=new Date().toISOString().slice(0,10);
  if(!row.licence_expires_at||row.licence_expires_at<todayIso)return json({error:'Your reviewer licence expired on '+(row.licence_expires_at||'an earlier date')+'. Contact the administrator to renew it.',code:'LICENCE_EXPIRED'},403);
  const session=random(18),token=await signToken({code:row.id,dev:session,exp:addDays(7)},env.TOKEN_KEY);
  await env.DB.prepare('update reviewers set last_login=current_timestamp,failed_attempts=0,locked_until=null where id=?').bind(row.id).run();
  const daysLeft=Math.max(0,Math.round((Date.parse(row.licence_expires_at+'T00:00:00Z')-Date.parse(todayIso+'T00:00:00Z'))/864e5));
  return json({ok:true,token,sessionId:session,reviewer:{id:row.id,email:row.email,name:row.name,role:row.role},licence:{status:'active',expiresAt:row.licence_expires_at,daysLeft},expiresInDays:7});
 }
 return json({error:'Unknown action.'},400);
}

export async function onRequestPost(ctx) {
  try {
    return await handle(ctx);
  } catch (e) {
    console.error('[REVIEWER AUTH ERROR]', {
      message: e?.message || String(e),
      stack: e?.stack || 'No stack available'
    });

    return dbError(e);
  }
}
