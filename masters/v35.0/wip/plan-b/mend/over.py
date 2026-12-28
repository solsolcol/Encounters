"""over.py : do the other accepted pieces of these chapters still lie once my seven are in? A private copy of every file any of them touches, my seven laid, then each of the others tried (git apply --check), then --3way to see whether it is only its place that moved"""
import os, re, subprocess, shutil, glob
M = os.path.dirname(os.path.abspath(__file__)); R = '/home/user/Encounters'; S = os.path.abspath(M + '/../../..'); Q = M + '/ov'
sh = lambda *a, **k: subprocess.run(a, capture_output=True, text=True, **k); env = {**os.environ, 'GIT_CEILING_DIRECTORIES': M}
if os.path.isdir(Q): shutil.rmtree(Q)
os.makedirs(Q); G = lambda *a: sh('git', '-C', Q, '-c', 'user.name=x', '-c', 'user.email=x@x', *a, env=env); G('init', '-q')
A = sorted(glob.glob(S + '/accepted/*.diff')) + sorted(glob.glob(S + '/ag/h-owed/hand/3*.diff')); mine = [f'{M}/final/{k}.diff' for k in ('e5c3', 'e5c1', 'e4c4', 'e4c5', 'e4c1', 'e4c3', 'e5c2')]
names = lambda p: [l[6:].strip() for l in open(p, encoding='utf-8', errors='replace') if l.startswith(('+++ b/', '--- a/'))]
for f in sorted({n for p in A + mine for n in names(p)}):
    r = subprocess.run(['git', '-C', R, 'show', 'HEAD:' + f], capture_output=True)
    if r.returncode == 0: os.makedirs(os.path.dirname(f'{Q}/{f}') or Q, exist_ok=True); open(f'{Q}/{f}', 'wb').write(r.stdout)
G('add', '-A'); G('commit', '-q', '-m', 'as it is')
for p in mine: r = G('apply', p); r.returncode and print('MINE DOES NOT LAY', p, r.stderr[:200])
G('add', '-A'); G('commit', '-q', '-m', 'mine')
K = ('e5c3', 'e5c1', 'e4c4', 'e4c5', 'e4c1', 'e4c3', 'e5c2')
for p in A:
    n = names(p); t = {k for k in K for x in n if k in x or {'e5c3': 'v31.0', 'e5c1': 'v29.0', 'e4c4': 'v27.0', 'e4c5': 'v28.0', 'e4c3': 'v26.0', 'e5c2': 'v30.0'}.get(k, '#') in x}
    if not t: continue
    parts = [f'--include=masters/*', '--include=tools/*', '--include=docs/*', '--include=src/main.js', '--include=src/films/*', '--include=src/people/*', '--include=src/chapters/e4/e4c1.js']; c = G('apply', '--check', p); d = G('apply', '--check', *parts, p)
    print(os.path.relpath(p, S).ljust(52), ','.join(sorted(t)), '| whole:', 'lies' if not c.returncode else 'no: ' + ' ; '.join(re.sub(r'^error: ', '', l)[:90] for l in c.stderr.splitlines()[:2]), '| its parts:', 'lie' if not d.returncode else 'NO: ' + ' ; '.join(re.sub(r'^error: ', '', l)[:90] for l in d.stderr.splitlines()[:3]))
