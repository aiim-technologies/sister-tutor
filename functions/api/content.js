import { getCurriculum, defaultCurriculumId } from '../_lib/curriculum.js';
import { verifyToken } from '../_lib/token.js';

const json = (value, status = 200) => new Response(JSON.stringify(value), {
  status,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' }
});
const today = () => new Date().toISOString().slice(0, 10);

// Authenticated content gateway for server-bundled curriculum modules.
export async function onRequestGet({ request, env }) {
  if (!env.DB || !env.TOKEN_KEY || env.TOKEN_KEY.length < 32) {
    return json({ error: 'Content service is not configured.' }, 503);
  }
  const authorization = request.headers.get('authorization') || '';
  const match = authorization.match(/^Bearer\s+(.+)$/i);
  const deviceId = request.headers.get('x-device-id') || '';
  if (!match || !deviceId || deviceId.length > 128) {
    return json({ error: 'An active licence is required.' }, 401);
  }

  let payload;
  try {
    // The signed token carries the licence code; verify its device binding first.
    const parts = match[1].split('.');
    if (parts.length !== 2) return json({ error: 'Invalid session.' }, 401);
    const raw = parts[0].replace(/-/g, '+').replace(/_/g, '/');
    payload = JSON.parse(atob(raw + '='.repeat((4 - raw.length % 4) % 4)));
  } catch (_) { return json({ error: 'Invalid session.' }, 401); }

  const code = payload && typeof payload.code === 'string' ? payload.code : '';
  if (!code || !await verifyToken(match[1], env.TOKEN_KEY, { code, deviceId })) {
    return json({ error: 'Your session has expired. Please reconnect.' }, 401);
  }

  const licence = await env.DB.prepare('select status, expires_at from licences where code = ?').bind(code).first();
  if (!licence || licence.status !== 'active' || !licence.expires_at || licence.expires_at < today()) {
    return json({ error: 'This licence is not active.' }, 403);
  }
  const device = await env.DB.prepare('select code from devices where device_id = ?').bind(deviceId).first();
  if (!device || device.code !== code) return json({ error: 'This device is not linked to the licence.' }, 403);

  const requestedId = new URL(request.url).searchParams.get('block') || defaultCurriculumId;
  const entry = getCurriculum(requestedId);
  if (!entry) return json({ error: 'Unknown curriculum block.', blockId: requestedId }, 404);
  if (entry.status !== 'available') {
    return json({ error: 'This curriculum block is not yet available.', blockId: entry.id, block: entry.content.block, status: entry.status }, 409);
  }

  const headers = new Headers({
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'private, no-store',
    'vary': 'Authorization, X-Device-Id',
    'x-content-type-options': 'nosniff'
  });
  // Student learning drafts from Block II are exposed alongside the Block I bank.
  // They contain no exam items and carry explicit unverified-draft metadata.
  const responseContent = requestedId === defaultCurriculumId
    ? { ...entry.content, learningModules: getCurriculum('year1-block2').content.learningModules }
    : entry.content;
  return new Response(JSON.stringify(responseContent), { status: 200, headers });
}
