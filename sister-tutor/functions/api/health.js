export async function onRequestGet({ env }) {
  let db = 'not bound';
  try {
    const row = await env.DB.prepare('select 1 as ok').first();
    db = row && row.ok === 1 ? 'connected' : 'unexpected reply';
  } catch (err) {
    db = 'error: ' + err.message;
  }
  return new Response(JSON.stringify({ ok: true, db, time: new Date().toISOString() }, null, 2), {
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }
  });
}
