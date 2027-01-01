#!/usr/bin/env python3
"""rec.py · A MESSAGE OF HIS, WORD FOR WORD, IN BOTH RECORDS AND ON GITHUB, IN ONE STEP (R225, 24 Dec 2026: "Find even more ways to fully optimize this entire workflow"): the plan's row, the checklist's row, the commit, the push.
    python3 -I tools/rec.py "<his words>" "<what is done with it>" "<the ask, in his plain words>=<state>[=<note>]" [another ask ...]      states: live, said, rule, you, open, now
    python3 -I tools/rec.py --open                                                                                                          everything he has asked that is not finished, newest first
    python3 -I tools/rec.py --state <R number> <ask index from 0> <state> ["<note>"]                                                        a row's state changed later"""
import re, subprocess, sys, time, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'; P = R + 'docs/V33.0-E5C5-PLAN.md'; K = R + 'masters/v33.0/asks/asks.py'; A = sys.argv[1:]; push = lambda m: subprocess.Popen(['sh', '-c', 'flock /tmp/enc-git.lock env ENC_COAUTHOR="$1" timeout 280 sh tools/gitsave.sh "$2" docs masters/v33.0/asks > /tmp/enc-rec.log 2>&1', 'x', os.environ.get('ENC_COAUTHOR', 'Claude Opus 5.6'), m], cwd=R)
k = open(K, encoding='utf-8').read()
if A[0] == '--open':      # (R423, "How will you know what to read after a session restart": what he has asked and is not finished, out of the record itself, newest first: being made, made and not live yet, waiting on him)
    G = {'doing': 'BEING MADE', 'now': 'BEING MADE', 'open': 'NOT BEGUN', 'done': 'MADE, NOT LIVE YET', 'you': 'WAITS ON HIM'}; out = {}
    for m in re.finditer(r'\n (\d+): (\[.*\]),(?=\n)', k):
        try: L = eval(m[2])
        except Exception: continue
        if not isinstance(L, list): continue
        for x in L:
            if isinstance(x, tuple) and len(x) > 1 and x[1] in G: out.setdefault(G[x[1]], []).append((int(m[1]), x[0], x[2] if len(x) > 2 else ''))
    for g in ('BEING MADE', 'NOT BEGUN', 'MADE, NOT LIVE YET', 'WAITS ON HIM'): print('== %s (%d)' % (g, len(out.get(g, [])))); [print('  R%d  %s%s' % (n, t[:150], ' · ' + c[:110] if c else '')) for n, t, c in sorted(out.get(g, []), reverse=True)]
    sys.exit(0)
if A[0] == '--state':
    n, i, st, note = A[1], int(A[2]), A[3], (A[4] if len(A) > 4 else None); m = re.search(r'\n %s: (\[.*\]),(?=\n)' % n, k); L = eval(m[1]); a = L[i]; L[i] = (a[0], st, a[2] if note is None else note); k = k[:m.start(1)] + repr(L) + k[m.end(1):]; open(K, 'w', encoding='utf-8').write(k); print('R%s[%d] %s -> %s' % (n, i, a[1], st)); sys.exit(0)
if A[0] == '--states':      # many at once, one push:  --states "417 0 done" "401 1 done the title, in build 309"
    for q in A[1:]:
        n, i, st, note = (q.split(' ', 3) + [''])[:4]; m = re.search(r'\n %s: (\[.*\]),(?=\n)' % n, k); L = eval(m[1]); a = L[int(i)]; L[int(i)] = (a[0], st, note or (a[2] if len(a) > 2 else '')); k = k[:m.start(1)] + repr(L) + k[m.end(1):]; print('R%s:%s %s · %s' % (n, i, st, a[0][:80]))
    open(K, 'w', encoding='utf-8').write(k); push('v35.0: the states of %d asks' % len(A[1:])); sys.exit(0)
s = open(P, encoding='utf-8').read(); L = s.split('\n'); rows = [(int(re.match(r'\| R(\d+) \|', l)[1]), i) for i, l in enumerate(L) if re.match(r'\| R\d+ \|', l)]; n, i = max(rows); n += 1
L.insert(i + 1, '| R%d | "%s" (%s UTC) | %s |' % (n, A[0].replace('|', '/').replace('\n', '<br>'), time.strftime('%d %b %Y, %H:%M', time.gmtime()), A[1].replace('|', '/'))); open(P, 'w', encoding='utf-8').write('\n'.join(L))
asks = [tuple((q.split('=') + ['', ''])[:3]) for q in A[2:]]; m = k.index('\n %d: [' % (n - 1)); j = k.index('\n}\n', m); k = k[:j] + '\n %d: %r,' % (n, [(a, b or 'open', c) for a, b, c in asks]) + k[j:]; open(K, 'w', encoding='utf-8').write(k)
push('v34.0: R%d on record' % n); print('R%d recorded, pushing' % n)
