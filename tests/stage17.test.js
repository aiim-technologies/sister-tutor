import test from 'node:test';
import assert from 'node:assert/strict';
import block1 from '../functions/_lib/year1-block1.js';
import block2 from '../functions/_lib/year1-block2.js';
import { onRequestGet, onRequestPost } from '../functions/api/progress.js';
import { signToken } from '../functions/_lib/token.js';

const secret = 'stage17-test-secret-with-at-least-thirty-two-characters';
const code = 'ST-TEST-2026';
const deviceId = 'dev-stage17-test';
const expires = new Date(Date.now() + 5 * 86400000).toISOString().slice(0, 10);

test('Block I and Block II topic identifiers are globally unique in the learner app namespace', () => {
  const ids = [
    ...block1.courses.flatMap(c => (c.topics || []).map(t => t.id)),
    ...block2.learningModules.flatMap(m => m.sections.map(s => `${m.courseId}--${s.id}`))
  ];
  assert.equal(ids.length, new Set(ids).size);
});

test('Block II has grouped learning sections and a source-tagged unverified MCQ starter set in every course', () => {
  assert.equal(block2.learningModules.length, 19);
  let questions = [];
  for (const module of block2.learningModules) {
    assert.ok(module.sections.every(section => typeof section.group === 'string' && section.group.length > 0));
    const qs = module.sections.flatMap(section => section.questions || []);
    assert.ok(qs.length >= (module.courseId === 'nursing-foundation-ii' ? 60 : module.courseId === 'health-assessment' ? 135 : module.courseId === 'epidemiology' ? 137 : module.courseId === 'infection-prevention-control' ? 137 : 3), module.courseId);
    for (const q of qs) {
      assert.equal(q.reviewed, false);
      assert.equal(q.draft, true);
      assert.match(q.reviewStatus, /unverified/);
      assert.ok(q.source && q.why && q.why_not);
      assert.equal(q.options.length, 4);
      assert.ok(q.answer >= 0 && q.answer < 4);
    }
    questions.push(...qs);
    assert.equal(module.review.assessmentReviewed, false);
    assert.equal(module.review.releaseApproved, false);
  }
  assert.ok(questions.length >= 514);
  assert.equal(new Set(questions.map(q => q.id)).size, questions.length);
});

function fakeDb() {
  const rows = new Map();
  const device = { code };
  const licence = { status: 'active', expires_at: expires };
  const db = {
    prepare(sql) {
      return {
        bind(...args) {
          return {
            async first() {
              if (sql.includes('from licences')) return licence;
              if (sql.includes('from devices')) return device;
              return null;
            },
            async all() {
              if (sql.includes('from learner_progress')) return { results: [...rows.values()] };
              return { results: [] };
            },
            async run() {
              if (sql.includes('insert into learner_progress')) {
                const [, dev, key, state, updated] = args;
                const rowKey = `${dev}:${key}`;
                const prior = rows.get(rowKey);
                if (!prior || updated > prior.client_updated_at) rows.set(rowKey, { device_id: dev, item_key: key, state_json: state, client_updated_at: updated });
              }
              return { success: true };
            }
          };
        }
      };
    },
    async batch(stmts) { for (const stmt of stmts) await stmt.run(); },
    rows
  };
  return db;
}

async function authHeaders(dev = deviceId) {
  const token = await signToken({ code, dev, exp: expires }, secret);
  return { authorization: `Bearer ${token}`, 'x-device-id': dev, 'content-type': 'application/json' };
}

test('progress API stores and retrieves licence-scoped question progress', async () => {
  const DB = fakeDb(); const env = { DB, TOKEN_KEY: secret };
  const headers = await authHeaders();
  const post = await onRequestPost({ request: new Request('https://example.test/api/progress', { method: 'POST', headers, body: JSON.stringify({ records: [{ itemKey: 'b2-family-planning--intro-1', state: { n: 3, c: 2, updatedAt: 100 }, updatedAt: 100 }] }) }), env });
  assert.equal(post.status, 200);
  const get = await onRequestGet({ request: new Request('https://example.test/api/progress', { headers }), env });
  const body = await get.json();
  assert.equal(get.status, 200);
  assert.equal(body.records.length, 1);
  assert.equal(body.records[0].state.n, 3);
  assert.equal(body.records[0].state.c, 2);
});

test('progress API keeps each authorised device history separate for safe cross-device aggregation', async () => {
  const DB = fakeDb(); const env = { DB, TOKEN_KEY: secret };
  const itemKey = 'b2-family-planning--intro-1';
  for (const [dev, n, c, updatedAt] of [[deviceId, 2, 1, 200], ['dev-second-device', 4, 3, 300]]) {
    const headers = await authHeaders(dev);
    const response = await onRequestPost({ request: new Request('https://example.test/api/progress', { method: 'POST', headers, body: JSON.stringify({ records: [{ itemKey, state: { n, c, updatedAt }, updatedAt }] }) }), env });
    assert.equal(response.status, 200);
  }
  const headers = await authHeaders();
  const get = await onRequestGet({ request: new Request('https://example.test/api/progress', { headers }), env });
  const body = await get.json();
  assert.equal(body.records.length, 2);
  assert.deepEqual(new Set(body.records.map(x => x.deviceId)), new Set([deviceId, 'dev-second-device']));
});

test('progress API rejects unauthenticated requests', async () => {
  const env = { DB: fakeDb(), TOKEN_KEY: secret };
  const response = await onRequestGet({ request: new Request('https://example.test/api/progress'), env });
  assert.equal(response.status, 401);
});


test('Stage 23 expands the first three Epidemiology sections to 15 distinct unverified MCQs each', () => {
  const epi = block2.learningModules.find(m => m.courseId === 'epidemiology');
  for (const id of ['epi-terms', 'epi-history', 'epi-functions']) {
    const section = epi.sections.find(s => s.id === id);
    assert.equal(section.questions.length, 15, id);
    assert.equal(new Set(section.questions.map(q => q.id)).size, 15, `${id} IDs`);
    assert.equal(new Set(section.questions.map(q => q.stem.trim().toLowerCase())).size, 15, `${id} stems`);
    for (const q of section.questions) {
      assert.equal(q.reviewed, false);
      assert.equal(q.draft, true);
      assert.equal(new Set(q.options).size, 4);
      assert.match(q.source, /Teaching Guide/);
    }
  }
  assert.equal(epi.sections.every(s => (s.questions || []).length >= 15), true);
});
