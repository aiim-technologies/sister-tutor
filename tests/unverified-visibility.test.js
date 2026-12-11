import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const app = await readFile(new URL('../public/app.js', import.meta.url), 'utf8');

test('unverified visibility is a local development preference defaulting to visible', () => {
  assert.match(app, /showDrafts:'st\.dev\.showUnverified'/);
  assert.match(app, /function showUnverifiedContent\(\) \{ return LS\.get\(K\.showDrafts, true\) !== false; \}/);
});

test('hidden mode filters draft topics without changing their review flags', () => {
  assert.match(app, /showUnverifiedContent\(\) \? out : out\.filter\(t => !t\.draft\)/);
  assert.doesNotMatch(app, /reviewed\s*=\s*true/);
});

test('Me tab exposes a toggle that only changes local visibility', () => {
  assert.match(app, /data-act="toggle-unverified"/);
  assert.match(app, /LS\.set\(K\.showDrafts, next\)/);
  assert.match(app, /changes visibility, not the review status or formal-exam eligibility/);
});
