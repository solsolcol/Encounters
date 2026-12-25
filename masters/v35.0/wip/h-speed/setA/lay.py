#!/usr/bin/env python3
# lay.py <the project's folder> : H-SPEED's changes laid in by unique strings (nothing by line number); it stops, having written nothing, if one of them is not found exactly once
import sys, os, shutil, hashlib
R = os.path.abspath(sys.argv[1]) + '/'; H = os.path.dirname(os.path.abspath(__file__)) + '/'
E = {}
def edit(p, pairs):
    s = E[p] if p in E else open(R + p, encoding='utf-8').read()
    for a, b in pairs:
        if s.count(a) != 1: sys.exit(f'{p}: found {s.count(a)} times, not once: {a[:120]!r}')
        s = s.replace(a, b)
    E[p] = s
exec(open(H + 'edits.py', encoding='utf-8').read())
three = hashlib.sha1(open(R + 'tools/patchthree.mjs', 'rb').read()).hexdigest()
if three not in (BASE_PATCHTHREE, hashlib.sha1(open(H + 'patchthree.mjs', 'rb').read()).hexdigest()): sys.exit('tools/patchthree.mjs is not the one this was made from: lay it by hand')
for p, s in E.items():
    t = R + p + '.hs'; open(t, 'w', encoding='utf-8').write(s); os.replace(t, R + p); print('laid', p)
for a, b in FILES: 
    if os.path.exists(H + a): shutil.copyfile(H + a, R + b + '.hs'); os.replace(R + b + '.hs', R + b); print('laid', b)
