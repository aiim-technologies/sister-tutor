import test from 'node:test';
import assert from 'node:assert/strict';
import { makeD1 } from './_helpers/sqlite-d1.js';
import { onRequest as adminReviewers } from '../functions/api/admin/reviewers.js';
import { onRequestPost as reviewerAuth } from '../functions/api/reviewer/auth.js';
import { onRequestGet as reviewerSummary } from '../functions/api/reviewer/summary.js';

const FILES = ['schema.sql', 'schema-reviewer.sql', 'schema-reviewer-licence.sql'];
const mk = (env) => ({
  env,
  post: (fn, body, headers = {}) => fn({ env, request: new Request('https://t.test/x', { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) }) }),
  get: (fn, headers = {}) => fn({ env, request: new Request('https://t.test/x', { headers }) })
});
const fresh = () => mk({ DB: makeD1(FILES), TOKEN_KEY: 'k'.repeat(48), ADMIN_KEY: 'adm' });
const A = { 'x-admin-key': 'adm' };
const j = async r => ({ s: r.status, d: await r.json() });
const PW = 'correct horse battery';
async function invite(h, email = 'rev@example.com', role = 'lead', days = 30) {
  return (await j(await h.post(adminReviewers, { action: 'invite', email, name: 'Dr Rev', role, licenceDays: days }, A))).d;
}
async function activate(h, code, pw = PW) { return j(await h.post(reviewerAuth, { action: 'activate', inviteCode: code, password: pw })); }
async function login(h, pw = PW, email = 'rev@example.com') { return j(await h.post(reviewerAuth, { action: 'login', email, password: pw })); }

test('full reviewer lifecycle: invite, activate, sign in, call API, revoke, re-licence', async () => {
  const h = fresh();
  const inv = await invite(h);
  assert.equal((await activate(h, inv.inviteCode)).s, 200);
  const li = await login(h);
  assert.equal(li.s, 200);
  assert.equal(li.d.licence.status, 'active');
  assert.ok(li.d.licence.daysLeft >= 29 && li.d.licence.daysLeft <= 30);
  const hdr = { authorization: 'Bearer ' + li.d.token, 'x-reviewer-session': li.d.sessionId };
  assert.equal((await j(await h.get(reviewerSummary, hdr))).s, 200);
  const id = li.d.reviewer.id;
  assert.equal((await j(await h.post(adminReviewers, { action: 'revoke-licence', id }, A))).s, 200);
  const blocked = await j(await h.get(reviewerSummary, hdr));
  assert.equal(blocked.s, 403); assert.equal(blocked.d.code, 'LICENCE_REVOKED');
  const again = await invite(h);
  assert.equal(again.relicensing, true);
  assert.equal((await activate(h, again.inviteCode, 'brand new password')).s, 200);
  assert.equal((await login(h, 'brand new password')).s, 200);
});

test('invitation codes tolerate pasted whitespace, newlines and quotes', async () => {
  for (const wrap of [c => c + ' ', c => '\n' + c + '\n', c => '"' + c + '"', c => c.slice(0, 10) + ' ' + c.slice(10)]) {
    const h = fresh(); const inv = await invite(h);
    assert.equal((await activate(h, wrap(inv.inviteCode))).s, 200);
  }
});

test('invitation errors say exactly what is wrong', async () => {
  const h = fresh(); const inv = await invite(h);
  assert.equal((await activate(h, 'not-a-real-code-xxxxxxxxxxxxxxxxxxxx')).d.code, 'INVITE_UNKNOWN');
  assert.equal((await activate(h, '')).d.code, 'INVITE_MISSING');
  assert.equal((await activate(h, inv.inviteCode, 'short')).d.code, 'PASSWORD_SHORT');
  assert.equal((await activate(h, inv.inviteCode)).s, 200);
  assert.equal((await activate(h, inv.inviteCode)).d.code, 'INVITE_USED');
  const e = await invite(h, 'late@example.com');
  h.env.DB.raw.exec("update reviewer_invites set expires_at='2020-01-01T00:00:00.000Z' where email='late@example.com'");
  assert.equal((await activate(h, e.inviteCode)).d.code, 'INVITE_EXPIRED');
});

test('two invitations issued before the first is used no longer crash activation', async () => {
  const h = fresh();
  const a = await invite(h, 'dup@example.com', 'academic', 7);
  const b = await invite(h, 'dup@example.com', 'academic', 90);
  assert.equal((await activate(h, a.inviteCode)).s, 200);
  const second = await activate(h, b.inviteCode, 'second long password');
  assert.equal(second.s, 200, JSON.stringify(second.d));
  assert.equal(h.env.DB.raw.prepare("select count(*) n from reviewers where email='dup@example.com'").get().n, 1);
  assert.equal(h.env.DB.raw.prepare("select count(*) n from reviewer_licenses where status='active'").get().n, 1);
});

test('login explains disabled, revoked and expired states only after the password is proven', async () => {
  const h = fresh(); const inv = await invite(h); await activate(h, inv.inviteCode);
  const id = (await login(h)).d.reviewer.id;
  // wrong password never reveals account state
  await h.post(adminReviewers, { action: 'disable', id }, A);
  assert.equal((await login(h, 'wrong password!!')).d.code, 'BAD_CREDENTIALS');
  assert.equal((await login(h)).d.code, 'ACCOUNT_DISABLED');
  await h.post(adminReviewers, { action: 'enable', id }, A);
  h.env.DB.raw.exec("update reviewer_licenses set expires_at='2020-01-01'");
  const exp = await login(h); assert.equal(exp.d.code, 'LICENCE_EXPIRED'); assert.match(exp.d.error, /2020-01-01/);
  await h.post(adminReviewers, { action: 'revoke-licence', id }, A);
  h.env.DB.raw.exec("update reviewers set status='active'");
  // password was rotated on revoke, so the old password must no longer work
  assert.equal((await login(h)).s, 401);
});

test('enabling a reviewer whose licence is gone warns the administrator', async () => {
  const h = fresh(); const inv = await invite(h); await activate(h, inv.inviteCode);
  const id = (await login(h)).d.reviewer.id;
  await h.post(adminReviewers, { action: 'revoke-licence', id }, A);
  const en = await j(await h.post(adminReviewers, { action: 'enable', id }, A));
  assert.equal(en.s, 200); assert.match(en.d.note, /new invitation/i);
});

test('five wrong passwords lock the account; the correct one is then refused with LOCKED', async () => {
  const h = fresh(); const inv = await invite(h); await activate(h, inv.inviteCode);
  for (let i = 0; i < 5; i++) await login(h, 'wrong-password-' + i);
  assert.equal((await login(h)).d.code, 'LOCKED');
});

test('a student licence token is rejected by the reviewer API', async () => {
  const h = fresh();
  const { signToken } = await import('../functions/_lib/token.js');
  const studentToken = await signToken({ code: 'ST-ABCD-2345', dev: 'dev-1', exp: '2999-01-01' }, h.env.TOKEN_KEY);
  const r = await j(await h.get(reviewerSummary, { authorization: 'Bearer ' + studentToken, 'x-reviewer-session': 'dev-1' }));
  assert.ok([401, 403].includes(r.s));
});

test('missing reviewer-licence migration returns a clear JSON error, not a bare 500', async () => {
  const env = { DB: makeD1(['schema.sql', 'schema-reviewer.sql']), TOKEN_KEY: 'k'.repeat(48), ADMIN_KEY: 'adm' };
  const h = mk(env);
  const r = await j(await h.post(adminReviewers, { action: 'invite', email: 'z@z.com', name: 'Z', role: 'lead' }, A));
  assert.equal(r.s, 503); assert.equal(r.d.code, 'MIGRATION_REQUIRED');
  const l = await j(await h.get(adminReviewers, A));
  assert.equal(l.s, 503); assert.equal(l.d.code, 'MIGRATION_REQUIRED');
});

test('re-licensing in the same second still authorises against the newest licence', async () => {
  const h = fresh(); const inv = await invite(h); await activate(h, inv.inviteCode);
  const id = (await login(h)).d.reviewer.id;
  await h.post(adminReviewers, { action: 'revoke-licence', id }, A);
  const again = await invite(h); await activate(h, again.inviteCode, 'brand new password');
  // force identical issued_at on both rows: the newer row must still win
  h.env.DB.raw.exec("update reviewer_licenses set issued_at='2026-01-01 00:00:00'");
  assert.equal((await login(h, 'brand new password')).s, 200);
});
