# hudreport — a sweep's findings read as a LIST OF FAULTS (docs/HUD-LAYOUT-PLAN.md §3; v30.0, 7 Dec 2026).
#   python3 -I tools/hud/hudreport.py <sweep.jsonl> [<other.jsonl> ...] [--vs <baseline.jsonl>] [--kinds meet,off,cut,covered,small]
# Each fault is one line: what meets what (or sticks out, or is cut), in which game states, and ON WHICH PAGES: the count
# and the span of widths and heights it was found at. `under` (a window over the HUD) and `world` (a mark that follows a
# place in the 3D world) are counted apart. With --vs, the faults are split into: gone since the baseline, new since the
# baseline (a regression until explained), and still there.
import sys, json, collections
args = sys.argv[1:]
kinds = None; vs = None; files = []; ignore = set()
i = 0
while i < len(args):
    if args[i] == '--kinds': kinds = set(args[i + 1].split(',')); i += 2
    elif args[i] == '--vs': vs = args[i + 1]; i += 2
    # (--ignore '#hint,#nofire': things left out of the BOX comparison, for a baseline taken before the probe handled them
    #  the same way every run: the walk hint, up for a run's first seconds, was in whichever cases a run reached then)
    elif args[i] == '--ignore': ignore = set(args[i + 1].split(',')); i += 2
    else: files.append(args[i]); i += 1
def load(paths):
    rows = []
    for p in paths:
        for l in open(p, encoding='utf-8'):
            if l.strip():
                try: rows.append(json.loads(l))
                except Exception: pass
    return rows
# (a thing is the same thing whatever passing state its name carries: the objective's box is `div.obox`, `div.obox.flash`
#  as its words change and `div.obox.done` as it completes; counted under three names, the same meeting read as one fault
#  gone and another new)
import re
PASSING = re.compile(r'\.(flash|tflash|done|scan|in|out|on|ready|ask|here|call|pulse|wide|locked|urge|waiting|picked)(?![\w-])')
def norm(n): return PASSING.sub('', n or '')
def sig(f): return (f['kind'], norm(f.get('a')), norm(f.get('b')))
def table(rows):
    t = collections.defaultdict(lambda: {'cases': set(), 'states': set(), 'px': 0})
    for r in rows:
        for f in r.get('faults', []):
            s = sig(f); e = t[s]
            e['cases'].add((r['state'], r['w'], r['h'])); e['states'].add(r['state']); e['px'] = max(e['px'], f.get('px') or 0)
    return t
def span(cases):
    ws = sorted(set(c[1] for c in cases)); hs = sorted(set(c[2] for c in cases))
    return 'w %d..%d, h %d..%d' % (ws[0], ws[-1], hs[0], hs[-1])
rows = load(files); T = table(rows)
dnf = [r for r in rows if r.get('dnf')]
print('%d cases read (%d states); did not finish: %d' % (len(rows), len(set(r['state'] for r in rows)), len(dnf)))
for r in dnf[:10]: print('   DNF', r['state'], '%dx%d' % (r['w'], r['h']), r['dnf'][:80])
by_kind = collections.Counter(s[0] for s in T)
print('distinct faults by kind:', dict(by_kind))
order = ['meet', 'covered', 'off', 'cut', 'small', 'world', 'under', 'dnf']
def show(keys, title):
    keys = [k for k in keys if (kinds is None and k[0] not in ('under', 'world')) or (kinds is not None and k[0] in kinds)]
    if not keys: return
    print('\n' + title + ' (%d)' % len(keys))
    for k in sorted(keys, key=lambda k: (order.index(k[0]) if k[0] in order else 9, -len(T2[k]['cases']))):
        e = T2[k]
        print('  %-7s %s%s' % (k[0], k[1], (' | ' + k[2]) if k[2] else ''))
        print('          %d pages (%s), up to %d px; states: %s' % (len(e['cases']), span(e['cases']), e['px'], ', '.join(sorted(e['states']))[:150]))
T2 = T
if vs:
    B = table(load([vs])); T2 = dict(B); T2.update(T)
    show([k for k in B if k not in T], 'GONE since the baseline')
    show([k for k in T if k not in B], 'NEW since the baseline')
    T2 = T; show([k for k in T if k in B], 'STILL THERE')
    # and, fault by fault, the pages: fewer or more than before
    worse = [(k, len(T[k]['cases']), len(B[k]['cases'])) for k in T if k in B and len(T[k]['cases'] - B[k]['cases']) > 0 and k[0] not in ('under', 'world')]
    if worse:
        print('\nSTILL THERE AND ON PAGES IT WAS NOT ON BEFORE (%d)' % len(worse))
        for k, n, m in worse: print('  %-7s %s | %s: %d pages now, %d before; new: %s' % (k[0], k[1], k[2], n, m, sorted(T[k]['cases'] - B[k]['cases'])[:5]))
else:
    show(list(T), 'FAULTS')

# WHAT MOVED, against the baseline, thing by thing (the page's exact boxes before and after). A case of the new build
# says its own scale (k) and what its placing logic moved (fit.gave). So every case falls in one of three:
#   the same        every thing's box as it was
#   meant           boxes differ and the game itself reports something DIFFERENT FROM THE BASELINE there: another scale,
#                   another give (what its placing logic moved, and by how much), a short form taken or let go
#                   (fit.forms), a window fitted by another amount (`win`)
#   UNEXPLAINED     boxes differ and the game reports the same scale, the same gives, the same forms and the same
#                   window fit as the baseline: a change nobody asked for, until explained.
#                   (Until 8 Dec 2026 "the scale is under 1 there" was reason enough, which waved through ANY change
#                   on a squeezed page: the very pages his phone has. A reason must be a difference, not a state.)
if vs:
    base = {(r['state'], r['w'], r['h']): r for r in load([vs]) if not r.get('dnf')}
    same = meant = 0; odd = []
    for r in rows:
        if r.get('dnf'): continue
        b = base.get((r['state'], r['w'], r['h']))
        if not b: continue
        ub = {norm(u['name']): u['box'] for u in b['units'] if not u.get('world')}
        un = {norm(u['name']): u['box'] for u in r['units'] if not u.get('world')}
        diff = [(n, ub.get(n), un.get(n)) for n in sorted(set(ub) | set(un)) if ub.get(n) != un.get(n) and n not in ignore]
        # (a thing's reach can differ by a pixel between two runs where a number is mid-way through rising: over 1 px counts)
        diff = [d for d in diff if d[1] is None or d[2] is None or max(abs(x - y) for x, y in zip(d[1], d[2])) > 1]
        if not diff: same += 1; continue
        said = lambda x: ((x.get('k') or 1), json.dumps((x.get('fit') or {}).get('gave') or {}, sort_keys=True), sorted((x.get('fit') or {}).get('forms') or []), (x.get('win') or 1))
        if said(r) != said(b): meant += 1
        else: odd.append((r['state'], r['w'], r['h'], diff[:4]))
    print('\nBOXES AGAINST THE BASELINE: %d cases the same to the pixel; %d differ where the game says why (another scale, another give, a short form, or a window fitted by another amount than in the baseline); UNEXPLAINED: %d' % (same, meant, len(odd)))
    for st, w, h, d in odd[:25]:
        print('  %s %dx%d' % (st, w, h))
        for n, x, y in d: print('       %s: %s -> %s' % (n, x, y))
