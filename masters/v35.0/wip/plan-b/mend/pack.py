"""pack.py : the seven chapters' final diffs in PLAN-C's form, each alone over git's HEAD: the parts and the chapter's file (mend/final/<key>.diff), the rows for the net (allow/rows/<key>-<n>.json), the motion check's own lists (known/<key>/*.json, and the movement's allow.json where there is one)
   ag/plan-b/final/<key>.diff, all7.diff; every one tried on the project (git apply --check) and laid in a private copy, where the file it makes is held against mend/final/<key>.js"""
import os, sys, subprocess, shutil, hashlib
M = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(os.path.dirname(M), 'final'); R = '/home/user/Encounters'; P = F + '/p'
KEYS = ['e5c3', 'e5c1', 'e4c4', 'e4c5', 'e4c1', 'e4c3', 'e5c2']; N = {'e5c3': 2, 'e5c1': 2, 'e5c2': 2}
sh = lambda *a, **k: subprocess.run(a, capture_output=True, text=True, **k); src = lambda k: f'src/chapters/{k[:2]}/{k}.js'; sha = lambda p: hashlib.sha1(open(p, 'rb').read()).hexdigest()[:12]
if os.path.isdir(P): shutil.rmtree(P)
os.makedirs(P); env = {**os.environ, 'GIT_CEILING_DIRECTORIES': F}; G = lambda *a: sh('git', '-C', P, '-c', 'user.name=x', '-c', 'user.email=x@x', '-c', 'core.autocrlf=false', *a, env=env); G('init', '-q'); T = {}
for k in KEYS:
    d = open(f'{M}/final/{k}.diff', encoding='utf-8').read(); T[k] = [l[6:] for l in d.splitlines() if l.startswith('+++ b/')]
    L = {f'tools/net/allow/{k}-{N.get(k, 1)}.json': f'{M}/allow/rows/{k}-{N.get(k, 1)}.json'}
    if k in N: L[f'tools/net/allow/{k}-1.json'] = f'{M}/lists/{k}/tools/net/allow/{k}-1.json'; L[f'tools/filmcheck/{k}/allow.json'] = f'{M}/lists/{k}/tools/filmcheck/{k}/allow.json'
    for s in ('', '-phone'):
        q = f'{M}/known/{k}/baseline{s}.json'; L[f'tools/filmcheck/{k}/baseline{s}.json'] = q if os.path.exists(q) else f'{M}/lists/{k}/tools/filmcheck/{k}/baseline{s}.json'
    T[k] = (T[k], L)
for k, (S, L) in T.items():
    for f in S + list(L):
        r = subprocess.run(['git', '-C', R, 'show', 'HEAD:' + f], capture_output=True)
        if r.returncode == 0: os.makedirs(os.path.dirname(f'{P}/{f}'), exist_ok=True); open(f'{P}/{f}', 'wb').write(r.stdout)
G('add', '-A'); G('commit', '-q', '-m', 'as it is'); bad = 0
for k, (S, L) in T.items():
    r = sh('git', '-C', P, 'apply', f'{M}/final/{k}.diff', env=env)
    if r.returncode: print(k, 'DOES NOT LAY:', r.stderr[:400]); bad = 1; continue
    for f, q in L.items():
        if not os.path.exists(q): print(k, 'MISSING', q); bad = 1; continue
        os.makedirs(os.path.dirname(f'{P}/{f}'), exist_ok=True); shutil.copyfile(q, f'{P}/{f}')
    G('add', '-A', '-N', '.'); d = G('diff', '--', *S, *L).stdout; open(f'{F}/{k}.diff', 'w', encoding='utf-8').write(d); c = sh('git', '-C', R, 'apply', '--check', f'{F}/{k}.diff'); bad |= c.returncode
    w = sha(f'{P}/{src(k)}'); bad |= w != sha(f'{M}/final/{k}.js'); print(f"{k} {hashlib.sha1(subprocess.run(['git', '-C', R, 'show', 'HEAD:' + src(k)], capture_output=True).stdout).hexdigest()[:12]} -> {w} {'as made' if w == sha(f'{M}/final/{k}.js') else 'NOT THE FILE MADE'} · {d.count(chr(10) + '+++ ') + d.startswith('+++ ')} files, {len(d)} letters · {'lies on the tip' if not c.returncode else 'DOES NOT LIE: ' + c.stderr[:200]}")
open(F + '/all7.diff', 'w', encoding='utf-8').write(''.join(open(f'{F}/{k}.diff', encoding='utf-8').read() for k in KEYS if os.path.exists(f'{F}/{k}.diff'))); c = sh('git', '-C', R, 'apply', '--check', F + '/all7.diff'); print('all7:', 'lies' if not c.returncode else c.stderr[:300]); sys.exit(1 if bad or c.returncode else 0)
