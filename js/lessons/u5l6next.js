/* Math 15 · Unit 5 · Lesson 5 (next semester) — Domain and Range of a Relation (RF2)
 * Ryan (2026-12-04): Lessons 5.5 and 5.6 become one lesson, Lesson 5.7 is dropped, and the merged assignment has about
 * 15 core questions; every other question from both assignments and both Extra Practice sets moves into the merged Extra
 * Practice, so nothing is lost. Shown from Jan 20, 2027 (or with ?u5next=1): see HW.U5NEXT in js/catalog.js.
 * New lesson id 'u5l56' (its number is shown as 5), so semester-1 work in u5l5 / u5l6 is never mixed into it.
 * The questions are the 5.5 and 5.6 generators themselves (js/lessons/u5l5.js and u5l6.js must load first; this file is named u5l6next.js so it also sorts after them), renumbered:
 *   Part A (graphs, from 5.5)            1 ← 5.5 Q1, 2 ← Q2, 3 ← Q3, 4 ← Q5, 5 ← Q7
 *   Part B (ordered pairs and tables)    6 ← 5.6 Q2, 7 ← Q3, 8 ← Q4
 *   Part C (inequalities, set notation)  9 ← 5.6 Q6, 10 ← Q8, 11 ← Q10, 12 ← Q14
 *   Part D (real situations, concepts)   13 ← 5.5 Q9, 14 ← 5.6 Q11, 15 ← 5.6 Q12
 * Extra Practice: E1–E7 ← 5.5 Q4, 6, 8, 10, 11, 12, 13 · E8–E13 ← 5.6 Q1, 5, 7, 9, 13, 15 ·
 *   E14–E31 ← 5.5 Extra Practice 1–18 · E32–E51 ← 5.6 Extra Practice 1–20 (their parts relettered B–I, as in the booklet).
 * The merged booklet lesson (u5_L05 in the Semester 2 copy of the Unit 5 booklet) has the same numbering. */
(function (root) {
  'use strict';
  var HW = root.HW, A = HW.lessons.u5l5, B = HW.lessons.u5l6;
  if (!A || !B) throw new Error('u5l56: load js/lessons/u5l5.js and u5l6.js first');
  function find(L, num, extra) {
    var q = (extra ? L.extra : L.questions).filter(function (x) { return String(x.num) === String(num); })[0];
    if (!q) throw new Error('u5l56: ' + L.id + (extra ? ' extra ' : ' Q') + num + ' not found');
    return q;
  }
  /* text in the 5.5 / 5.6 questions that names an old lesson or question number, in the merged numbering */
  var FIX = { u5l5: [['In this extra practice (a step beyond Lesson 5; Lesson 6 explains it further), write', 'In this extra practice, write'],
      ['(as in Question 10)', '(as in Extra 23)'], ['flat pieces (Question 10)', 'flat pieces (Extra 23)']],
    u5l6: [['like the graphs from Lesson 5', 'like the graphs in Part A']] };
  function fixText(x, rules, depth) {
    if (typeof x === 'string') { rules.forEach(function (r) { x = x.split(r[0]).join(r[1]); }); return x; }
    if (!x || typeof x !== 'object' || depth > 7) return x;
    Object.keys(x).forEach(function (k) { var v = x[k]; if (typeof v === 'string' || (v && typeof v === 'object' && (Array.isArray(v) || Object.prototype.toString.call(v) === '[object Object]'))) x[k] = fixText(v, rules, depth + 1); });
    return x;
  }
  /* a copy of question q numbered n; part ids follow the new number ('5a-type' style suffixes kept) */
  function renum(q, n, extra, section) {
    var old = String(q.num), out = {};
    Object.keys(q).forEach(function (k) { if (k !== 'parts' && k !== 'sectionLabel' && k !== 'section') out[k] = q[k]; });
    out.num = String(n); if (section) out.section = section;
    var rules = FIX[A.questions.indexOf(q) >= 0 || A.extra.indexOf(q) >= 0 ? 'u5l5' : 'u5l6'];
    if (typeof out.stem === 'string') out.stem = fixText(out.stem, rules, 0);
    else if (typeof out.stem === 'function') { var st = out.stem; out.stem = function () { return fixText(st.apply(this, arguments), rules, 0); }; }
    out.parts = q.parts.map(function (p) {
      var c = {}; Object.keys(p).forEach(function (k) { c[k] = p[k]; });
      if (typeof p.make === 'function') c.make = function () {
        var o = fixText(p.make.apply(this, arguments), rules, 0), ck = o && o.check;
        if (typeof ck === 'function') o.check = function () { return fixText(ck.apply(this, arguments), rules, 0); };
        return o;
      };
      var id = String(p.id).replace(/^e/, ''), tail = id.indexOf(old) === 0 && !/^\d/.test(id.slice(old.length)) ? id.slice(old.length) : '-' + id;
      c.id = (extra ? 'e' : '') + n + tail;
      return c;
    });
    return out;
  }
  var CORE = [
    [A, 1, 'Part A — Domain and range from a graph'], [A, 2], [A, 3], [A, 5], [A, 7],
    [B, 2, 'Part B — Ordered pairs and tables'], [B, 3], [B, 4],
    [B, 6, 'Part C — Inequalities and set notation'], [B, 8], [B, 10], [B, 14],
    [A, 9, 'Part D — Real situations and concepts'], [B, 11], [B, 12]];
  var EXTRA = [
    [A, 4, false, 'Extra practice A — More from the lesson'], [A, 6, false], [A, 8, false], [A, 10, false], [A, 11, false], [A, 12, false], [A, 13, false],
    [B, 1, false], [B, 5, false], [B, 7, false], [B, 9, false], [B, 13, false], [B, 15, false]];
  /* the two old Extra Practice sets keep their part names, lettered on from B (as in the booklet: Parts B–I) */
  var letter = 1;
  function part(q) { return q.section ? String(q.section).replace(/^Extra Practice [A-Z]\b/, 'Extra practice ' + 'ABCDEFGHIJKL'.charAt(letter++)) : null; }
  A.extra.forEach(function (q) { EXTRA.push([A, q.num, true, part(q)]); });
  B.extra.forEach(function (q) { EXTRA.push([B, q.num, true, part(q)]); });

  HW.defineLesson({
    id: 'u5l56', unit: 5, num: '5', title: 'Domain and Range of a Relation', outcome: 'RF2',
    blurb: 'Domain and range from graphs, ordered pairs and tables; inequalities, rays, “all real numbers” and set notation; real situations.',
    questions: CORE.map(function (c, i) { return renum(find(c[0], c[1], false), i + 1, false, c[2]); }),
    extra: EXTRA.map(function (c, i) { return renum(find(c[0], c[1], c[2]), i + 1, true, c[3]); })
  });
})(window);
