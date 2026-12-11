const enc = new TextEncoder();

function b64u(bytes) {
  const a = new Uint8Array(bytes);
  let s = '';
  for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function unb64u(value) {
  if (!/^[A-Za-z0-9_-]+$/.test(value)) throw new Error('Invalid token encoding');
  const base = value.replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(base + '='.repeat((4 - base.length % 4) % 4));
  return Uint8Array.from(raw, c => c.charCodeAt(0));
}

async function keyFor(secret, usages) {
  if (typeof secret !== 'string' || secret.length < 32) {
    throw new Error('TOKEN_KEY must be configured with at least 32 characters.');
  }
  return crypto.subtle.importKey('raw', enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, usages);
}

export async function signToken(payload, secret) {
  const body = b64u(enc.encode(JSON.stringify(payload)));
  const key = await keyFor(secret, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(body));
  return body + '.' + b64u(sig);
}

export async function verifyToken(token, secret, expected) {
  if (typeof token !== 'string' || token.length > 2048) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  try {
    const key = await keyFor(secret, ['verify']);
    const valid = await crypto.subtle.verify('HMAC', key, unb64u(parts[1]), enc.encode(parts[0]));
    if (!valid) return false;
    const payload = JSON.parse(new TextDecoder().decode(unb64u(parts[0])));
    if (!payload || typeof payload !== 'object') return false;
    if (payload.code !== expected.code || payload.dev !== expected.deviceId) return false;
    if (typeof payload.exp !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(payload.exp)) return false;
    if (payload.exp < new Date().toISOString().slice(0, 10)) return false;
    return true;
  } catch (_) {
    return false;
  }
}
