import { authenticateLearner } from '../_lib/learner-auth.js';
const json = (value, status = 200) => new Response(JSON.stringify(value), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'private, no-store', 'x-content-type-options': 'nosniff', 'vary': 'Authorization, X-Device-Id' } });

export async function onRequestGet({ request, env }) {
  const auth = await authenticateLearner(request, env);
  if (auth.response) return auth.response;
  const result = await env.DB.prepare('select device_id, item_key, state_json, client_updated_at from learner_progress where licence_code = ? order by client_updated_at desc limit 5000').bind(auth.code).all();
  const records = (result.results || []).map(row => {
    let state = {}; try { state = JSON.parse(row.state_json); } catch (_) {}
    return { itemKey: row.item_key, deviceId: row.device_id, state, updatedAt: Number(row.client_updated_at) || 0 };
  });
  return json({ ok: true, records });
}

export async function onRequestPost({ request, env }) {
  const auth = await authenticateLearner(request, env);
  if (auth.response) return auth.response;
  const length = Number(request.headers.get('content-length') || 0);
  if (length > 131072) return json({ error: 'Progress update is too large.' }, 413);
  let body;
  try { const raw = await request.text(); if (raw.length > 131072) return json({ error: 'Progress update is too large.' }, 413); body = JSON.parse(raw); }
  catch (_) { return json({ error: 'Invalid progress update.' }, 400); }
  if (!Array.isArray(body.records) || body.records.length > 250) return json({ error: 'A maximum of 250 progress records can be synced at once.' }, 400);
  const valid = [];
  for (const row of body.records) {
    if (!row || typeof row.itemKey !== 'string' || !/^[A-Za-z0-9:_-]{1,180}$/.test(row.itemKey)) continue;
    const state = row.state;
    if (!state || typeof state !== 'object' || Array.isArray(state)) continue;
    const n = Number(state.n || 0), c = Number(state.c || 0), updatedAt = Number(row.updatedAt ?? state.updatedAt ?? 0);
    if (!Number.isFinite(n) || !Number.isFinite(c) || n < 0 || c < 0 || c > n || n > 100000 || !Number.isFinite(updatedAt) || updatedAt < 0) continue;
    const safeState = { n: Math.floor(n), c: Math.floor(c), updatedAt: Math.floor(updatedAt) };
    if (typeof state.topicId === 'string' && /^[A-Za-z0-9:_-]{1,180}$/.test(state.topicId)) safeState.topicId = state.topicId;
    valid.push({ itemKey: row.itemKey, state: JSON.stringify(safeState), updatedAt: Math.floor(updatedAt) });
  }
  if (valid.length) {
    const statements = valid.map(row => env.DB.prepare(`insert into learner_progress (licence_code, device_id, item_key, state_json, client_updated_at, updated_at)
      values (?, ?, ?, ?, ?, current_timestamp)
      on conflict(licence_code, device_id, item_key) do update set state_json = excluded.state_json, client_updated_at = excluded.client_updated_at, updated_at = current_timestamp
      where excluded.client_updated_at > learner_progress.client_updated_at`)
      .bind(auth.code, auth.deviceId, row.itemKey, row.state, row.updatedAt));
    await env.DB.batch(statements);
  }
  await env.DB.prepare('update devices set last_seen = ? where device_id = ?').bind(new Date().toISOString(), auth.deviceId).run();
  return json({ ok: true, accepted: valid.length });
}
