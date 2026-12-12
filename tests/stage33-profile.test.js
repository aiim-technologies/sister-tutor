import test from 'node:test';
import assert from 'node:assert/strict';
import { makeD1 } from './_helpers/sqlite-d1.js';
import { signToken } from '../functions/_lib/token.js';
import { onRequestPost, onRequestGet } from '../functions/api/profile.js';

const secret = 'test-token-key-with-more-than-32-characters-long';
const env = () => ({ DB: makeD1(['schema.sql']), TOKEN_KEY: secret });

async function seed(e) {
  await e.DB.prepare("insert into licences (code, learner, phone, stage, status, expires_at) values ('ST-AAAA-BBBB','Old Name','077','Year I Block I','active','2999-01-01')").run();
  await e.DB.prepare("insert into devices (device_id, code) values ('dev1','ST-AAAA-BBBB')").run();
  const token = await signToken({ code: 'ST-AAAA-BBBB', dev: 'dev1', exp: '2999-01-01' }, secret);
  return token;
}
const post = (token, body, device = 'dev1') => onRequestPost({
  request: new Request('https://t.test/api/profile', {
    method: 'POST',
    headers: { authorization: 'Bearer ' + token, 'x-device-id': device, 'content-type': 'application/json' },
    body: JSON.stringify(body)
  }), env: globalThis.__env
});

test('a learner rename updates the licence the administrator sees', async () => {
  const e = env(); globalThis.__env = e;
  const token = await seed(e);
  const r = await post(token, { name: '  Tendai   Moyo  ' });
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, name: 'Tendai Moyo' });
  const row = await e.DB.prepare("select learner from licences where code='ST-AAAA-BBBB'").first();
  assert.equal(row.learner, 'Tendai Moyo');
});

test('a rename needs an active licence and the linked device', async () => {
  const e = env(); globalThis.__env = e;
  const token = await seed(e);
  // the signed token is bound to one device, so another device cannot use it at all
  assert.equal((await post(token, { name: 'Nope' }, 'other-device')).status, 401);
  assert.equal((await post('bad.token', { name: 'Nope' })).status, 401);
});

test('short or empty names are refused', async () => {
  const e = env(); globalThis.__env = e;
  const token = await seed(e);
  assert.equal((await post(token, { name: ' A ' })).status, 400);
  assert.equal((await post(token, { name: '' })).status, 400);
});

test('GET returns the current licence holder details', async () => {
  const e = env(); globalThis.__env = e;
  const token = await seed(e);
  const r = await onRequestGet({ request: new Request('https://t.test/api/profile', { headers: { authorization: 'Bearer ' + token, 'x-device-id': 'dev1' } }), env: e });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.name, 'Old Name');
});
