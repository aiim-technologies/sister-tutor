const enc = new TextEncoder();

function b64u(bytes) {
  const a = new Uint8Array(bytes);
  let s = '';
  for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function sign(payload, key) {
  const body = b64u(enc.encode(JSON.stringify(payload)));
  const k = await crypto.subtle.importKey('raw', enc.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', k, enc.encode(body));
  return body + '.' + b64u(sig);
}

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
  if (!code || !deviceId) return json({ error: 'Enter your access code.' }, 400);
  if (!env.DB) return json({ error: 'The licence database is not connected.' }, 500);

  const row = await env.DB.prepare('select * from licences where code = ?').bind(code).first();
  if (!row) return json({ error: 'That access code was not found.' }, 404);
  if (row.status !== 'active') return json({ error: 'This licence is not active. Contact your tutor.' }, 403);
  if (row.expires_at < today()) return json({ error: 'This licence expired on ' + row.expires_at + '.' }, 403);

  const dev = await env.DB.prepare('select * from devices where device_id = ?').bind(deviceId).first();
  const now = new Date().toISOString();

  if (!dev) {
    const count = await env.DB.prepare('select count(*) as n from devices where code = ?').bind(code).first();
    if (count.n >= 2) return json({ error: 'This code is already on two devices. Ask your tutor for a reset.' }, 403);
    await env.DB.prepare('insert into devices (device_id, code, label, last_seen) values (?,?,?,?)')
      .bind(deviceId, code, String(body.label || 'Device').slice(0, 60), now).run();
  } else if (dev.code !== code) {
    return json({ error: 'This device is linked to a different licence.' }, 403);
  } else {
    await env.DB.prepare('update devices set last_seen = ? where device_id = ?').bind(now, deviceId).run();
  }

  const five = addDays(today(), 5);
  const exp = five < row.expires_at ? five : row.expires_at;
  const token = await sign({ code: code, dev: deviceId, exp: exp }, env.TOKEN_KEY || 'unset');
  await env.DB.prepare('insert into checkins (code, device_id) values (?,?)').bind(code, deviceId).run();

  return json({ ok: true, code: code, learner: row.learner || '', stage: row.stage || '', expires: exp, token: token });
}
