#!/usr/bin/env python3
"""lab7.py [copy]: THE TWO CHAPTERS HE IS NEWLY DECLARED IN (e5c1, e5c2): lab270.py's way over my own copy t7. A LAB FOR MY OWN FILES on the most whole copy of e5c3 there is (HEADS2's t270: the tip, the director's landing, the nine heads' engine, Pim), read through an index of my own, his untouched; over it my newest src/people. Packed for the first machine as ever (w/ask, w/himall.txt)"""
import subprocess, os, sys, pathlib, shutil, hashlib
S = '/tmp/claude-0/s/917798009212/scratchpad'; H = S + '/ag/him'; W = H + '/w'; T6 = H + '/t6'; C = sys.argv[1] if len(sys.argv) > 1 else H + '/t7'
def g(*a, cwd=C, inp=None, env=None, ok=False):
    r = subprocess.run(['git', *a], cwd=cwd, capture_output=True, input=inp, env=env or os.environ)
    if r.returncode and not ok: sys.exit('git ' + ' '.join(a)[:140] + ': ' + r.stderr.decode()[-400:])
    return r.stdout
HEAD = g('rev-parse', 'HEAD').decode().strip(); own = os.path.realpath(os.path.join(C, g('rev-parse', '--git-path', 'index').decode().strip())); idx = W + '/i7'; shutil.copy2(own, idx); X = dict(os.environ, GIT_INDEX_FILE=idx)
part = ['src', 'masters/v29.0', 'masters/v30.0', 'masters/v31.0', 'masters/v34.0/faces', 'masters/v35.0/him', 'build.py', 'chaptertest.mjs', 'tools', 'assets', 'docs/SEAMS.md', 'docs/FACE-STANDARD.md']
r = subprocess.run(['git', 'add', '-A', '--', *part, ':!tools/net'], cwd=C, capture_output=True, env=X); print('add', r.returncode, r.stderr.decode()[-200:])
for f in ('him', 'himself', 'himsit'):
    h = g('hash-object', '-w', '--stdin', cwd=T6, inp=open(f'{T6}/src/people/{f}.mjs', 'rb').read()).decode().strip(); g('update-index', '--add', '--cacheinfo', f'100644,{h},src/people/{f}.mjs', env=X)
A = g('write-tree', env=X).decode().strip(); HEAD = g('rev-parse', os.environ.get('LIVE', 'HEAD')).decode().strip(); no = [':!src/chapters', ':!assets/*.glb', ':!assets/audio', ':!assets/audio-opus', ':!tools/net', ':!*.npy', ':!masters/v35.0/wip', ':!docs/inventory', ':!tools/farm', ':!docs', ':!assets/p52*', ':!assets/faces-e5c2.json', ':!masters/v31.0/people', ':!masters/v32.0/people', ':!masters/v34.0/faces']; K = W + '/lab/ask'; shutil.rmtree(K, ignore_errors=True); os.makedirs(K)
open(K + '/all.diff', 'wb').write(g('diff', '--no-renames', '--binary', HEAD, A, '--', '.', *no)); need = [f for f in g('diff', '--no-renames', '--name-only', HEAD, A, '--', 'assets').decode().split('\n') if f and (f.endswith('.glb') or 'audio' in f or f.startswith('assets/p52') or f.endswith('faces-e5c2.json'))]
blob = lambda f: subprocess.run(['git', 'cat-file', 'blob', A + ':' + f], cwd=C, capture_output=True); L = []
for f in need:
    b = blob(f)
    if b.returncode == 0: L.append(hashlib.sha256(b.stdout).hexdigest() + '  ' + f)
open(K + '/need.txt', 'w').write('\n'.join(L) + '\n'); open(K + '/live.txt', 'w').write(HEAD + '\n'); shutil.copy(W + '/gap/gap.js', K)
subprocess.run(f"tar cJf {W}/lab/all.txz -C {W}/lab ask && base64 -w 200 {W}/lab/all.txz > {W}/lab/himall.txt", shell=True, check=True); print(HEAD[:8], A[:8], os.path.getsize(K + '/all.diff'), 'bytes', os.path.getsize(W + '/lab/himall.txt'), 'sent', len(L), 'files needed:', ' '.join(l.split('/')[-1] for l in L)[:300])
