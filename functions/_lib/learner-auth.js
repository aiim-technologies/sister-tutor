import { verifyToken } from './token.js';

const today = () => new Date().toISOString().slice(0, 10);
export async function authenticateLearner(request, env) {
  if (!env.DB || typeof env.TOKEN_KEY !== 'string' || env.TOKEN_KEY.length < 32) {
    return { response: new Response(JSON.stringify({ error: 'Progress service is not configured.' }), { status: 503, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } }) };
  }
  const match = (request.headers.get('authorization') || '').match(/^Bearer\s+(.+)$/i);
  const deviceId = request.headers.get('x-device-id') || '';
  if (!match || !deviceId || deviceId.length > 128) return { response: new Response(JSON.stringify({ error: 'An active licence is required.' }), { status: 401, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } }) };
  let payload;
  try {
    const parts = match[1].split('.');
    if (parts.length !== 2) throw new Error('bad token');
    const raw = parts[0].replace(/-/g, '+').replace(/_/g, '/');
    payload = JSON.parse(atob(raw + '='.repeat((4 - raw.length % 4) % 4)));
  } catch (_) { return { response: new Response(JSON.stringify({ error: 'Invalid session.' }), { status: 401, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } }) }; }
  const code = payload && typeof payload.code === 'string' ? payload.code : '';
  if (!code || !await verifyToken(match[1], env.TOKEN_KEY, { code, deviceId })) return { response: new Response(JSON.stringify({ error: 'Your session has expired. Please reconnect.' }), { status: 401, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } }) };
  const licence = await env.DB.prepare('select status, expires_at from licences where code = ?').bind(code).first();
  if (!licence || licence.status !== 'active' || !licence.expires_at || licence.expires_at < today()) return { response: new Response(JSON.stringify({ error: 'This licence is not active.' }), { status: 403, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } }) };
  const device = await env.DB.prepare('select code from devices where device_id = ?').bind(deviceId).first();
  if (!device || device.code !== code) return { response: new Response(JSON.stringify({ error: 'This device is not linked to the licence.' }), { status: 403, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } }) };
  return { code, deviceId };
}
