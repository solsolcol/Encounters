#!/usr/bin/env python3
"""todir.py <a copy of the project>: my newest files laid into another's copy of e5c4: src/people/{him,himself,himsit}.mjs and src/faces/cast.mjs whole, and three words in masters/v32.0/parts/c_zzface.js (the hair's rule holds for all of his hair). Says what it did; run twice it does nothing the second time"""
import sys, os
T = sys.argv[1].rstrip('/') + '/'; M = '/tmp/claude-0/s/917798009212/scratchpad/ag/him/t6/'
def wr(p, s): open(p + '.n', 'w', encoding='utf-8').write(s); os.replace(p + '.n', p)
for f in ('src/people/him.mjs', 'src/people/himself.mjs', 'src/people/himsit.mjs', 'src/faces/cast.mjs', 'src/faces/lids.mjs', 'src/faces/mix.mjs'):
    a = open(M + f, encoding='utf-8').read(); same = os.path.exists(T + f) and open(T + f, encoding='utf-8').read() == a
    if not same: wr(T + f, a)
    print('as it is' if same else 'LAID', f)
f = T + 'masters/v32.0/parts/c_zzface.js'; s = open(f, encoding='utf-8').read(); n = 0
for a, b in (("lily: 0.20 } };", "lily: 0.20, zavier: 0.21 } };"), ("const n = NINE.find(n => cast[n] === P), T = TONE54[n];", "const n = NINE.find(n => cast[n] === P) || (P === cast.zavier ? 'zavier' : ''), T = TONE54[n];"), ("_h54.set(0, 0.085, 0.012)", "_h54.set(0, n === 'zavier' ? 0.125 : 0.085, 0.012)")):
    if b in s: continue
    assert s.count(a) == 1, (s.count(a), a); s = s.replace(a, b); n += 1
wr(f, s); print('c_zzface.js:', n, 'of 3 laid')
