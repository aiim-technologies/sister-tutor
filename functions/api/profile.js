import { authenticateLearner } from '../_lib/learner-auth.js';

const json = (v, s = 200) => new Response(JSON.stringify(v), {
  status: s,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' }
});

// A learner may correct the name on their own licence. It is the same field the
// administrator sees in the licences list, so the portal stays in step with the app.
export async function onRequestPost({ request, env }) {
  const auth = await authenticateLearner(request, env);
  if (auth.response) return auth.response;

  let body;
  try { body = await request.json(); } catch (_) { return json({ error: 'Invalid request.' }, 400); }

  // Collapse whitespace, drop control characters, and keep it to a sensible length.
  const name = String(body.name || '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 60);
  if (name.length < 2) return json({ error: 'Enter at least two characters for your name.' }, 400);

  await env.DB.prepare('update licences set learner = ? where code = ?').bind(name, auth.code).run();
  return json({ ok: true, name: name });
}

export async function onRequestGet({ request, env }) {
  const auth = await authenticateLearner(request, env);
  if (auth.response) return auth.response;
  const row = await env.DB.prepare('select learner, phone, stage, expires_at from licences where code = ?')
    .bind(auth.code).first();
  if (!row) return json({ error: 'Licence not found.' }, 404);
  return json({ ok: true, name: row.learner || '', phone: row.phone || '', stage: row.stage || '', expires: row.expires_at });
}
