const json = (o, status) => new Response(JSON.stringify(o), {
  status: status || 200,
  headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }
});

const today = () => new Date().toISOString().slice(0, 10);
function addMonths(iso, n) {
  const [year, month, day] = iso.split('-').map(Number);
  const first = new Date(Date.UTC(year, month - 1 + n, 1));
  const lastDay = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  first.setUTCDate(Math.min(day, lastDay));
  return first.toISOString().slice(0, 10);
}

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function newCode() {
  const b = new Uint8Array(8);
  crypto.getRandomValues(b);
  let s = '';
  for (let i = 0; i < b.length; i++) s += ALPHABET[b[i] % ALPHABET.length];
  return 'ST-' + s.slice(0, 4) + '-' + s.slice(4, 8);
}

export async function onRequest({ request, env }) {
  if (!env.ADMIN_KEY) {
    return json({ error: 'No ADMIN_KEY secret is set in Cloudflare Pages. Add it, then redeploy.' }, 500);
  }
  const key = request.headers.get('x-admin-key') || '';
  if (key !== env.ADMIN_KEY) {
    return json({ error: 'That admin key was not accepted.' }, 401);
  }
  if (!env.DB) return json({ error: 'The licence database is not connected.' }, 500);

  if (request.method === 'GET') {
    const rows = await env.DB.prepare(
      'select l.*, (select count(*) from devices d where d.code = l.code) as devices ' +
      'from licences l order by l.created_at desc limit 500'
    ).all();
    return json({ ok: true, licences: rows.results || [] });
  }

  if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405);

  let body;
  try { body = await request.json(); } catch (e) { return json({ error: 'Bad request.' }, 400); }
  const action = String(body.action || '');
  const code = String(body.code || '').trim().toUpperCase();
  const months = Math.max(1, Math.min(24, parseInt(body.months, 10) || 1));

  if (action === 'create') {
    let c = newCode();
    for (let i = 0; i < 5; i++) {
      const exists = await env.DB.prepare('select 1 as x from licences where code = ?').bind(c).first();
      if (!exists) break;
      c = newCode();
    }
    const expires = addMonths(today(), months);
    await env.DB.prepare(
      'insert into licences (code, learner, phone, stage, status, expires_at) values (?,?,?,?,?,?)'
    ).bind(c, String(body.learner || '').slice(0, 80), String(body.phone || '').slice(0, 30),
           String(body.stage || 'Year I Block I').slice(0, 40), 'active', expires).run();
    return json({ ok: true, code: c, expires: expires });
  }

  if (!code) return json({ error: 'Which licence?' }, 400);
  const row = await env.DB.prepare('select * from licences where code = ?').bind(code).first();
  if (!row) return json({ error: 'No licence with that code.' }, 404);

  if (action === 'extend') {
    const base = row.expires_at > today() ? row.expires_at : today();
    const expires = addMonths(base, months);
    await env.DB.prepare('update licences set expires_at = ?, status = ? where code = ?')
      .bind(expires, 'active', code).run();
    return json({ ok: true, code: code, expires: expires });
  }

  if (action === 'reset') {
    await env.DB.prepare('delete from devices where code = ?').bind(code).run();
    return json({ ok: true, code: code });
  }

  if (action === 'block' || action === 'unblock') {
    await env.DB.prepare('update licences set status = ? where code = ?')
      .bind(action === 'block' ? 'blocked' : 'active', code).run();
    return json({ ok: true, code: code });
  }

  if (action === 'delete') {
    await env.DB.prepare('delete from devices where code = ?').bind(code).run();
    await env.DB.prepare('delete from checkins where code = ?').bind(code).run();
    await env.DB.prepare('delete from licences where code = ?').bind(code).run();
    return json({ ok: true });
  }

  return json({ error: 'Unknown action.' }, 400);
}
