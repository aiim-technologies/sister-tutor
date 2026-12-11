import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
await import('../public/tree.js');
const T = globalThis.STTree;

const topic = (blockId, courseId, course, id, title, group) => ({ id, title, course, courseId, blockId, blockTitle: blockId, group });

test('tree nests Year > Block > Course > Category > Topic in curriculum order', () => {
  const tree = T.buildTree([
    topic('year1-block1', 'a', 'Anatomy', 't1', 'Cell', 'Foundations'),
    topic('year1-block1', 'a', 'Anatomy', 't2', 'Skeleton', 'Support'),
    topic('year1-block2', 'p', 'Pharm', 'p1', '1. Terms', 'Core learning'),
  ]);
  assert.equal(tree.length, 1);
  assert.equal(tree[0].label, 'Year I');
  assert.deepEqual(tree[0].blocks.map(b => b.label), ['Block I', 'Block II']);
  assert.deepEqual(tree[0].blocks[0].courses[0].categories.map(c => c.name), ['Foundations', 'Support']);
});

test('every topic appears exactly once and none are lost', () => {
  const items = [];
  for (let i = 1; i <= 19; i++) items.push(topic('year1-block2', 'tt', 'Trauma', 's' + i, i + '. Section ' + i, 'Core learning'));
  items.push(topic('year1-block1', 'a', 'Anatomy', 'x', 'X', 'G'));
  const tree = T.buildTree(items);
  assert.equal(T.countTopics(tree[0]), 20);
  const ids = [];
  tree[0].blocks.forEach(b => b.courses.forEach(c => c.categories.forEach(k => k.items.forEach(i => ids.push(i.id)))));
  assert.equal(new Set(ids).size, 20);
});

test('generic Block II labels are replaced by guide-numbered parts of at most five topics', () => {
  const items = [];
  for (let i = 1; i <= 19; i++) items.push(topic('year1-block2', 'tt', 'Trauma', 's' + i, i + '. Section ' + i, 'Core learning'));
  const cats = T.buildTree(items)[0].blocks[0].courses[0].categories;
  assert.ok(cats.every(c => c.items.length <= T.MAX_PER_CATEGORY), 'category too large');
  assert.equal(cats[0].name, 'Sections 1 to 5');
  assert.ok(!cats.some(c => c.name === 'Core learning'));
});

test('small Block II courses use one category rather than a lonely nest', () => {
  const cats = T.buildTree([topic('year1-block2', 'n', 'NF II', 'a', '1. A', 'Core learning'), topic('year1-block2', 'n', 'NF II', 'b', '2. B', 'Core learning')])[0].blocks[0].courses[0].categories;
  assert.equal(cats.length, 1);
});

test('rendering is fully collapsed by default and opens only listed ids', () => {
  const tree = T.buildTree([topic('year1-block1', 'a', 'Anatomy', 't1', 'Cell', 'Foundations')]);
  const leaf = i => '<i>' + i.id + '</i>';
  const closed = T.renderTree(tree, { leaf });
  assert.equal((closed.match(/<details/g) || []).length, 4);
  assert.equal((closed.match(/ open/g) || []).length, 0);
  const open = T.renderTree(tree, { leaf, openSet: [tree[0].id] });
  assert.equal((open.match(/<details[^>]* open/g) || []).length, 1);
});

test('titles are HTML-escaped', () => {
  const tree = T.buildTree([topic('year1-block1', 'a', 'A <b>', 't1', 'x', 'G"><script>')]);
  const html = T.renderTree(tree, { leaf: () => '' });
  assert.ok(!html.includes('<script>'));
});

test('app wires the tree into Learn, Notes and Test and never persists open state across sign-ins', async () => {
  const app = await readFile(new URL('../public/app.js', import.meta.url), 'utf8');
  assert.ok(/sessionStorage\.getItem\(TREE_KEY/.test(app), 'tree state must be session scoped');
  assert.ok(!/LS\.set\(TREE_KEY|LS\.set\('st\.tree/.test(app), 'tree state must not use localStorage');
  const learn = app.slice(app.indexOf('function viewLearn'), app.indexOf('function viewTopic'));
  const notes = app.slice(app.indexOf('function viewNotes'), app.indexOf('function viewWrittenList'));
  const test_ = app.slice(app.indexOf('function viewTest'), app.indexOf('function viewNotes'));
  for (const [n, src] of [['Learn', learn], ['Notes', notes], ['Test', test_]]) assert.ok(/STTree\.renderTree/.test(src), n + ' must render the shared tree');
  assert.ok(/treeReset\(\);\s*LS\.set\(K\.lic/.test(app), 'sign-in must reset the tree');
  const html = await readFile(new URL('../public/index.html', import.meta.url), 'utf8');
  assert.ok(html.indexOf('/tree.js') > -1 && html.indexOf('/tree.js') < html.indexOf('/app.js'), 'tree.js must load before app.js');
  const sw = await readFile(new URL('../public/sw.js', import.meta.url), 'utf8');
  assert.ok(sw.includes('/tree.js'), 'service worker must cache tree.js');
});
