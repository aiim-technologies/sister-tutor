import test from 'node:test';
import assert from 'node:assert/strict';
import { signToken, verifyToken } from '../functions/_lib/token.js';

const secret = 'test-only-secret-with-at-least-thirty-two-characters';
const expected = { code: 'ST-ABCD-2345', deviceId: 'dev-test-device' };
const date = n => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);

test('signed licence token verifies for the matching code and device', async () => {
  const token = await signToken({ code: expected.code, dev: expected.deviceId, exp: date(2) }, secret);
  assert.equal(await verifyToken(token, secret, expected), true);
});

test('token cannot be reused for a different licence or device', async () => {
  const token = await signToken({ code: expected.code, dev: expected.deviceId, exp: date(2) }, secret);
  assert.equal(await verifyToken(token, secret, { code: 'ST-OTHER-2345', deviceId: expected.deviceId }), false);
  assert.equal(await verifyToken(token, secret, { code: expected.code, deviceId: 'dev-other' }), false);
});

test('expired, altered, malformed and incorrectly signed tokens are rejected', async () => {
  const expired = await signToken({ code: expected.code, dev: expected.deviceId, exp: date(-1) }, secret);
  const valid = await signToken({ code: expected.code, dev: expected.deviceId, exp: date(2) }, secret);
  assert.equal(await verifyToken(expired, secret, expected), false);
  assert.equal(await verifyToken(valid + 'x', secret, expected), false);
  assert.equal(await verifyToken('not-a-token', secret, expected), false);
  assert.equal(await verifyToken(valid, secret + '-wrong', expected), false);
  assert.equal(await verifyToken(valid, 'short', expected), false);
});
