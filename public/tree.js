'use strict';
/*
 * Sister Tutor curriculum tree.
 *
 * One shared structure drives Learn, Notes and Test so all three tabs collapse the same way:
 *
 *   Year  >  Block  >  Course  >  Category  >  Topic
 *
 * Pure functions only (no DOM, no storage), so the same code is unit-tested in Node and used in the browser.
 * Every level is a native <details> element. The default is ALL COLLAPSED on every fresh sign-in.
 * Open state lives in sessionStorage only, so it survives navigating into a topic and back,
 * but is forgotten when the learner closes the app and signs in again.
 */
(function (root) {
  var YEAR_LABELS = { 'year1-block1': 'Year I', 'year1-block2': 'Year I' };
  var BLOCK_LABELS = { 'year1-block1': 'Block I', 'year1-block2': 'Block II' };
  // Block II learning-draft sections carry generic, cross-course group labels such as "Core learning".
  // Those are useless as categories (79 sections share one label), so Block II is instead grouped by the
  // Teaching Guide's own numbered order, in short parts a learner can scan.
  var GENERIC_GROUPS = {
    'Core learning': 1, 'Foundations and key concepts': 1, 'Assessment and recognition': 1,
    'Nursing care and support': 1, 'Communication, rights and professional care': 1,
    'Community and professional practice': 1, 'Prevention and health promotion': 1
  };
  var MAX_PER_CATEGORY = 5;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function leadingNumber(title) {
    var m = /^\s*(\d+)\s*[.)]/.exec(String(title || ''));
    return m ? Number(m[1]) : null;
  }

  // Split an ordered list of topics into "Part" categories of at most MAX_PER_CATEGORY, labelled by the
  // guide's own section numbers when available ("Sections 1 to 5").
  function chunkIntoParts(items) {
    if (items.length <= MAX_PER_CATEGORY) {
      return [{ name: items.length === 1 ? 'Course content' : 'Course content', items: items }];
    }
    var parts = [], size = Math.ceil(items.length / Math.ceil(items.length / MAX_PER_CATEGORY));
    for (var i = 0; i < items.length; i += size) {
      var slice = items.slice(i, i + size);
      var a = leadingNumber(slice[0].title), b = leadingNumber(slice[slice.length - 1].title);
      var label = (a != null && b != null)
        ? (a === b ? 'Section ' + a : 'Sections ' + a + ' to ' + b)
        : 'Part ' + (parts.length + 1);
      parts.push({ name: label, items: slice });
    }
    return parts;
  }

  function categoriesFor(courseItems, blockId) {
    // Block I has meaningful curated groups already. Use them as-is, in first-seen order.
    var hasSpecific = courseItems.some(function (t) { return t.group && !GENERIC_GROUPS[t.group]; });
    if (blockId === 'year1-block1' || hasSpecific) {
      var order = [], map = {};
      courseItems.forEach(function (t) {
        var g = t.group || 'Topics';
        if (!map[g]) { map[g] = { name: g, items: [] }; order.push(g); }
        map[g].items.push(t);
      });
      return order.map(function (g) { return map[g]; });
    }
    return chunkIntoParts(courseItems);
  }

  // topics: array of { id, title, course, courseId, blockId, blockTitle, group, ... } in curriculum order.
  function buildTree(topics) {
    var years = [], yearMap = {};
    topics.forEach(function (t) {
      var yLabel = YEAR_LABELS[t.blockId] || 'Year I';
      var y = yearMap[yLabel];
      if (!y) { y = yearMap[yLabel] = { id: 'y:' + yLabel, label: yLabel, blocks: [], blockMap: {} }; years.push(y); }
      var b = y.blockMap[t.blockId];
      if (!b) {
        b = y.blockMap[t.blockId] = { id: 'b:' + t.blockId, blockId: t.blockId, label: BLOCK_LABELS[t.blockId] || t.blockTitle, courses: [], courseMap: {} };
        y.blocks.push(b);
      }
      var c = b.courseMap[t.courseId];
      if (!c) { c = b.courseMap[t.courseId] = { id: 'c:' + t.blockId + ':' + t.courseId, courseId: t.courseId, label: t.course, items: [] }; b.courses.push(c); }
      c.items.push(t);
    });
    years.forEach(function (y) {
      y.blocks.forEach(function (b) {
        b.courses.forEach(function (c) {
          c.categories = categoriesFor(c.items, b.blockId).map(function (cat, i) {
            cat.id = c.id + ':k' + i; return cat;
          });
          delete c.items;
        });
        delete b.courseMap;
        b.courses.sort(function (a, z) { return 0; }); // keep curriculum order
      });
      delete y.blockMap;
    });
    return years;
  }

  function countTopics(node) {
    if (node.categories) return node.categories.reduce(function (n, k) { return n + k.items.length; }, 0);
    if (node.courses) return node.courses.reduce(function (n, c) { return n + countTopics(c); }, 0);
    if (node.blocks) return node.blocks.reduce(function (n, b) { return n + countTopics(b); }, 0);
    return 0;
  }

  // Sum learner progress across every topic under a node, so course and category headers
  // can show "12 of 26 answered" rather than only a topic count.
  function sumProgress(node, get) {
    if (node.items) {
      return node.items.reduce(function (a, t) {
        var p = get(t.id) || {};
        return { done: a.done + (p.done || 0), total: a.total + (p.total || 0) };
      }, { done: 0, total: 0 });
    }
    var kids = node.categories || node.courses || node.blocks || [];
    return kids.reduce(function (a, k) {
      var p = sumProgress(k, get);
      return { done: a.done + p.done, total: a.total + p.total };
    }, { done: 0, total: 0 });
  }

  // Open state: a plain array of node ids kept in sessionStorage by the caller.
  function details(level, id, title, meta, inner, openSet) {
    var open = openSet && openSet.indexOf(id) >= 0 ? ' open' : '';
    return '<details class="tr tr-' + level + '" data-nid="' + esc(id) + '"' + open + '><summary>' +
      '<span class="tr-t">' + esc(title) + '</span>' +
      (meta ? '<span class="tr-m">' + esc(meta) + '</span>' : '') +
      '<span class="tr-c" aria-hidden="true">&rsaquo;</span></summary>' +
      '<div class="tr-b">' + inner + '</div></details>';
  }

  /**
   * renderTree(tree, opts)
   *   opts.openSet    array of node ids currently open (default: none, i.e. fully collapsed)
   *   opts.leaf(item, ctx)  returns the HTML for one topic row
   *   opts.meta(node, level)  optional short meta string for a group header (e.g. "12 topics")
   */
  function renderTree(tree, opts) {
    opts = opts || {};
    var openSet = opts.openSet || [];
    var meta = opts.meta;
    if (!meta) {
      meta = function (node) {
        if (!opts.progress) return countTopics(node) + ' topics';
        var p = sumProgress(node, opts.progress);
        if (!p.total) return countTopics(node) + ' topics';
        return p.done + ' of ' + p.total + ' answered';
      };
    }
    return tree.map(function (y) {
      var inner = y.blocks.map(function (b) {
        var courses = b.courses.map(function (c) {
          var cats = c.categories.map(function (k) {
            var rows = k.items.map(function (it) { return opts.leaf(it, { course: c, category: k, block: b, year: y }); }).join('');
            return details('cat', k.id, k.name, meta(k, 'cat'), '<div class="list">' + rows + '</div>', openSet);
          }).join('');
          return details('course', c.id, c.label, meta(c, 'course'), cats, openSet);
        }).join('');
        return details('block', b.id, b.label, meta(b, 'block'), courses, openSet);
      }).join('');
      return details('year', y.id, y.label, meta(y, 'year'), inner, openSet);
    }).join('');
  }

  var api = { buildTree: buildTree, renderTree: renderTree, countTopics: countTopics, sumProgress: sumProgress, chunkIntoParts: chunkIntoParts, categoriesFor: categoriesFor, MAX_PER_CATEGORY: MAX_PER_CATEGORY };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.STTree = api;
})(typeof window !== 'undefined' ? window : globalThis);
