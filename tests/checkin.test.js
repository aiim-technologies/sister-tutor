import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPost } from '../functions/api/checkin.js';
import { signToken } from '../functions/_lib/token.js';

const secret = 'test-only-secret-with-at-least-thirty-two-characters';
const code = 'ST-ABCD-2345';
const deviceId = 'dev-test-device';
const expires = new Date(Date.now() + 10 * 86400000).toISOString().slice(0, 10);

function mockEnv() {
  const calls = [];
  const env = {
    TOKEN_KEY: secret,
    DB: {
      prepare(sql) {
        return {
          bind(...args) {
            return {
              async first() {
                calls.push({ sql, args });
                if (sql.includes('from licences')) return { code, status: 'active', expires_at: expires, learner: 'Test' };
                if (sql.includes('from devices')) return { device_id: deviceId, code };
                return null;
              },
              async run() { calls.push({ sql, args }); return { success: true }; }
            };
          }
        };
      }
    }
  };
  return { env, calls };
}

async function request(token) {
  return new Request('https://example.test/api/checkin', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ code, deviceId, token })
  });
}

test('check-in rejects a missing token before looking up a licence', async () => {
  const { env, calls } = mockEnv();
  const response = await onRequestPost({ request: await request(''), env });
  assert.equal(response.status, 401);
  assert.equal(calls.length, 0);
});

test('check-in rejects a token signed for another device', async () => {
  const { env, calls } = mockEnv();
  const token = await signToken({ code, dev: 'other-device', exp: expires }, secret);
  const response = await onRequestPost({ request: await request(token), env });
  assert.equal(response.status, 401);
  assert.equal(calls.length, 0);
});

test('check-in accepts a valid matching token and rotates it', async () => {
  const { env, calls } = mockEnv();
  const token = await signToken({ code, dev: deviceId, exp: expires }, secret);
  const response = await onRequestPost({ request: await request(token), env });
  const data = await response.json();
  assert.equal(response.status, 200);
  assert.equal(data.ok, true);
  assert.equal(typeof data.token, 'string');
  assert.ok(calls.some(x => x.sql.includes('update devices')));
  assert.ok(calls.some(x => x.sql.includes('insert into checkins')));
});

test('check-in fails closed when TOKEN_KEY is missing or too short', async () => {
  const { env } = mockEnv();
  env.TOKEN_KEY = 'short';
  const response = await onRequestPost({ request: await request('anything'), env });
  assert.equal(response.status, 500);
});
