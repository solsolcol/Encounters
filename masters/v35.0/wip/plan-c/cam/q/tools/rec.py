#!/usr/bin/env python3
"""rec.py · A MESSAGE OF HIS, WORD FOR WORD, IN BOTH RECORDS AND ON GITHUB, IN ONE STEP (R225, 24 Dec 2026: "Find even more ways to fully optimize this entire workflow"): the plan's row, the checklist's row, the commit, the push.
    python3 -I tools/rec.py "<his words>" "<what is done with it>" "<the ask, in his plain words>=<state>[=<note>]" [another ask ...]      states: live, said, rule, you, open, now
    python3 -I tools/rec.py --state <R number> <ask index from 0> <state> ["<note>"]                                                        a row's state changed later"""
import re, subprocess, sys, time, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'; P = R + 'docs/V33.0-E5C5-PLAN.md'; K = R + 'masters/v33.0/asks/asks.py'; A = sys.argv[1:]; push = lambda m: subprocess.Popen(['sh', '-c', 'flock /tmp/enc-git.lock env ENC_COAUTHOR="$1" timeout 280 sh tools/gitsave.sh "$2" docs masters/v33.0/asks > /tmp/enc-rec.log 2>&1', 'x', os.environ.get('ENC_COAUTHOR', 'Claude Opus 5.6'), m], cwd=R)
k = open(K, encoding='utf-8').read()
if A[0] == '--state':
    n, i, st, note = A[1], int(A[2]), A[3], (A[4] if len(A) > 4 else None); m = re.search(r'\n %s: (\[.*\]),(?=\n)' % n, k); L = eval(m[1]); a = L[i]; L[i] = (a[0], st, a[2] if note is None else note); k = k[:m.start(1)] + repr(L) + k[m.end(1):]; open(K, 'w', encoding='utf-8').write(k); print('R%s[%d] %s -> %s' % (n, i, a[1], st)); sys.exit(0)
s = open(P, encoding='utf-8').read(); L = s.split('\n'); rows = [(int(re.match(r'\| R(\d+) \|', l)[1]), i) for i, l in enumerate(L) if re.match(r'\| R\d+ \|', l)]; n, i = max(rows); n += 1
L.insert(i + 1, '| R%d | "%s" (%s UTC) | %s |' % (n, A[0].replace('|', '/').replace('\n', '<br>'), time.strftime('%d %b %Y, %H:%M', time.gmtime()), A[1].replace('|', '/'))); open(P, 'w', encoding='utf-8').write('\n'.join(L))
asks = [tuple((q.split('=') + ['', ''])[:3]) for q in A[2:]]; m = k.index('\n %d: [' % (n - 1)); j = k.index('\n}\n', m); k = k[:j] + '\n %d: %r,' % (n, [(a, b or 'open', c) for a, b, c in asks]) + k[j:]; open(K, 'w', encoding='utf-8').write(k)
push('v34.0: R%d on record' % n); print('R%d recorded, pushing' % n)
