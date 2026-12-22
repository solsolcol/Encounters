#!/usr/bin/env python3
"""v33.0 · the new script's takes (R95 to R98): which session is which line's take. `v2sess.py <pass> <session ids in the generator's order, two a node>`
writes sessions-v2.json (a line's older takes keep their letters: a dash holds each one's place, so a new take is the next letter)."""
import json, os, sys, glob
H = os.path.dirname(os.path.abspath(__file__)); PL = json.load(open(os.path.join(H, 'plan-v2.json')))['passes']; n = int(sys.argv[1]); S = [x for a in sys.argv[2:] for x in a.replace(',', ' ').split()]
p = os.path.join(H, 'sessions-v2.json'); J = json.load(open(p)) if os.path.exists(p) else {'about': 'the whole script written again: script/v2.py', 'sessions': {}}
rows = PL[n]; per = len(S) // len(rows); assert per * len(rows) == len(S), (len(S), len(rows))
for i, r in enumerate(rows):
    old = sorted(os.path.basename(f)[len(r['key']) + 1:-4] for f in glob.glob(os.path.join(H, 'raw', r['key'] + '_?.mp3'))); have = J['sessions'].get(r['key'])
    base = have if have else ['-'] * (ord(old[-1]) - 96 if old else 0); J['sessions'][r['key']] = base + S[i * per:(i + 1) * per]
json.dump(J, open(p, 'w'), indent=1); print('pass', n, len(rows), 'lines', len(S), 'takes')
