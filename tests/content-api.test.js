import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequestGet } from '../functions/api/content.js';
import { signToken } from '../functions/_lib/token.js';
import content from '../functions/_lib/year1-block1.js';

const secret = 'test-only-secret-with-at-least-thirty-two-characters';
const code = 'ST-ABCD-2345';
const deviceId = 'dev-test-device';
const expires = new Date(Date.now() + 5 * 86400000).toISOString().slice(0, 10);

function envFor({ active = true, linked = true } = {}) {
  const calls = [];
  return {
    calls,
    env: {
      TOKEN_KEY: secret,
      DB: { prepare(sql) { return { bind(...args) { return { async first() {
        calls.push({ sql, args });
        if (sql.includes('from licences')) return { status: active ? 'active' : 'suspended', expires_at: expires };
        if (sql.includes('from devices')) return linked ? { code } : null;
        return null;
      } }; } }; } },
    }
  };
}

async function request(token, device = deviceId) {
  return new Request('https://example.test/api/content', { headers: {
    authorization: token ? `Bearer ${token}` : '',
    'x-device-id': device
  } });
}

test('content endpoint refuses missing credentials without touching storage', async () => {
  const { env, calls } = envFor();
  const response = await onRequestGet({ request: await request(''), env });
  assert.equal(response.status, 401);
  assert.equal(calls.length, 0);
});

test('content endpoint serves bundled content only to a valid active licensed device', async () => {
  const { env, calls } = envFor();
  const token = await signToken({ code, dev: deviceId, exp: expires }, secret);
  const response = await onRequestGet({ request: await request(token), env });
  assert.equal(response.status, 200);
  assert.match(response.headers.get('cache-control'), /no-store/);
  const body = await response.json();
  assert.equal(body.block, content.block);
  assert.ok(Array.isArray(body.courses));
  assert.ok(!calls.some(x => x.asset));
});

test('content endpoint rejects tokens bound to another device', async () => {
  const { env, calls } = envFor();
  const token = await signToken({ code, dev: 'another-device', exp: expires }, secret);
  const response = await onRequestGet({ request: await request(token), env });
  assert.equal(response.status, 401);
  assert.equal(calls.length, 0);
});

test('content endpoint rejects suspended licences and unlinked devices', async () => {
  const token = await signToken({ code, dev: deviceId, exp: expires }, secret);
  const suspended = envFor({ active: false });
  assert.equal((await onRequestGet({ request: await request(token), env: suspended.env })).status, 403);
  const unlinked = envFor({ linked: false });
  assert.equal((await onRequestGet({ request: await request(token), env: unlinked.env })).status, 403);
});

test('authenticated API serves Block II learning drafts while preserving unverified status', async () => {
  const { env } = envFor();
  const token = await signToken({ code, dev: deviceId, exp: expires }, secret);
  const response = await onRequestGet({
    request: new Request('https://example.test/api/content?block=year1-block2', { headers: {
      authorization: `Bearer ${token}`, 'x-device-id': deviceId
    }}), env
  });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.blockId, 'year1-block2');
  assert.equal(body.status, 'student-draft-available; formal-assessment-locked');
  assert.equal(body.learningModules.length, 19);
  assert.equal(body.learningModules.every(m => m.review.releaseApproved === false), true);
});

test('authenticated API rejects unknown block identifiers', async () => {
  const { env } = envFor();
  const token = await signToken({ code, dev: deviceId, exp: expires }, secret);
  const response = await onRequestGet({
    request: new Request('https://example.test/api/content?block=year2-block1', { headers: {
      authorization: `Bearer ${token}`, 'x-device-id': deviceId
    }}), env
  });
  assert.equal(response.status, 404);
});

test('default Block I student payload also includes Block II draft learning modules', async () => {
  const { env } = envFor();
  const token = await signToken({ code, dev: deviceId, exp: expires }, secret);
  const response = await onRequestGet({ request: await request(token), env });
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.equal(body.learningModules.length, 19);
  assert.ok(body.learningModules.some(m => m.courseId === 'nursing-foundation-ii'));
  assert.ok(body.learningModules.some(m => m.courseId === 'health-assessment'));
  assert.ok(body.learningModules.some(m => m.courseId === 'pharmacology-amr'));
  assert.ok(body.learningModules.some(m => m.courseId === 'infection-prevention-control'));
  assert.ok(body.learningModules.some(m => m.courseId === 'epidemiology'));
  assert.ok(body.learningModules.some(m => m.courseId === 'nursing-science-art-ii'));
  assert.ok(body.learningModules.some(m => m.courseId === 'operating-theatre-technique'));
  assert.ok(body.learningModules.some(m => m.courseId === 'trauma-toxicology'));
  assert.ok(body.learningModules.some(m => m.courseId === 'tropical-infectious-diseases'));
  assert.ok(body.learningModules.some(m => m.courseId === 'family-planning'));
  assert.ok(body.learningModules.some(m => m.courseId === 'community-health-nursing-i'));
  assert.ok(body.learningModules.some(m => m.courseId === 'child-health-paediatrics-i'));
  assert.ok(body.learningModules.some(m => m.courseId === 'sexually-transmitted-infections'));
  assert.ok(body.learningModules.some(m => m.courseId === 'hiv-aids'));
  assert.ok(body.learningModules.some(m => m.courseId === 'asrh'));
  assert.ok(body.learningModules.some(m => m.courseId === 'gender-based-violence'));
  assert.ok(body.learningModules.some(m => m.courseId === 'child-abuse'));
  assert.ok(body.learningModules.some(m => m.courseId === 'palliative-care'));
});
