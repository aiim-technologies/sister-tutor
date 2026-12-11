const json = (value, status = 200) => new Response(JSON.stringify(value), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });
export async function onRequestGet({ request, env }) {
  if (!env.ADMIN_KEY) return json({ error: 'Admin access is not configured.' }, 500);
  if ((request.headers.get('x-admin-key') || '') !== env.ADMIN_KEY) return json({ error: 'That admin key was not accepted.' }, 401);
  if (!env.DB) return json({ error: 'The learner database is not connected.' }, 500);
  const result = await env.DB.prepare(`select l.code, l.learner, l.status, l.expires_at,
      count(distinct p.item_key) as items_attempted,
      coalesce(sum(cast(json_extract(p.state_json, '$.n') as integer)), 0) as attempts,
      coalesce(sum(cast(json_extract(p.state_json, '$.c') as integer)), 0) as correct,
      count(distinct case when p.item_key like 'b2-%' then p.item_key end) as block2_items,
      max(p.updated_at) as last_activity
    from licences l left join learner_progress p on p.licence_code = l.code
    group by l.code, l.learner, l.status, l.expires_at
    order by last_activity desc limit 500`).all();
  return json({ ok: true, learners: result.results || [] });
}
