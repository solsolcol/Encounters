#!/usr/bin/env python3
"""e3tree.py · EPISODE 5 CHAPTER 3 WITH HIM IN IT over the live build, in git's objects only. Mine for e5c3 = my files as they stand in t6 (whole where the live build has none or the same as its base; joined by git where both changed; three lists told again by hand: build.py, docs/SEAMS.md, tools/face/pass.json), the face engine as HEADS and I have it; then the hotel director's own pieces over it.
Writes w/him-e5c3.diff (mine alone, over the live build), w/ask + w/himall.txt (everything, for the machine)"""
import subprocess, os, re, json, pathlib, sys
S = '/tmp/claude-0/s/917798009212/scratchpad'; H = S + '/ag/him'; W = H + '/w'; D = S + '/ag/dir3/OUT'; T6 = H + '/t6'; E = dict(os.environ); LIVE = open(W + '/live-t6.txt').read().strip(); BASE = open(W + '/base-t6.txt').read().strip()
def g(*a, inp=None, env=None, ok=False):
    r = subprocess.run(['git', *a], cwd=T6, capture_output=True, input=inp, env=env or E)
    if r.returncode and not ok: sys.exit('git ' + ' '.join(a)[:120] + ': ' + r.stderr.decode()[-300:])
    return r.stdout
g('add', '-A', '--', '.', ':!node_modules', ':!tools/net', ':!masters/v35.0/wip', ok=True); T = g('write-tree').decode().strip(); X = dict(E, GIT_INDEX_FILE=W + '/i3'); pathlib.Path(W + '/i3').unlink(missing_ok=True); g('read-tree', LIVE, env=X)
def blob(t, f): r = subprocess.run(['git', 'cat-file', 'blob', t + ':' + f], cwd=T6, capture_output=True); return r.stdout if r.returncode == 0 else None
def put(f, b, m='100644'): h = g('hash-object', '-w', '--stdin', inp=b).decode().strip(); g('update-index', '--add', '--cacheinfo', f'{m},{h},{f}', env=X)
skip = ('src/chapters/', 'masters/v32.0/', 'assets/faces-e5c4', 'masters/v34.0/faces/chapters/e5c4', 'masters/v34.0/faces/data/e5c4', 'masters/v34.0/faces/notes/e5c4', 'tools/filmcheck/films/e5c4', 'masters/v31.0/parts/a_twins', 'tools/face/voice/')
L = [f for f in g('diff', '--name-only', '--no-renames', BASE, T, '--', '.', ':!masters/v35.0/wip', ':!tools/net').decode().split('\n') if f and not f.startswith(skip) and not re.match(r'assets/p\w+hf\.glb$', f) and f not in ('build.py', 'docs/SEAMS.md', 'tools/face/pass.json')] + [f for f in g('ls-tree', '-r', '--name-only', T, '--', 'src/faces').decode().split('\n') if f] + ['tools/face/listpack.mjs', 'tools/face/facecheck']      # (HEADS' two: his near file is packed by the one and read by the other)
for f in dict.fromkeys(L):
    a, b, c = blob(LIVE, f), blob(BASE, f), blob(T, f)
    if c is None: continue
    if a is None or a == b or f.startswith('src/faces/'): put(f, c); continue
    for n, v in (('a', a), ('b', b or b''), ('c', c)): open(f'{W}/m3.{n}', 'wb').write(v)
    r = subprocess.run(['git', 'merge-file', '-p', W + '/m3.a', W + '/m3.b', W + '/m3.c'], capture_output=True); print('joined', f, 'MEETS ' + str(r.returncode) if r.returncode else ''); put(f, r.stdout)
def one(s, a, b):
    if b in s: return s
    assert s.count(a) == 1, (s.count(a), a[:100]); return s.replace(a, b)
b = blob(LIVE, 'build.py').decode(); mine = blob(T, 'build.py').decode(); rows = [l for l in mine.split('\n') if l.startswith("    'p53faces':") or l.startswith("    'p55zavn':")]; at = next(l for l in b.split('\n') if l.startswith("    'p55zavh':")); b = one(b, at + '\n', at + '\n' + '\n'.join(rows) + '\n')
b = one(b, "'p55zav', 'p55zavh', 'p55drv'", "'p55zav', 'p55zavh', 'p55zavn', 'p55drv'")
if "'p53faces', 'p53desmond'" not in b: b = one(b, "'p53desmond', 'p53desmondh',", "'p53faces', 'p53desmond', 'p53desmondh',")
put('build.py', b.encode()); m = blob(T, 'docs/SEAMS.md').decode(); s = blob(LIVE, 'docs/SEAMS.md').decode(); row = [l for l in m.split('\n') if 'hundred-and-twenty-second' in l]
assert len(row) == 1, len(row); s = s.rstrip('\n') + ('' if row[0] in s else '\n' + row[0]) + '\n'; put('docs/SEAMS.md', s.encode())
pm, pl = json.loads(blob(T, 'tools/face/pass.json')), json.loads(blob(LIVE, 'tools/face/pass.json')); k = [q for q in pm if 'zavn' in str(pm[q].get('file'))]; assert k; k = k[-1:]; pl[k[0]] = pm[k[0]]; print('its pass', k[0][:12], pm[k[0]].get('file')); txt = blob(LIVE, 'tools/face/pass.json').decode(); ind = 1 if txt.split('\n')[1].startswith(' "') else 2; put('tools/face/pass.json', (json.dumps(pl, indent=ind, ensure_ascii=False) + '\n').encode())
M = g('write-tree', env=X).decode().strip(); open(W + '/him-e5c3.diff', 'wb').write(g('diff', '--no-renames', '--binary', LIVE, M, '--', '.', ':!masters/v35.0/wip')); print('mine for e5c3', M, os.path.getsize(W + '/him-e5c3.diff'), 'bytes')
if '--alone' not in sys.argv:
    for f in ('dir3.diff', 'dir3-engine.diff'):
        r = subprocess.run(['git', 'apply', '--cached', '--3way', '--whitespace=nowarn', D + '/' + f], cwd=T6, capture_output=True, env=X); t = [l for l in r.stderr.decode().split('\n') if l and not re.search('cleanly|Falling back|^Performing', l)]; print(f, 'laid' if r.returncode == 0 else 'MEETS', *t[:6])
    # (the check's page: he and I made the same mend, in other words: mine stands)
    for l in g('ls-files', '-u', 'tools/filmcheck/page.js', env=X).decode().split('\n'):
        if l: q = l.split('\t')[0].split(' '); open(f'{W}/m3.{q[2]}', 'wb').write(g('cat-file', 'blob', q[1]))
    if g('ls-files', '-u', 'tools/filmcheck/page.js', env=X): r = subprocess.run(['git', 'merge-file', '-p', '--ours', W + '/m3.2', W + '/m3.1', W + '/m3.3'], capture_output=True); g('update-index', '--force-remove', 'tools/filmcheck/page.js', env=X); put('tools/filmcheck/page.js', r.stdout)
    put('masters/v31.0/parts/c_zzbthrow.js', open(D + '/with-him/c_zzbthrow.js', 'rb').read()); u = g('ls-files', '-u', env=X).decode().split('\n')
    if any(u): print('MEETS', sorted({q.split('\t')[-1] for q in u if q})); sys.exit(1)
A = g('write-tree', env=X).decode().strip(); open(W + '/e3.txt', 'w').write(A); print('everything', A)
import shutil, hashlib; K = W + '/ask'; shutil.rmtree(K, ignore_errors=True); os.makedirs(K); no = [':!src/chapters', ':!assets/*.glb', ':!assets/audio', ':!assets/audio-opus', ':!tools/net/*.json.gz', ':!*.npy']; open(K + '/all.diff', 'wb').write(g('diff', '--no-renames', '--binary', LIVE, A, '--', '.', ':!masters/v35.0/wip', *no)); need = [f for f in g('diff', '--name-only', LIVE, A, '--', 'assets').decode().split('\n') if re.search(r'glb$|audio', f)]
open(K + '/need.txt', 'w').write(''.join(hashlib.sha256(blob(A, f)).hexdigest() + '  ' + f + '\n' for f in need)); open(K + '/live.txt', 'w').write(LIVE + '\n'); shutil.copy(W + '/gap/gap.js', K); subprocess.run(f"tar cJf {W}/all.txz -C {W} ask && base64 -w 200 {W}/all.txz > {W}/himall.txt", shell=True, check=True); print(os.path.getsize(K + '/all.diff'), 'bytes of diff,', len(need), 'files needed,', os.path.getsize(W + '/himall.txt'), 'sent,', hashlib.md5(open(W + '/all.txz', 'rb').read()).hexdigest()[:12])
