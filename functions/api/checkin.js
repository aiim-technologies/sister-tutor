import { signToken, verifyToken } from '../_lib/token.js';

const json = (o, status) => new Response(JSON.stringify(o), {
  status: status || 200,
  headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }
});

const today = () => new Date().toISOString().slice(0, 10);
function addDays(iso, n) {
  const d = new Date(iso + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch (e) { return json({ error: 'Bad request.' }, 400); }

  const code = String(body.code || '').trim().toUpperCase();
  const deviceId = String(body.deviceId || '').trim();
  if (!code || !deviceId) return json({ error: 'Missing code or device.' }, 400);
  if (!env.DB) return json({ error: 'The licence database is not connected.' }, 500);
  if (typeof env.TOKEN_KEY !== 'string' || env.TOKEN_KEY.length < 32) {
    return json({ error: 'Licence security is not configured. Contact support.' }, 500);
  }

  if (!await verifyToken(body.token, env.TOKEN_KEY, { code, deviceId })) {
    return json({ error: 'Your session could not be verified. Please activate your code again.', fatal: true }, 401);
  }

  const row = await env.DB.prepare('select * from licences where code = ?').bind(code).first();
  if (!row) return json({ error: 'Licence not found.', fatal: true }, 404);
  if (row.status !== 'active') return json({ error: 'This licence is not active.', fatal: true }, 403);
  if (row.expires_at < today()) return json({ error: 'Expired on ' + row.expires_at + '.', fatal: true }, 403);

  const dev = await env.DB.prepare('select * from devices where device_id = ?').bind(deviceId).first();
  if (!dev || dev.code !== code) return json({ error: 'This device is not linked to that licence.', fatal: true }, 403);

  const now = new Date().toISOString();
  await env.DB.prepare('update devices set last_seen = ? where device_id = ?').bind(now, deviceId).run();
  await env.DB.prepare('insert into checkins (code, device_id) values (?,?)').bind(code, deviceId).run();

  const five = addDays(today(), 5);
  const exp = five < row.expires_at ? five : row.expires_at;
  const token = await signToken({ code: code, dev: deviceId, exp: exp }, env.TOKEN_KEY);

  return json({ ok: true, expires: exp, token: token, learner: row.learner || '' });
}
