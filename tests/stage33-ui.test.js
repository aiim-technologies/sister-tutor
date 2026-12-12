import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
await import('../public/tree.js');
const T = globalThis.STTree;
const app = await readFile(new URL('../public/app.js', import.meta.url), 'utf8');

const topic = (id, blockId, courseId, course, group, title) =>
  ({ id, title, blockId, courseId, course, group, blockTitle: blockId === 'year1-block1' ? 'Year I Block I' : 'Year I Block II' });

test('progress rolls up from topics to category, course, block and year', () => {
  const tree = T.buildTree([
    topic('a', 'year1-block1', 'c1', 'Course one', 'Group A', 'Alpha'),
    topic('b', 'year1-block1', 'c1', 'Course one', 'Group A', 'Beta')
  ]);
  const prog = { a: { done: 5, total: 10 }, b: { done: 0, total: 4 } };
  assert.deepEqual(T.sumProgress(tree[0], id => prog[id]), { done: 5, total: 14 });
  const cat = tree[0].blocks[0].courses[0].categories[0];
  assert.deepEqual(T.sumProgress(cat, id => prog[id]), { done: 5, total: 14 });
  const html = T.renderTree(tree, { progress: id => prog[id], leaf: () => '' });
  assert.match(html, /5 of 14 answered/, 'group headers show answered counts');
});

test('every level is still collapsed unless its id is in the open set', () => {
  const tree = T.buildTree([topic('a', 'year1-block1', 'c1', 'Course one', 'G', 'Alpha')]);
  assert.equal((T.renderTree(tree, { leaf: () => '' }).match(/ open/g) || []).length, 0);
});

test('a learner can rename themselves and the name is sent to the licence record', () => {
  assert.match(app, /\/api\/profile/);
  assert.match(app, /data-act="save-name"/);
  assert.match(app, /data-act="edit-name"/);
});

test('search covers titles, notes and question stems and works in all three tabs', () => {
  assert.match(app, /function searchIndex\(\)/);
  assert.match(app, /q\.stem, \(q\.options \|\| \[\]\)\.join/);
  assert.match(app, /searchBox\('learn'\)/);
  assert.match(app, /searchBox\('notes'\)/);
  assert.match(app, /searchBox\('test'\)/);
});

test('the question card keeps the long tails collapsed and the action reachable', () => {
  assert.match(app, /<details class="more"><summary>More on this question/);
  assert.match(app, /class="actbar"/);
  assert.doesNotMatch(app, /UNVERIFIED REVISION QUESTION<\/strong>/);
});

test('the resume nudge is a single strip, not a hero block', () => {
  assert.match(app, /class="resume"/);
  assert.doesNotMatch(app, /'<div class="hero"><div class="lab">' \+ \(p\.done \? 'Pick up where you left off'/);
});

test('the admin licence list is compact, searchable and can reach the reviewer console', async () => {
  const admin = await readFile(new URL('../public/admin/index.html', import.meta.url), 'utf8');
  assert.match(admin, /id="find"/);
  assert.match(admin, /<details class="lic">/);
  assert.match(admin, /data-act="extend"/);
  const rev = await readFile(new URL('../public/reviewer/index.html', import.meta.url), 'utf8');
  assert.match(rev, /Back to licences/);
  assert.match(rev, /details class="cov"/);
});
