# headpack.py pack <old.glb> <new.glb> <out.txt> | open <old.glb> <in.txt> <new.glb> : a head kept as text. What the game's own body (<old>) already holds is only named, the rest is written out; both ends by their sha256
import sys, base64, zlib, hashlib, json
h = lambda b: hashlib.sha256(b).hexdigest()
def opened(old, s):
    a, b = s.split('\n', 1); H = json.loads(a); assert h(old) == H['old'], 'another body than the one it was packed over: take it from the commit HANDOVER.md names'; L = zlib.decompress(base64.b85decode(b.replace('\n', ''))); o = []; p = 0
    for k, a, n in H['ops']:
        o.append(old[a:a + n] if k == 'c' else L[p:p + n]); p += n if k == 'l' else 0
    o = b''.join(o); assert h(o) == H['new']; return o
if sys.argv[1] == 'open': o = opened(open(sys.argv[2], 'rb').read(), open(sys.argv[3]).read()); open(sys.argv[4], 'wb').write(o); print('ok', len(o)); sys.exit()
old, new = open(sys.argv[2], 'rb').read(), open(sys.argv[3], 'rb').read(); B = 32; at = {}; n = len(new); ops = []; lit = i = 0; L = []
for q in range(0, len(old) - B, B): at.setdefault(old[q:q + B], q)
while i < n - B:
    j = at.get(new[i:i + B])
    if j is None: i += 1; continue
    s, t, e, f = i, j, i + B, j + B
    while s > lit and t > 0 and new[s - 1] == old[t - 1]: s -= 1; t -= 1
    while len(new[e:e + 4096]) == 4096 and new[e:e + 4096] == old[f:f + 4096]: e += 4096; f += 4096
    while e < n and f < len(old) and new[e] == old[f]: e += 1; f += 1
    if e - s >= 64:
        if s > lit: ops.append(['l', 0, s - lit]); L.append(new[lit:s])
        ops.append(['c', t, e - s]); lit = i = e
    else: i += 1
if lit < n: ops.append(['l', 0, n - lit]); L.append(new[lit:])
b = base64.b85encode(zlib.compress(b''.join(L), 9)).decode(); T = json.dumps({'old': h(old), 'new': h(new), 'ops': ops}, separators=(',', ':')) + '\n' + '\n'.join(b[k:k + 160] for k in range(0, len(b), 160)) + '\n'
assert opened(old, T) == new; open(sys.argv[4], 'w').write(T); print('kept as text and opened again to the same bytes:', sys.argv[3].split('/')[-1], len(T))
