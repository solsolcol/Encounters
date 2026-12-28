#!/usr/bin/env python3
"""join270.py: the faces lane's newest (ag/heads/tree) and Zavier's lane's newest (ag/him/t6) joined into my whole copy (ag/dir/tree), three ways, on the version all three were cut from (w/m268 = d99e0e16 + heads-268.diff). Writes nothing where two of them disagree on the same lines: says so"""
import os, subprocess, sys, shutil
S = '/tmp/claude-0/s/917798009212/scratchpad/ag/'; T = S + 'dir/tree/'; B = S + 'dir/w/m268/'; H = S + 'dir/w/hsnap/'; M = S + 'him/t6/'; W = S + 'dir/w/m3/'; os.makedirs(W, exist_ok=True)
rb = lambda p: open(p, 'rb').read() if os.path.exists(p) else None
def wr(p, b):
    os.makedirs(os.path.dirname(p), exist_ok=True); open(p + '.n', 'wb').write(b); os.replace(p + '.n', p)
def m3(a, o, b, name):
    if a == b or b is None or b == o: return a
    if a == o or a is None: return b
    for n, x in (('a', a), ('o', o or b''), ('b', b)): open(W + n, 'wb').write(x)
    q = subprocess.run(['git', 'merge-file', '-p', '--diff3', W + 'a', W + 'o', W + 'b'], capture_output=True)
    if q.returncode: bad.append((name, q.returncode)); open(W + name.replace('/', '__') + '.conflict', 'wb').write(q.stdout); return a
    return q.stdout
bad = []; did = []
names = [os.path.relpath(os.path.join(d, x), H) for d, _, fs in os.walk(H) for x in fs]
skip = ('.glb', '.npy', '.gz', '.webp', '.png', '.jpg')
for f in names:
    if f.startswith('src/chapters/') or f.endswith(skip): continue
    o = rb(B + f)
    if o is None:
        q = subprocess.run(['git', 'show', 'd99e0e16:' + f], cwd=H, capture_output=True); o = q.stdout if q.returncode == 0 else None
    r = m3(rb(T + f), o, rb(H + f), f)
    if r != rb(T + f): did.append('heads ' + f); wr(T + f, r) if '--dry' not in sys.argv else 0
for f in ('src/people/him.mjs', 'src/people/himself.mjs', 'src/people/himsit.mjs'):
    if rb(T + f) != rb(M + f): did.append('him   ' + f); wr(T + f, rb(M + f)) if '--dry' not in sys.argv else 0
for f in ('src/faces/cast.mjs', 'src/faces/lids.mjs', 'src/faces/mix.mjs', 'masters/v32.0/parts/c_zzface.js'):
    r = m3(rb(T + f), rb(B + f), rb(M + f), 'him:' + f)
    if r != rb(T + f): did.append('him   ' + f); wr(T + f, r) if '--dry' not in sys.argv else 0
print('\n'.join(did)); print('TWO DISAGREE:', bad)
