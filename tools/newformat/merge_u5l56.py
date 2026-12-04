#!/usr/bin/env python3
"""Build next semester's merged Lesson 5.5 teaching page (lessons/u5/l56/index.html) from the LIVE 5.5 and 5.6 pages.

Ryan (2026-12-04): Lessons 5.5 and 5.6 become one lesson ("5.5 Domain and Range of a Relation") and 5.7 is dropped,
from Jan 20, 2027 (js/catalog.js HW.U5NEXT). Re-run this after changing either page:  python3 tools/newformat/merge_u5l56.py

Layout (Class view keeps what the two pages keep; Full notes keeps everything):
  warm-up: 5.5's "The Shadow" · title card (new) ·
  1–4 from 5.5 (domain, range, discrete vs continuous + Shadow Maker, curves that bend; Examples 1–4) ·
  5–7 from 5.6 (ordered pairs, tables, set notation / a list or an inequality; Examples 5–7) ·
  practice break "Assignment 5 · Questions 1–12" · Stand Up Break (5.5's) ·
  8 real situations: 5.5's everyday graphs (Example 8, the toy rocket) and 5.6's "a real situation can limit the domain"
  (Example 9, Deshawn) · Full notes only: 5.6's "Combining skills" + its Example 4 (three forms), 5.5's "Putting it
  together", both old warm-ups (Shadow Shapes, The Vending Machine) · summary (Questions 13–15; next: 5.6 Functions).
Both pages' scripts run on it: 5.6's ink areas get a 'b' prefix, and every figure is tagged data-fig-of="u5l5" or
"u5l6" so each script draws only its own (both pages have figures named e3b and e5)."""
import re, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
L5 = (ROOT / 'lessons/u5/l5/index.html').read_text()
L6 = (ROOT / 'lessons/u5/l6/index.html').read_text()
OUT = ROOT / 'lessons/u5/l56/index.html'


def sections(html):
    """{data-ink: section html} for every <section …>…</section> (sections are not nested)"""
    out = {}
    for m in re.finditer(r'<section\b[^>]*>.*?</section>', html, re.S):
        ink = re.search(r'data-ink="([^"]+)"', m.group(0)).group(1)
        out[ink] = m.group(0)
    return out


A, B = sections(L5), sections(L6)


def tag_figs(s, who):
    return re.sub(r'data-fig="', 'data-fig-of="%s" data-fig="' % who, s)


def from6(s):
    """a 5.6 section on the merged page: its own ink id and figures"""
    s = re.sub(r'data-ink="([^"]+)"', lambda m: 'data-ink="b%s"' % m.group(1), s, count=1)
    return tag_figs(s, 'u5l6')


def renum_sec(s, old, new):
    s = s.replace('<span class="badge">%d</span>' % old, '<span class="badge">%d</span>' % new)
    return re.sub(r'data-section="%d\.' % old, 'data-section="%d.' % new, s)


def renum_ex(s, old, new):
    s = s.replace('data-section="Example %d"' % old, 'data-section="Example %d"' % new)
    return s.replace('<span class="ex-tag">Example %d</span>' % old, '<span class="ex-tag">Example %d</span>' % new)


def extra(s):
    return s if 'data-extra' in s[:60] else s.replace('<section ', '<section data-extra ', 1)


head = L5[:L5.index('<main')]
head = re.sub(r'<title>[^<]*</title>', '<title>Domain and Range · Math 15 5.5</title>', head)
head = re.sub(r'<meta name="description" content="[^"]*">',
              '<meta name="description" content="Math 15 Unit 5 Lesson 5: the domain and range of a relation from a graph, from ordered pairs and from a table; '
              'discrete dots versus continuous lines, set notation, inequalities for graphs that go on forever, and real situations. Write on it with an Apple Pencil.">', head)
head = head.replace('<link rel="stylesheet" href="../../css/lessons/u5l5.css">',
                    '<link rel="stylesheet" href="../../css/lessons/u5l5.css">\n<link rel="stylesheet" href="../../css/lessons/u5l6.css">')

hero = '''<section class="card hero" data-ink="hero" data-section="Start">
  <div class="kicker">Math 15 · Unit 5 Relations and Functions · Lesson 5</div>
  <h1>Domain and Range of a Relation</h1>
  <p class="lede">Shine a light on a graph and it casts two shadows: one on the <b>floor</b> (the <span class="tex">x</span>-axis) and one on the <b>wall</b> (the <span class="tex">y</span>-axis). The <b>domain</b> is how far the graph reaches from left to right; the <b>range</b> is how far it reaches from bottom to top. Then we read the same two things from <b>ordered pairs</b> and <b>tables</b>, and write them in <b>set notation</b>.</p>
  <div class="goals">
    <div class="goals-h">I can…</div>
    <ul>
      <li>read the <b>domain</b> (every <span class="tex">x</span>-value, leftmost to rightmost) and the <b>range</b> (every <span class="tex">y</span>-value, lowest to highest) of a graph, scanning the <b>whole</b> graph</li>
      <li>tell a <b>discrete</b> graph (separate dots: a list) from a <b>continuous</b> graph (unbroken: “from … to …”)</li>
      <li>list the domain and range of <b>ordered pairs</b> and <b>tables of values</b>, writing each value once</li>
      <li>write a domain or range in <b>set notation</b>, like <span class="tex">R=\\{1,\\ 5,\\ 8\\}</span>, or as an <b>inequality</b>, like <span class="tex">y\\ge 0</span>, when the values go on forever</li>
      <li>keep only the values that make sense in a <b>real situation</b></li>
    </ul>
  </div>
  <div class="outcome"><b>RF2</b> Demonstrate an understanding of relations and functions.</div>
</section>'''

practice = '''<section class="card practice" data-ink="p1" data-section="Practice: Questions 1–12">
  <div class="pr-k">Your turn</div>
  <h2>Assignment 5 · Questions 1–12</h2>
  <p class="pr-t">Domain and range from graphs, ordered pairs and tables, in set notation or as an inequality.</p>
  <div class="pr-chips n3"><span><b>1–5</b>From a graph</span><span><b>6–8</b>Ordered pairs and tables</span><span><b>9–12</b>Set notation and inequalities</span></div>
  <div class="pr-foot"><span>We carry on when most of the class has reached Question 8.</span><a class="pill" href="../../../#/lesson/u5l56">Open the Practice site</a></div>
</section>'''

summary = '''<section class="card summary" data-ink="sum" data-section="Summary">
  <div class="sec-h"><span class="badge">✓</span><h2>Key ideas</h2></div>
  <div class="sum-grid">
    <div><b>Domain</b> = the inputs, the <span class="tex">x</span>-values: the <b>floor shadow</b> of a graph, the first numbers of ordered pairs, the top row of a table. <b>Range</b> = the outputs, the <span class="tex">y</span>-values: the <b>wall shadow</b>, the second numbers, the bottom row.</div>
    <div><b>Discrete</b> (separate dots, pairs, tables): a <b>list</b>, each value once, like <span class="tex">D=\\{-4,\\ -2,\\ 0,\\ 3\\}</span>. <b>Continuous</b> (unbroken): “<b>from</b> … <b>to</b> …”, like <span class="tex">-3\\le x\\le 4</span>.</div>
    <div><b>Scan the whole graph.</b> The highest or lowest point can be a peak or a dip in the middle. <b>Can’t list it?</b> An arrow means it goes on forever: use an inequality, like <span class="tex">x\\ge 0</span>, or “all real numbers”.</div>
    <div><b>Real situations:</b> keep only values that make sense. Time can’t be negative (the rocket: <span class="tex">0\\le t\\le 6</span>), and Deshawn’s <span class="tex">h</span> can’t be more than <span class="tex">10</span>.</div>
  </div>
  <a class="assign" href="../../../#/lesson/u5l56">
    <div><div class="kicker">Your turn</div><b>Assignment 5 · Questions 13–15</b><div class="muted">Practice on the Math 15 Practice site</div></div><span class="arrow">→</span>
  </a>
  <a class="assign next-l" href="../l8/">
    <div><div class="kicker">Next lesson</div><b>Lesson 6 — Introducing Functions: The Vertical Line Test</b><div class="muted">When each input has exactly one output, and how to see it on a graph</div></div><span class="arrow">→</span>
  </a>
  <div class="space" id="sum-space" style="min-height:120px"></div>
</section>'''

P = []
add = lambda c, s: P.append('<!-- ================= %s ================= -->\n%s\n' % (c, s))
add('warm-up: one clear question, first thing on the screen', A['warmq'])
add('title', hero)
for k in ['s1', 'ex1', 's2', 'ex2', 's3', 's3b', 'ex3', 's4', 'ex4']:
    add('from 5.5: ' + k, tag_figs(A[k], 'u5l5'))
add('from 5.6 §2: ordered pairs', renum_sec(from6(B['s2']), 2, 5))
add('from 5.6: the vending machine (Full notes)',
    renum_sec(from6(B['s2b']), 2, 5).replace('The warm-up machine is a relation', 'The vending machine is a relation'))
add('from 5.6 Example 1', renum_ex(from6(B['ex1']), 1, 5))
add('from 5.6 §3: tables', renum_sec(from6(B['s3']), 3, 6))
add('from 5.6 Example 2', renum_ex(from6(B['ex2']), 2, 6))
add('from 5.6 §4: set notation', renum_sec(from6(B['s4']), 4, 7))
add('from 5.6 §4: a list or an inequality', renum_sec(from6(B['s4b']), 4, 7))
add('from 5.6 Example 3', renum_ex(from6(B['ex3']), 3, 7))
add('practice break (one per lesson at most)', practice)
add('stand up break', A['standup'])
add('from 5.5 §5: everyday graphs', renum_sec(tag_figs(A['s5'], 'u5l5'), 5, 8))
add('from 5.5 Example 5', renum_ex(tag_figs(A['ex5'], 'u5l5'), 5, 8))
add('from 5.6 §5: a real situation can limit the domain', renum_sec(from6(B['s5b']), 5, 8))
add('from 5.6 Example 5', renum_ex(from6(B['ex5']), 5, 9))
comb = renum_sec(extra(from6(B['s5'])), 5, 8).replace('data-section="8. Combining Skills"', 'data-section="Extra: Combining Skills"')
add('from 5.6 §5: combining skills (Full notes)', comb)
ex4 = extra(from6(B['ex4'])).replace('data-section="Example 4"', 'data-section="Extra example"').replace('<span class="ex-tag">Example 4</span>', '<span class="ex-tag">Extra example</span>')
add('from 5.6 Example 4 (Full notes)', ex4)
add('from 5.5: putting it together (Full notes)', renum_sec(tag_figs(A['s5b'], 'u5l5'), 5, 8))
add('old 5.5 warm-up (Full notes)', tag_figs(A['warm'], 'u5l5'))
add('old 5.6 warm-up (Full notes)', from6(B['warm']).replace('id="wu"', 'id="wu2"'))
add('summary', summary)

tail = '''</main>

<script type="module">
  import { boot } from '../../js/ui.js';
  import '../../js/lessons/u5l5.js';
  import '../../js/lessons/u5l6.js';
  import { views } from '../../js/views.js';
  boot({ key: 'u5l56', homeHref: '../../', title: '5.5 Domain and Range' });
  views();
</script>
<script>if ('serviceWorker' in navigator) navigator.serviceWorker.register('../../sw.js').catch(function () {});</script>
</body>
</html>
'''
html = head + '<main class="lesson screen">\n\n' + '\n'.join(P) + '\n' + tail
# nothing on the page may still point at 5.6 / 5.7 as other lessons
for bad in ['Lesson 6 — Domain', 'Lesson 7 — Using', '#/lesson/u5l5"', '#/lesson/u5l6"', 'Last lesson']:
    assert bad not in html, bad
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(html)
inks = re.findall(r'data-ink="([^"]+)"', html)
assert len(inks) == len(set(inks)), [k for k in inks if inks.count(k) > 1]
print('wrote', OUT.relative_to(ROOT), len(html), 'bytes,', len(inks), 'cards')
