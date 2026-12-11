// Minimal D1-compatible wrapper over node:sqlite so tests run the REAL schema and SQL.
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
export function makeD1(files) {
  const db = new DatabaseSync(':memory:');
  for (const f of files) db.exec(readFileSync(new URL('../../' + f, import.meta.url), 'utf8'));
  const stmt = sql => ({ _b: [], bind(...a) { this._b = a; return this; },
    async first() { return db.prepare(sql).get(...this._b) ?? null; },
    async all() { return { results: db.prepare(sql).all(...this._b) }; },
    async run() { const r = db.prepare(sql).run(...this._b); return { success: true, meta: { changes: r.changes } }; } });
  return { prepare: stmt, raw: db };
}
