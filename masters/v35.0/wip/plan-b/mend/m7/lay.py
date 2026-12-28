# lay.py <the chapter's file> <difference made with diff -u> <out.js> : one laid on the other, every line round a change the one that stands there, moved together where the file has grown above it, and refused where it fits nowhere or in two places equally near (no patch program needed: the rented machine has none)
import sys, re
a, d, o = sys.argv[1:]; S = open(a, encoding='utf-8').read().split('\n'); D = open(d, encoding='utf-8').read().split('\n')
if D and D[-1] == '': D.pop()
H = []; i = 0
while i < len(D):
    m = re.match(r'^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@', D[i])
    if not m: i += 1; continue
    n0 = int(m[2]) if m[2] is not None else 1; n1 = int(m[4]) if m[4] is not None else 1; old = []; new = []; i += 1
    while (len(old) < n0 or len(new) < n1) and i < len(D):
        c = D[i][:1]; t = D[i][1:]
        if c == '-': old.append(t)
        elif c == '+': new.append(t)
        elif c == '\\': pass
        else: old.append(t); new.append(t)
        i += 1
    H.append((int(m[1]) - (1 if n0 else 0), old, new))
if not H: sys.exit('NOT LAID: ' + d + ' has no lines round its changes (made with diff -u it has)')
O = []; at = 0; off = 0
for (p, old, new) in H:
    n = len(old); near = None
    for k in range(0, 4000):
        F = [q for q in ({p + off + k, p + off - k}) if q >= at and q + n <= len(S) and S[q:q + n] == old]
        if F: near = F; break
    if not near or len(near) > 1: sys.exit('NOT LAID: the piece at line %d fits %s: %r' % (p + 1, 'in two places' if near else 'nowhere', (old or new)[0][:100]))
    q = near[0]; off = q - p; O += S[at:q] + new; at = q + n
O += S[at:]; open(o, 'w', encoding='utf-8').write('\n'.join(O)); print('laid', len(H), 'pieces')
