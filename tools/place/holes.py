#!/usr/bin/env python3
"""holes.py <see.mjs's words, HOLE=1> ... · SKY WHERE ONE STANDS INSIDE (1 Jan 2027, Chad's R425, R426). Reads the lines see.mjs wrote with HOLE=1: a moment whose lens has a roof over it and whose picture holds sky. Said, worst first: how much of the picture, where in it, how high the roof. Sky through a door or a window is meant: it lies low, or beside; a hole lies
over one's head: sky in the top fifth of the picture under a roof is a fault until somebody has looked (tools/place/holes.json names the ones that are meant, with why). Ends 1 when one is not named there.
     HOLE=1 ENC_DIST=<build> node tools/place/see.mjs e3c3 /tmp/h opening=1,2,.. phase:=0,1 > h.txt; python3 tools/place/holes.py h.txt"""
import sys, re, json, os
R = os.path.dirname(os.path.abspath(__file__)); K = R + '/holes.json'; MEANT = json.load(open(K)) if os.path.exists(K) else {}; L = []; n = roofed = 0
for f in sys.argv[1:]:
    for l in open(f, encoding='utf-8', errors='replace'):
        m = re.search(r'HOLE (\S+) (\{.*\})', l)
        if not m: continue
        n += 1; d = json.loads(m[2])
        if d['roof'] is None: continue
        roofed += 1
        if d['sky'] >= 0.15: L.append((d['sky'], m[1], d))
L.sort(key=lambda x: -x[0]); bad = 0
if not n: print('HOLES: nothing was read: see.mjs wrote no HOLE line'); sys.exit(2)
for s, name, d in L:
    top = d['at'] and d['at'][1] < 0.20; why = next((w for k, w in MEANT.items() if name.startswith(k)), None); flag = top and not why; bad += flag
    print('%5.1f in a hundred  %-34s roof %4.1f m  sky from %s%s' % (s, name, d['roof'], d['at'], '   OVERHEAD, NOBODY HAS SAID WHY' if flag else '   meant: ' + why if why else ''))
print('holes: %d moments, %d under a roof, %d of them with sky in the picture, %d overhead and not named' % (n, roofed, len(L), bad)); sys.exit(1 if bad else 0)
