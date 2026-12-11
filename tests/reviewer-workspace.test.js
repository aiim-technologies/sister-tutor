import test from 'node:test';
import assert from 'node:assert/strict';
import block1 from '../functions/_lib/year1-block1.js';
import block2 from '../functions/_lib/year1-block2.js';
import {allItems} from '../functions/api/reviewer/content.js';
import {onRequestGet as reviewerContent} from '../functions/api/reviewer/content.js';
import {onRequest as reviewerReviews} from '../functions/api/reviewer/reviews.js';
import {onRequest as adminReviewers} from '../functions/api/admin/reviewers.js';
import {signToken} from '../functions/_lib/token.js';
import {authenticateReviewer} from '../functions/_lib/reviewer-auth.js';

const secret='test-reviewer-token-key-with-more-than-32-characters';
function req(url,headers={},method='GET',body){return new Request('https://example.test'+url,{method,headers,body:body?JSON.stringify(body):undefined});}
function dbFor(reviewer, decisions=[]) {
  return {
    prepare(sql) {
      return {
        bind(...args) {
          return {
            first: async () => sql.toLowerCase().includes('from reviewers') ? {licence_status:'active',licence_expires_at:'2999-12-31',...reviewer} : null,
            all: async () => ({results: decisions}),
            run: async () => ({success: true, meta: {changes: 1}})
          };
        },
        all: async () => ({results: decisions})
      };
    }
  };
}
async function reviewerHeaders(role='academic',id='rv_test') {const session='session_test_123';const token=await signToken({code:id,dev:session,exp:new Date(Date.now()+86400000).toISOString().slice(0,10)},secret);return {authorization:'Bearer '+token,'x-reviewer-session':session};}

test('review workspace maps the complete Block I and Block II question bank with unique IDs',()=>{
 const rows=allItems(),ids=rows.map(x=>x.id);const expected=(block1.courses||[]).reduce((n,c)=>n+(c.topics||[]).reduce((m,s)=>m+(s.questions||[]).length,0),0)+(block2.learningModules||[]).reduce((n,c)=>n+(c.sections||[]).reduce((m,s)=>m+(s.questions||[]).length,0),0)+(block1.written||[]).length;
 assert.equal(rows.length,expected);assert.equal(new Set(ids).size,ids.length);assert.ok(rows.length>2000);assert.ok(rows.every(x=>x.stem));assert.ok(rows.filter(x=>x.kind==='mcq').every(x=>Array.isArray(x.options)&&x.options.length===4&&Number.isInteger(x.answer)&&x.answer>=0&&x.answer<4));assert.equal(rows.filter(x=>x.kind==='written').length,(block1.written||[]).length);
});

test('review content API refuses unauthenticated access',async()=>{
 const r=await reviewerContent({request:req('/api/reviewer/content'),env:{DB:{},TOKEN_KEY:secret}});assert.equal(r.status,401); // fails closed without reviewer credentials
});

test('review content API serves paginated answer-key details only to an active reviewer session',async()=>{
 const headers=await reviewerHeaders();const reviewer={id:'rv_test',email:'reviewer@example.test',name:'Test Reviewer',role:'academic',status:'active'};const env={DB:dbFor(reviewer),TOKEN_KEY:secret};
 const r=await reviewerContent({request:req('/api/reviewer/content?limit=2',headers),env});assert.equal(r.status,200);const d=await r.json();assert.equal(d.items.length,2);assert.ok(d.items[0].options.length===4);assert.equal(d.role,'academic');
});

test('academic reviewer cannot submit a clinical approval',async()=>{
 const headers=await reviewerHeaders();const reviewer={id:'rv_test',email:'reviewer@example.test',name:'Test Reviewer',role:'academic',status:'active'};const env={DB:dbFor(reviewer),TOKEN_KEY:secret};
 const id=allItems()[0].id;const r=await reviewerReviews({request:req('/api/reviewer/reviews',headers,'POST',{questionId:id,reviewType:'clinical',decision:'approve'}),env});assert.equal(r.status,403);
});

test('review decision is saved only for a real question and permitted review role',async()=>{
 const headers=await reviewerHeaders();const reviewer={id:'rv_test',email:'reviewer@example.test',name:'Test Reviewer',role:'academic',status:'active'};let writes=0;const env={DB:{prepare(sql){return {bind(...args){return {first:async()=>({licence_status:'active',licence_expires_at:'2999-12-31',...reviewer}),run:async()=>{writes++;return {success:true}}}}}}},TOKEN_KEY:secret};
 const id=allItems()[0].id;const r=await reviewerReviews({request:req('/api/reviewer/reviews',headers,'POST',{questionId:id,reviewType:'academic',decision:'revise',comments:'Clarify the stem.'}),env});assert.equal(r.status,200);assert.equal(writes,2);
 const bad=await reviewerReviews({request:req('/api/reviewer/reviews',headers,'POST',{questionId:'not-a-real-item',reviewType:'academic',decision:'approve'}),env});assert.equal(bad.status,404);
});

test('reviewer administration requires the existing administrator key',async()=>{
 const r=await adminReviewers({request:req('/api/admin/reviewers'),env:{ADMIN_KEY:'admin-secret',DB:{}}});assert.equal(r.status,401);
});

test('reviewer dashboard inline scripts parse and include written-question review controls', async()=>{
 const {readFile} = await import('node:fs/promises');
 const vm = await import('node:vm');
 for (const path of ['../public/reviewer/index.html','../public/admin/reviewers.html']) {
  const html=await readFile(new URL(path,import.meta.url),'utf8');
  const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.ok(scripts.length>0);
  for (const match of scripts) new vm.Script(match[1]);
 }
 const html=await readFile(new URL('../public/reviewer/index.html',import.meta.url),'utf8');
 assert.match(html,/Suggested marking outline/);
 assert.ok(allItems().some(x=>x.course==='Written questions'&&x.kind==='written'));
});

test('review workspace exposes the existing written-question prompts and marking outlines',async()=>{
 const headers=await reviewerHeaders();const reviewer={id:'rv_test',email:'reviewer@example.test',name:'Test Reviewer',role:'academic',status:'active'};const env={DB:dbFor(reviewer),TOKEN_KEY:secret};
 const r=await reviewerContent({request:req('/api/reviewer/content?course=block1-written&limit=5',headers),env});assert.equal(r.status,200);const d=await r.json();assert.ok(d.items.length>0);assert.ok(d.items.every(x=>x.kind==='written'&&x.why.length>0));
});

test('review summary includes MCQ sections and written-question topics',async()=>{
 const {onRequestGet}=await import('../functions/api/reviewer/summary.js');const headers=await reviewerHeaders();const reviewer={id:'rv_test',email:'reviewer@example.test',name:'Test Reviewer',role:'academic',status:'active'};const env={DB:dbFor(reviewer),TOKEN_KEY:secret};
 const r=await onRequestGet({request:req('/api/reviewer/summary',headers),env});assert.equal(r.status,200);const d=await r.json();assert.equal(d.totalQuestions,allItems().length);assert.ok(d.sections.some(x=>x.kind==='written'));assert.ok(d.sections.some(x=>x.kind==='mcq'&&x.block==='II'));
});

test('administrator can create a one-time reviewer invitation without exposing an admin secret',async()=>{
 let inserted=false;const env={ADMIN_KEY:'admin-secret',DB:{prepare(sql){return {bind(...args){return {first:async()=>null,run:async()=>{inserted=true;return {success:true}}}}}}}};
 const r=await adminReviewers({request:req('/api/admin/reviewers',{'x-admin-key':'admin-secret'},'POST',{action:'invite',name:'A Reviewer',email:'a.reviewer@example.test',role:'clinical'}),env});assert.equal(r.status,200);const d=await r.json();assert.ok(d.inviteCode&&d.inviteCode.length>20);assert.equal(d.role,'clinical');assert.equal(inserted,true);assert.equal(JSON.stringify(d).includes('admin-secret'),false);
});


test('reviewer licence migration creates a separate revocable licence table', async()=>{
 const {readFile}=await import('node:fs/promises'); const sql=await readFile(new URL('../schema-reviewer-licence.sql',import.meta.url),'utf8');
 assert.match(sql,/CREATE TABLE IF NOT EXISTS reviewer_licenses/); assert.match(sql,/expires_at TEXT NOT NULL/); assert.match(sql,/status IN \('active','revoked'\)/);
});


test('reviewer middleware rejects a revoked licence even when a signed session remains valid',async()=>{
 const headers=await reviewerHeaders(); const reviewer={id:'rv_test',email:'reviewer@example.test',name:'Test Reviewer',role:'academic',status:'active',licence_status:'revoked',licence_expires_at:'2999-12-31'};
 const auth=await authenticateReviewer(req('/api/reviewer/content',headers),{DB:dbFor(reviewer),TOKEN_KEY:secret}); assert.equal(auth.response.status,403);
});

test('reviewer middleware rejects an expired licence',async()=>{
 const headers=await reviewerHeaders(); const reviewer={id:'rv_test',email:'reviewer@example.test',name:'Test Reviewer',role:'academic',status:'active',licence_status:'active',licence_expires_at:'2000-01-01'};
 const auth=await authenticateReviewer(req('/api/reviewer/content',headers),{DB:dbFor(reviewer),TOKEN_KEY:secret}); assert.equal(auth.response.status,403);
});
