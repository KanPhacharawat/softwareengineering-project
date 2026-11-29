"""Build the Deliverable 2 report (Markdown -> HTML -> PDF), same pipeline as the D1 and Lab 7 reports.

Run from anywhere inside the repo:  python3 docs/reports/deliverable-2/build.py
Needs: python `markdown`, Node with `playwright` (Chromium), poppler (`pdfinfo`, `pdftotext`) and
mermaid 11 in build/node_modules (see README.md). Two passes: the first PDF gives the page numbers for the
contents tables, the second PDF uses them.

Directives inside part-*.md (each on its own line):
  {{include PATH}}                    embed a repository document (headings shifted under the report section)
  {{include PATH|section=N}}          embed only section "## N. ..." of a document
  {{include PATH|heading=TEXT}}       embed only the "## TEXT" section of a document
  {{text PATH|LINES}}                 a text file (evidence output), optional line ranges "1-20,40-60"
  {{code REF:PATH|LINES}}             a file as it is in git at REF
  {{diff A B -- PATHS}}               git diff between two commits
  {{fig PATH|CAPTION}}                one figure
  {{figs PATH|CAPTION || PATH|CAPTION}}  figures side by side
  {{pagebreak}}
"""
import html, json, os, re, subprocess, sys
import markdown

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = subprocess.check_output(['git', 'rev-parse', '--show-toplevel'], cwd=HERE, text=True).strip()
OUT = os.path.join(HERE, 'build')
os.makedirs(OUT, exist_ok=True)
MERMAID = os.path.join(OUT, 'node_modules', 'mermaid', 'dist', 'mermaid.min.js')

PARTS = [
    ('A', 'Sprint 1 continuity and change status', 5, 'part-a.md', 'v0.1.0, CH-01..04, UF-01..03, UF-EX-01, D2-01/02, L7-01, D3-01..10'),
    ('B', 'Sprint 2 contracts and working increment', 25, 'part-b.md', 'F-06, F-07, F-08; AC-23..AC-52; TEST-26..56; v0.2.0'),
    ('C', 'Sprint 3 contracts and working progress', 15, 'part-c.md', 'F-09, F-10, F-11; AC-53..AC-67; TEST-57..70, NFR-06, SEC-01, REG-01'),
    ('D', 'Updated requirements and test traceability', 10, 'part-d.md', 'SRS 1.3, features 1.2, SDS 1.3, traceability 3.0'),
    ('E', 'Integrated release candidate', 15, 'part-e.md', 'v0.3.0-rc.1, r01..r16, plan to 13 Dec'),
    ('X', 'Appendices', None, 'appendix.md', 'Sprint 1 STS/DoD, issue/PR index, contributions, AI use'),
]
# (spec item, what, section)
EVIDENCE = [
    ('Sprint 1 tag and continuity journey', 'v0.1.0 = 3da07d0; Sprint 1 journey re-run on v0.3.0-rc.1 (UI + tests)', 'A.2'),
    ('Change / defect register', 'All deployment, UAT, maintenance and RC findings with status and re-test', 'A.3'),
    ('Lab 5-7 findings status', 'Per-lab summary incl. Lab 7 debt D-1..D-6', 'A.4'),
    ('Contract history before code', 'Contract merge vs TDD red commit, per feature', 'B.1'),
    ('Sprint 2 completion table', 'AC, implementation, verification, result, release', 'B.5'),
    ('TDD red / green (Sprint 2)', 'F-08 red 000c970 -> green 801fa7b; F-06a red 3c5512b -> green f0725a1', 'B.6'),
    ('Program demo: F-06 revision + history', 'Revision request, resubmit v2, History, persistence', 'B.7'),
    ('Program demo: F-08 grading + rule rejection + 403', 'Grade 90, student view, backend 403', 'B.8'),
    ('Test excerpt 1: cross-feature rule', 'TEST-47 grade vs revision request (F-06 x F-08) + run output', 'B.9'),
    ('Issue/PR chain 1', 'F-08: #66 / PR #78 -> #71 / PR #92 -> PR #96 -> v0.2.0 -> cpms-00007-7sf; GitHub screenshots g01, g02', 'B.10'),
    ('Sprint 2 release identity', 'v0.2.0 notes, CI, deploy, post-deploy r01..r14', 'B.11'),
    ('TDD red / green (Sprint 3)', 'F-09 2687893 -> 65ebcb8; F-10 e29a4f4 -> 0d96d3e; F-11 08c16bc -> b39b789', 'C.5'),
    ('Program demo: F-09 board (+ F-10, F-11)', 'Board as student and supervisor, report, field errors', 'C.6'),
    ('Test excerpt 2: access restriction', 'TEST-60 board permission matrix + run output', 'C.7'),
    ('Issue/PR chain 2', 'F-09: #103 / PR #112 -> #106 / PR #115 -> PR #118/#119 -> v0.3.0-rc.1 -> cpms-00008-wlm; GitHub screenshots g04..g06', 'C.8'),
    ('Remaining-work table', 'Feature / defect, status, action, owner, date', 'C.9'),
    ('Traceability + coverage gaps', 'Requirement -> feature -> sprint -> AC -> test -> result -> version', 'D.4'),
    ('Candidate identity', 'tag = commit = image = CI run = deploy run = revision; release + CI screenshots g07, g08', 'E.1'),
    ('Build / test / CI output', 'Fresh run on the tag commit 8fd20e5 with pass/fail/skip counts', 'E.2'),
    ('Post-deploy checks', 'Critical journey, persistence after re-login, forbidden API (r05..r16)', 'E.4'),
    ('Readiness + plan to 13 Dec', 'Readiness decision, dated plan with owners', 'E.6'),
    ('Setup summary', 'Dependencies, env names, Docker, commands, migrate/seed, deploy', 'E.7'),
]

final = '--final' in sys.argv
pages = json.load(open(os.path.join(OUT, 'pages.json'))) if final else {}
pg = lambda k: pages.get(k, '?')
ANSI = re.compile(r'\x1b\[[0-9;]*m')

def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT, text=True)

def strip_links(h):
    # relative links -> plain text (the grader reads the PDF, not the repo tree)
    return re.sub(r'<a href="(?!https?:)[^"]*">(.*?)</a>', r'\1', h, flags=re.S)

def md_html(text, shift=0):
    mer = []
    def keep(m):
        mer.append(m.group(1))
        return f'\n\nMERMAIDBLOCK{len(mer) - 1}\n\n'
    text = re.sub(r'```mermaid\n(.*?)```', keep, text, flags=re.S)
    out = markdown.markdown(text, extensions=['tables', 'fenced_code', 'sane_lists'])
    for i, b in enumerate(mer):
        out = out.replace(f'<p>MERMAIDBLOCK{i}</p>', f'<div class="mermaid">{html.escape(b)}</div>')
    if shift:
        for n in range(6 - shift, 0, -1):
            out = re.sub(rf'<(/?)h{n}([ >])', rf'<\1h{n + shift}\2', out)
    return strip_links(out)

def rng(spec, n):
    keep = set()
    for part in spec.split(','):
        a, _, b = part.partition('-')
        keep.update(range(int(a), int(b or a) + 1))
    return [i for i in range(1, n + 1) if i in keep]

def read_lines(text, spec):
    text = ANSI.sub('', text)
    lines = text.splitlines()
    if not spec:
        return text.rstrip('\n'), None
    idx = rng(spec, len(lines))
    out, prev = [], None
    for i in idx:
        if prev is not None and i != prev + 1:
            out.append('[...]')
        out.append(lines[i - 1]); prev = i
    return '\n'.join(out), spec

def pre(text, label):
    return f'<div class="src">{html.escape(label)}</div><pre><code>{html.escape(text)}</code></pre>'

def d_include(arg):
    path, _, opt = arg.partition('|')
    text = open(os.path.join(ROOT, path)).read()
    if opt.startswith('section='):
        n = opt.split('=', 1)[1]
        text = re.search(rf'^## {re.escape(n)}\..*?(?=^## |\Z)', text, flags=re.M | re.S).group(0)
    elif opt.startswith('heading='):
        n = opt.split('=', 1)[1]
        text = re.search(rf'^## {re.escape(n)}\b.*?(?=^## |\Z)', text, flags=re.M | re.S).group(0)
    body = md_html(text, shift=2)
    return f'<section class="doc"><div class="src">Embedded document: {html.escape(path)} (repository at {HEAD})</div>{body}</section>'

def d_text(arg):
    path, _, spec = arg.partition('|')
    text, s = read_lines(open(os.path.join(ROOT, path)).read(), spec)
    return pre(text, f'{path}' + (f' (lines {s})' if s else ''))

def d_code(arg):
    ref, _, spec = arg.partition('|')
    text, s = read_lines(git('show', ref), spec)
    return pre(text, f'git show {ref}' + (f' (lines {s})' if s else ''))

def d_diff(arg):
    a, b, _, *paths = arg.split()
    raw = git('diff', '--no-color', a, b, '--', *paths)
    rows = []
    for line in raw.splitlines():
        if line.startswith(('index ', 'new file mode')):
            continue
        cls = 'dh' if line.startswith(('diff --git', '+++', '---')) else 'ds' if line.startswith('@@') else \
              'da' if line.startswith('+') else 'dd' if line.startswith('-') else ''
        rows.append(f'<span class="{cls}">{html.escape(line) or " "}</span>')
    label = f'git diff {a} {b} -- {" ".join(paths)}'
    return f'<div class="src">{html.escape(label)}</div><pre class="diff">' + ''.join(rows) + '</pre>'

def prep_img(path):
    """PATH or PATH@Y0-Y1: crop the rows Y0..Y1 (pixels) and trim blank white space at the bottom; cached in build/img."""
    from PIL import Image, ImageChops
    path, _, crop = path.strip().partition('@')
    im = Image.open(os.path.join(ROOT, path)).convert('RGB')
    if crop:
        y0, y1 = (int(v) for v in crop.split('-'))
        im = im.crop((0, y0, im.width, min(y1, im.height)))
    box = ImageChops.difference(im, Image.new('RGB', im.size, 'white')).convert('L').point(lambda v: 255 if v > 20 else 0).getbbox()
    if box:
        im = im.crop((0, 0, im.width, min(im.height, box[3] + 12)))
    os.makedirs(os.path.join(OUT, 'img'), exist_ok=True)
    out = os.path.join(OUT, 'img', re.sub(r'[^\w.-]', '_', path + (crop and '_' + crop)) + '.png')
    im.save(out)
    return out, path, im.size

def fig(path, cap):
    out, src, (w, h) = prep_img(path)
    cls = 'tall' if h > 1.2 * w else 'wide'
    return f'<figure class="{cls}"><img src="file://{out}"><figcaption>{md_inline(cap.strip())} <span class="fsrc">[{html.escape(src)}]</span></figcaption></figure>'

def md_inline(t):
    return re.sub(r'^<p>|</p>$', '', markdown.markdown(t).strip())

def d_fig(arg):
    path, _, cap = arg.partition('|')
    return f'<div class="fig">{fig(path, cap)}</div>'

def d_figs(arg):
    items = [x.partition('|') for x in arg.split('||')]
    return '<div class="figrow2">' + ''.join(fig(p, c) for p, _, c in items) + '</div>'

DIRECTIVES = {'include': d_include, 'text': d_text, 'code': d_code, 'diff': d_diff, 'fig': d_fig, 'figs': d_figs,
              'pagebreak': lambda a: '<div class="ebreak"></div>'}

def render_part(text):
    blocks = []
    def stash(m):
        blocks.append(DIRECTIVES[m.group(1)](m.group(2).strip()))
        return f'\n\nRAWBLOCK{len(blocks) - 1}\n\n'
    text = re.sub(r'\{\{(\w+)\s*(.*?)\}\}', stash, text)
    out = md_html(text)
    for i, b in enumerate(blocks):
        out = out.replace(f'<p>RAWBLOCK{i}</p>', b)
    return out

HEAD = git('rev-parse', '--short', 'HEAD').strip()
sections = {l: re.findall(r'^## ([A-EX]\.\d+) (.+)$', open(os.path.join(HERE, f)).read(), flags=re.M)
            for l, _, _, f, _ in PARTS}

def prange(l):
    a, b = pg(l + '_start'), pg(l + '_end')
    return f'{a}–{b}' if a != b else f'{a}'

def plabel(l):
    return 'Appendix' if l == 'X' else f'Part {l}'

nav = ''.join(f'<tr><td><b>{plabel(l)}</b></td><td>{t}</td><td class="num">{pts if pts else "–"}</td>'
              f'<td class="num">{prange(l)}</td><td>{ids}</td></tr>' for l, t, pts, _, ids in PARTS)
toc_rows = [f'<tr><td>{n} {html.escape(t)}</td><td class="num">{pg(n)}</td></tr>' for l, *_ in PARTS for n, t in sections[l]]
half = (len(toc_rows) + 1) // 2
toc = f'<div class="cols"><table class="nav">{"".join(toc_rows[:half])}</table><table class="nav">{"".join(toc_rows[half:])}</table></div>'
ev = ''.join(f'<tr><td>{html.escape(i)}</td><td>{html.escape(w)}</td><td>{s}</td><td class="num">{pg(s)}</td></tr>' for i, w, s in EVIDENCE)

cover = f'''
<div class="cover">
<div class="kicker">CPE 334 Software Engineering · Project Deliverable 2 · Semester 1/2026 · 70 points</div>
<h1 class="title">Deliverable 2: Sprint 2 completion and Sprint 3 progress<br><span>Course Project Management System (CPMS) · integrated release candidate v0.3.0-rc.1</span></h1>
<table class="meta">
<tr><th>Theme / context</th><td>Theme 6, Course Project Management. Supervisors plan milestones for the teams they supervise; team students submit work and revisions; supervisors give feedback, request revisions and grade; teams and supervisors follow progress on a board and a summary report.</td></tr>
<tr><th>Student A</th><td>Phacharawat Eakgawatphokhin · ID 67070503426 · GitHub <code>KanPhacharawat</code> (called <b>Kan</b> in tables)</td></tr>
<tr><th>Student B</th><td>Chaiyaphoom Chenchirotphiphat · ID 67070503410 · GitHub <code>maneejames</code> (called <b>James</b> in tables)</td></tr>
<tr><th>Repository</th><td>https://github.com/KanPhacharawat/softwareengineering-project</td></tr>
<tr><th>Submitted version</th><td>tag <code>v0.3.0-rc.1</code> (pre-release) → <code>main</code> <code>8fd20e5acb8fdf3a4f7dee3532d5477e9e25658d</code> (release PR #119, merged 28 Nov 2026). Application version <code>0.3.0-rc.1</code> (<code>package.json</code>).</td></tr>
<tr><th>Deployed application</th><td>https://cpms-wpsgfzameq-as.a.run.app · Cloud Run service <code>cpms</code>, revision <code>cpms-00008-wlm</code> (100 % traffic), image <code>cpms:8fd20e5…</code> · CI run 46157259823 · deploy run 46157822479</td></tr>
<tr><th>Earlier releases (unchanged)</th><td>Sprint 1: <code>v0.1.0</code> → <code>3da07d0</code> · Sprint 2: <code>v0.2.0</code> → <code>4b4b7e0</code> (revision <code>cpms-00007-7sf</code>)</td></tr>
<tr><th>Report</th><td>29 Nov 2026 · built from <code>docs/reports/deliverable-2/</code> at commit <code>{HEAD}</code> (branch <code>docs/111-d2-report</code>, issue #111). Every embedded document, test excerpt and diff is read from the repository or from git at the stated commit. All data synthetic; no password, token or secret appears in this PDF.</td></tr>
</table>
<h2 class="navh">Navigation: rubric parts → pages</h2>
<table class="nav"><thead><tr><th>Part</th><th>Content</th><th>Points</th><th>Pages</th><th>Main IDs</th></tr></thead><tbody>{nav}</tbody></table>
<p class="note">Status words used throughout (same as the traceability matrix): <b>Planned</b> (contract and AC, no code) · <b>In progress</b> · <b>Implemented</b> (merged, test not yet run) · <b>Tested</b> (tests passed on the given commit) · <b>Accepted</b> (in a release or RC tag on <code>main</code>, tests passed, deployed, post-deploy check passed) · <b>Not passed</b>. Times are Bangkok time (UTC+7) unless marked UTC; raw logs keep their UTC timestamps.</p>
</div>
<div class="toc">
<h2 class="navh">Sections</h2>
{toc}
<h2 class="navh">Evidence index (D2 spec section 4.2)</h2>
<table class="nav"><thead><tr><th>Required evidence</th><th>What it shows</th><th>Section</th><th>Page</th></tr></thead><tbody>{ev}</tbody></table>
<div class="endmark">END OF CONTENTS</div>
</div>
'''

body = cover
for l, t, pts, f, _ in PARTS:
    head = f'Appendices' if l == 'X' else f'Part {l}. {t}'
    sub = f'<div class="parts">{pts} points</div>' if pts else ''
    body += f'<div class="part"><h1 class="parth">{head}</h1>{sub}{render_part(open(os.path.join(HERE, f)).read())}'
    body += f'<div class="endmark">END OF {plabel(l).upper()}</div></div>'

css = open(os.path.join(HERE, 'style.css')).read()
mer = open(MERMAID).read()
page = f'''<!doctype html><html><head><meta charset="utf-8"><title>CPMS Deliverable 2 report</title><style>{css}</style></head>
<body>{body}<script>{mer}</script><script>mermaid.initialize({{startOnLoad:false, theme:'neutral', securityLevel:'loose'}});
mermaid.run().then(()=>{{document.body.dataset.ready='1'}}).catch(e=>{{document.body.dataset.ready='err:'+e}});</script></body></html>'''
open(os.path.join(OUT, 'report.html'), 'w').write(page)
subprocess.check_call(['node', os.path.join(HERE, 'render.cjs'), OUT], cwd=HERE)
# Find the page numbers in the PDF just printed; print again until they no longer change (max 4 passes).
secs = json.dumps({l: [n for n, _ in s] for l, s in sections.items()})
subprocess.check_call([sys.executable, os.path.join(HERE, 'pages.py'), OUT, secs], stdout=subprocess.DEVNULL)
new_pages = json.load(open(os.path.join(OUT, 'pages.json')))
npass = int(os.environ.get('D2_PASS', '1'))
if new_pages != pages and npass < 4:
    subprocess.check_call([sys.executable, __file__, '--final'], env={**os.environ, 'D2_PASS': str(npass + 1)})
else:
    print(f'pass {npass}: page numbers stable' if new_pages == pages else 'WARNING: page numbers not stable')
    print('PDF:', os.path.join(OUT, 'd2-report.pdf'), new_pages.get('total'), 'pages')
