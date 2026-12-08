/* The course: units and lessons in booklet order. A lesson with a lesson file (HW.lessons[id]) is open;
 * the rest show as "coming soon" (with their teaching-site lesson card). The class calendar (js/calendar.js) plans every
 * lesson listed here, plus a unit test after each unit. Titles match the Math 15 booklets. */
(function (root) {
  'use strict';
  root.HW = root.HW || {};
  /* lessons that have a lesson page under lessons/ (examples + the teacher's class notes); the home page and the
   * lesson sidebar link to it as lessons/u1/l7/?class=<block> */
  root.HW.TEACHING = { base: 'lessons/',
    lessons: ['u1l0', 'u1l1', 'u1l2', 'u1l3', 'u1l4', 'u1l5', 'u1l6', 'u1l7', 'u1l8',
      'u2l1', 'u2l2', 'u2l3', 'u2l4', 'u2l5', 'u2l6', 'u2l7', 'u2l8', 'u2l9', 'u2l10',
      'u3l1', 'u3l2', 'u3l3', 'u3l4', 'u3l5', 'u3l6', 'u3l7',
      'u4l1', 'u4l2', 'u4l3', 'u4l4', 'u4l5', 'u4l6', 'u4l7', 'u4l8', 'u4l9', 'u4l10',
      'u5l1', 'u5l2', 'u5l3', 'u5l4', 'u5l5', 'u5l6', 'u5l7', 'u5l8', 'u5l9', 'u5l10', 'u5l11', 'u5l12',
      'u6l1', 'u6l2', 'u6l3', 'u6l4', 'u6l5', 'u6l6', 'u6l7', 'u6l8', 'u6l9', 'u6l10',
      'u7l1', 'u7l2', 'u7l3', 'u7l4', 'u7l5', 'u7l6', 'u7l7', 'u7l8', 'u7l9', 'u7l10',
      'u8l1', 'u8l2', 'u8l3', 'u8l4', 'u8l5', 'u8l6', 'u8l7', 'u8l8'] };
  root.HW.CATALOG = [
    { unit: 1, title: 'Number', outcomes: 'AN1 · AN2', lessons: [
      { id: 'u1l0', num: '0', title: 'Welcome to Math 15', intro: true }, // day one: the course introduction (no assignment)
      { id: 'u1l1', num: '1', title: 'Review: Integer Operations and Order of Operations' },
      { id: 'u1l2', num: '2', title: 'Review: Operations with Fractions and Decimals' },
      { id: 'u1l3', num: '3', title: 'Prime Factorization, GCF, and LCM' },
      { id: 'u1l4', num: '4', title: 'Classifying Numbers in the Real Number System' },
      { id: 'u1l5', num: '5', title: 'Perfect Squares, Perfect Cubes, and Estimating Roots' },
      { id: 'u1l6', num: '6', title: 'Simplifying Square Roots: Entire and Mixed Radicals' },
      { id: 'u1l7', num: '7', title: 'Simplifying Higher-Index Radicals' },
      { id: 'u1l8', num: '8', title: 'Unit Review: Number Sense' }] },
    { unit: 2, title: 'Exponents', outcomes: 'AN3', lessons: [
      { id: 'u2l1', num: '1', title: 'Powers, Exponent Vocabulary & the Product Law' },
      { id: 'u2l2', num: '2', title: 'The Quotient Law & Power of a Power' },
      { id: 'u2l3', num: '3', title: 'Power of a Product and Power of a Quotient' },
      { id: 'u2l4', num: '4', title: 'Combining Exponent Laws' },
      { id: 'u2l5', num: '5', title: 'Zero Exponents' },
      { id: 'u2l6', num: '6', title: 'Negative Exponents' },
      { id: 'u2l7', num: '7', title: 'Combining Zero, Negative and Positive Exponents' },
      { id: 'u2l8', num: '8', title: 'Scientific Notation' },
      { id: 'u2l9', num: '9', title: 'Rational Exponents and Radical Form' },
      { id: 'u2l10', num: '10', title: 'Unit Review: Exponents' }] },
    { unit: 3, title: 'Polynomial Operations', outcomes: 'AN4', lessons: [
      { id: 'u3l1', num: '1', title: 'Like Terms, and Adding/Subtracting Polynomials' },
      { id: 'u3l2', num: '2', title: 'Multiplying a Monomial by a Polynomial' },
      { id: 'u3l3', num: '3', title: 'Multiplying Two Binomials' },
      { id: 'u3l4', num: '4', title: 'Special Products: Difference of Squares & Perfect Squares' },
      { id: 'u3l5', num: '5', title: 'Multiplying a Binomial by a Trinomial' },
      { id: 'u3l6', num: '6', title: 'Applying Polynomial Products to Area, Volume, and Equations' },
      { id: 'u3l7', num: '7', title: 'Unit Review: Polynomial Operations' }] },
    { unit: 4, title: 'Factoring Polynomial Expressions', outcomes: 'AN5', lessons: [
      { id: 'u4l1', num: '1', title: 'Multiplying and Factoring: The Reverse Relationship' },
      { id: 'u4l2', num: '2', title: 'Common Factors: Finding and Removing the GCF' },
      { id: 'u4l3', num: '3', title: 'Factoring Trinomials x² + bx + c, Part 1: c Positive' },
      { id: 'u4l4', num: '4', title: 'Factoring Trinomials x² + bx + c, Part 2: c Negative' },
      { id: 'u4l5', num: '5', title: 'Factoring the Difference of Squares' },
      { id: 'u4l6', num: '6', title: 'Factoring Perfect Square Trinomials' },
      { id: 'u4l7', num: '7', title: 'Factoring ax² + bx + c (where a ≠ 1)' },
      { id: 'u4l8', num: '8', title: 'Choosing a Factoring Strategy' },
      { id: 'u4l9', num: '9', title: 'Solving Polynomial Equations by Factoring' },
      { id: 'u4l10', num: '10', title: 'Unit Review: Factoring' }] },
    { unit: 5, title: 'Relations and Functions', outcomes: 'RF1 · RF2 · RF4 · RF5 · RF8', lessons: [
      { id: 'u5l1', num: '1', title: 'The Cartesian Plane and Plotting Points' },
      { id: 'u5l2', num: '2', title: 'Growing Patterns and Types of Variables' },
      { id: 'u5l3', num: '3', title: 'Describing Relationships Between Two Quantities' },
      { id: 'u5l4', num: '4', title: 'Where Graphs Meet the Axes: x- and y-Intercepts' },
      { id: 'u5l5', num: '5', title: 'Domain and Range of a Relation, Part 1: Reading From a Graph' },
      { id: 'u5l6', num: '6', title: 'Domain and Range of a Relation, Part 2' },
      { id: 'u5l7', num: '7', title: 'Using Technology to Graph and Explore Relations' },
      { id: 'u5l8', num: '8', title: 'Introducing Functions: The Vertical Line Test' },
      { id: 'u5l9', num: '9', title: 'Function Notation: Evaluating and Interpreting f(x)' },
      { id: 'u5l10', num: '10', title: 'Function Notation: Graphs, Conversions, and Real-World Models' },
      { id: 'u5l11', num: '11', title: 'Interpreting and Sketching Real-World Graphs' },
      { id: 'u5l12', num: '12', title: 'Unit Review: Relations and Functions' }] },
    { unit: 6, title: 'Characteristics of Linear Relations', outcomes: 'RF3', lessons: [
      { id: 'u6l1', num: '1', title: 'Review: The Pythagorean Theorem' },
      { id: 'u6l2', num: '2', title: 'Measuring the Length of a Line Segment' },
      { id: 'u6l3', num: '3', title: 'Measuring the Length of a Line Segment: Diagonal Segments and the Distance Formula' },
      { id: 'u6l4', num: '4', title: 'The Midpoint Formula' },
      { id: 'u6l5', num: '5', title: 'Applications: Distance, Midpoint, and Finding a Missing Endpoint' },
      { id: 'u6l6', num: '6', title: 'Rise Over Run: The Slope of a Line Segment' },
      { id: 'u6l7', num: '7', title: 'Types of Slope: Positive, Negative, Zero, and Undefined' },
      { id: 'u6l8', num: '8', title: 'Determining Collinearity Using Slope' },
      { id: 'u6l9', num: '9', title: 'Parallel and Perpendicular Lines' },
      { id: 'u6l10', num: '10', title: 'Unit Review: Coordinate Geometry' }] },
    { unit: 7, title: 'Equations of Linear Relations', outcomes: 'RF3 · RF4 · RF5 · RF6 · RF7', lessons: [
      { id: 'u7l1', num: '1', title: 'Review: Graphing Linear Equations from a Table of Values' },
      { id: 'u7l2', num: '2', title: 'Slope–Intercept Form: y = mx + b' },
      { id: 'u7l3', num: '3', title: 'Graphing a Line Using Slope–Intercept Form' },
      { id: 'u7l4', num: '4', title: 'Writing the Equation of a Line Given Slope and y-Intercept' },
      { id: 'u7l5', num: '5', title: 'Writing the Equation of a Line Given Slope and a Point' },
      { id: 'u7l6', num: '6', title: 'Writing the Equation of a Line Given Two Points' },
      { id: 'u7l7', num: '7', title: 'The General Form of a Linear Equation' },
      { id: 'u7l8', num: '8', title: 'Graphing Horizontal Lines, Vertical Lines, and Any Form' },
      { id: 'u7l9', num: '9', title: 'Slope in Context: Interpreting Rates of Change' },
      { id: 'u7l10', num: '10', title: 'Unit Review: Equations of Lines' }] },
    { unit: 8, title: 'Systems of Linear Equations', outcomes: 'RF9', lessons: [
      { id: 'u8l1', num: '1', title: 'What Is a System of Linear Equations? Solving by Graphing' },
      { id: 'u8l2', num: '2', title: 'Classifying Systems: One Solution, No Solution, or Infinite Solutions' },
      { id: 'u8l3', num: '3', title: 'Solving Systems by Substitution, Part 1: When a Variable Is Already Isolated' },
      { id: 'u8l4', num: '4', title: 'Solving Systems by Substitution, Part 2: Isolating a Variable First' },
      { id: 'u8l5', num: '5', title: 'Solving Systems by Elimination, Part 1: When Coefficients Already Match' },
      { id: 'u8l6', num: '6', title: 'Solving Systems by Elimination, Part 2: Multiplying First' },
      { id: 'u8l7', num: '7', title: 'Solving Word Problems with Systems of Equations' },
      { id: 'u8l8', num: '8', title: 'Unit Review: Systems of Linear Equations' }] }
  ];
  /* ---- Next semester's Unit 5 (Ryan, 2026-12-04) ----
   * From Jan 20, 2027, Unit 5 has 10 lessons: 5.5 and 5.6 merged into one lesson (id u5l56, "5.5 Domain and Range"),
   * Lesson 5.7 (technology / graphing-calculator windows) dropped, and 5.8–5.12 shown as 5.6–5.10. Lesson ids do not
   * change (u5l8 is still u5l8; only the number shown changes), so saved work, calendars and the ledger stay linked.
   * Semester-1 work in u5l5 / u5l6 / u5l7 stays saved; those lessons just aren't listed any more.
   * Preview before the date: open any page with ?u5next=1 (remembered on that device); ?u5next=0 turns the preview off.
   * HW.U5NEXT is true when the new Unit 5 is showing; HW.RENUM[id] is the number shown for a renumbered lesson
   * (HW.defineLesson / defineExit / the teaching pages use it). */
  var U5_FROM = '2027-01-20';
  function u5next() {
    var d = new Date(), today = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    if (today >= U5_FROM) return true;
    try {
      var m = /[?&]u5next=([01])/.exec(root.location ? root.location.search : '');
      if (m) { if (m[1] === '1') root.localStorage.setItem('hw:u5next', '1'); else root.localStorage.removeItem('hw:u5next'); }
      return root.localStorage.getItem('hw:u5next') === '1';
    } catch (e) { return false; }
  }
  root.HW.U5NEXT = u5next();
  root.HW.U5NEXT_FROM = U5_FROM;
  root.HW.RENUM = { u5l56: '5' }; // the merged lesson is always "5.5"
  if (root.HW.U5NEXT) {
    var U5 = root.HW.CATALOG.filter(function (u) { return u.unit === 5; })[0], gone = { u5l5: 1, u5l6: 1, u5l7: 1 }, out = [];
    U5.lessons.forEach(function (c) {
      if (c.id === 'u5l5') out.push({ id: 'u5l56', num: '5', title: 'Domain and Range of a Relation' });
      if (gone[c.id]) return;
      var n = Number(c.num); if (n >= 8) { c.num = String(n - 2); root.HW.RENUM[c.id] = c.num; }
      out.push(c);
    });
    U5.lessons = out;
    var T = root.HW.TEACHING.lessons, i5 = T.indexOf('u5l5');
    root.HW.TEACHING.lessons = T.slice(0, i5).concat(['u5l56'], T.slice(i5).filter(function (k) { return !gone[k]; }));
  }
  /* a colour for each unit (class calendar, unit headings): neighbouring units contrast, so a unit change is easy to see.
     HW.unitStyle(u) gives CSS variables: --uc (the colour), --ucl (pale tint), --ucs (soft border), --ucd (dark text),
     --uct (solid fill for white text, e.g. a unit test day). */
  var UC = { 1: '#2563eb', 2: '#ea580c', 3: '#7c3aed', 4: '#16a34a', 5: '#db2777', 6: '#0d9488', 7: '#ca8a04', 8: '#4f46e5', 9: '#dc2626', 10: '#8b5e34' };
  function mix(a, b, t) { var x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16), out = '#'; [16, 8, 0].forEach(function (s) { var v = Math.round(((x >> s) & 255) * (1 - t) + ((y >> s) & 255) * t); out += ('0' + v.toString(16)).slice(-2); }); return out; }
  root.HW.UNIT_COLORS = UC;
  root.HW.unitColor = function (u) { var c = UC[u] || '#24508f'; return { c: c, light: mix(c, '#ffffff', 0.87), soft: mix(c, '#ffffff', 0.55), dark: mix(c, '#000000', 0.38), solid: mix(c, '#000000', 0.12) }; };
  root.HW.unitStyle = function (u) { var x = root.HW.unitColor(u); return '--uc:' + x.c + ';--ucl:' + x.light + ';--ucs:' + x.soft + ';--ucd:' + x.dark + ';--uct:' + x.solid; };
  root.HW.OUTCOMES = {
    AN1: 'Factors of whole numbers: prime factors, GCF, LCM, square roots and cube roots',
    AN2: 'Irrational numbers: representing, identifying and simplifying; ordering real numbers',
    AN3: 'Powers with integral and rational exponents',
    AN4: 'Multiplication of polynomial expressions',
    AN5: 'Common factors and trinomial factoring',
    RF1: 'Interpreting and explaining relations', RF2: 'Relations and functions', RF3: 'Slope', RF4: 'Linear relations',
    RF5: 'Characteristics of linear relations', RF6: 'Forms of linear equations', RF7: 'Equations of linear relations',
    RF8: 'Function notation', RF9: 'Systems of linear equations', M1: 'SI and imperial measurement', M2: 'Converting units',
    M3: 'Surface area and volume', M4: 'Trigonometry', EXT: 'Extension (not part of a unit level)',
    REV: 'Grade 9 review (not part of a unit level)'
  };
  /* outcomes that never count toward a level, a badge or a unit grade: extension topics, and Math 15's Grade 9 review
     lessons (Unit 1 Lessons 1–2: integers, fractions and decimals; Ryan's exit-slip tags give them no outcome) */
  root.HW.NO_LEVEL = { EXT: 1, REV: 1 };
})(window);

// PowerSchool combines RF1, RF2 and RF8 into one Math 15 outcome (Ryan, 2026-12-08): the Teacher Ledger's PowerSchool tab
// adds files that average them (teacher/reports.js). name is the assignment name's start, e.g. "RF1/RF2/RF8 HW".
HW.PS_COMBINE = [{ name: 'RF1/RF2/RF8', outcomes: ['RF1', 'RF2', 'RF8'] }];
