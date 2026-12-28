#!/usr/bin/env python3
"""rebase.py <old live> <new live>: t6 (the joined whole and mine, over the old live build) laid over the new live one, in git's objects first, then only the files that differ written into t6. Where the engine's main.js meets twice, the live build's side stands (LENS' own newer words). w/base-t6.txt becomes the tree under mine"""
import subprocess, re, sys, os, pathlib
H = pathlib.Path('/tmp/claude-0/s/917798009212/scratchpad/ag/him'); T6 = H / 't6'; E = dict(os.environ, GIT_AUTHOR_NAME='x', GIT_AUTHOR_EMAIL='x@x', GIT_COMMITTER_NAME='x', GIT_COMMITTER_EMAIL='x@x')
g = lambda *a, inp=None, env=None: subprocess.run(['git', *a], cwd=T6, capture_output=True, input=inp, env=env or E)
s = lambda *a, **k: g(*a, **k).stdout.decode().strip()
old, new = s('rev-parse', sys.argv[1]), s('rev-parse', sys.argv[2])
False and g('add', '-A', '--', '.', ':!node_modules', ':!tools/net', ':!masters/v35.0/wip'); mine = sys.argv[3] if len(sys.argv) > 3 else s('write-tree'); base = sys.argv[4] if len(sys.argv) > 4 else (H / 'w/base-t6.txt').read_text().strip()
def over(tree):
    c = s('commit-tree', tree, '-p', old, '-m', 'loose'); r = g('-c', 'merge.renames=false', 'merge-tree', '--write-tree', '--name-only', '--merge-base=' + old, new, c).stdout.decode().split('\n'); t = r[0]; bad = []
    for q in r[1:]:
        if not q.strip(): break
        bad.append(q.strip())
    idx = str(H / 'w/irb'); e = dict(E, GIT_INDEX_FILE=idx); pathlib.Path(idx).unlink(missing_ok=True); g('read-tree', t, env=e)
    for f in bad:
        if f.startswith('src/chapters/') or f.endswith('a_twins.js'): b = s('rev-parse', new + ':' + f); g('update-index', '--add', '--cacheinfo', '100644,' + b + ',' + f, env=e); print('  ', f, ': made again by its assembler'); continue
        x = g('show', t + ':' + f).stdout.decode().split('\n'); n = 0; w = 0; y = []
        for l in x:
            if w == 0 and l.startswith('<<<<<<< '): w = 1; n += 1; continue
            if w == 1 and l == '=======': w = 2; continue
            if w == 2 and l.startswith('>>>>>>> '): w = 0; continue
            if w != 2: y.append(l)
        y = '\n'.join(y); b = s('hash-object', '-w', '--stdin', inp=y.encode()); g('update-index', '--add', '--cacheinfo', '100644,' + b + ',' + f, env=e); print('  ', f, ':', n, 'places, the live side')
    return s('write-tree', env=e)
print('the whole over it:'); B = over(base); print('mine over it:'); M = over(mine); print('base', B, 'mine', M)
L = [l.split('\t') for l in s('diff', '--name-status', '--no-renames', mine, M, '--', '.', ':!masters/v35.0/wip', ':!tools/net', ':!src/chapters').split('\n') if l]
k = 0
for st, f in L:
    p = T6 / f
    if f.startswith(('src/chapters/', 'tools/net/', 'masters/v35.0/wip/')): continue
    p.unlink(missing_ok=True)
    if st != 'D': p.parent.mkdir(parents=True, exist_ok=True); p.write_bytes(g('cat-file', 'blob', M + ':' + f).stdout); k += 1
print(k, 'files written', flush=True); (H / 'w/base-t6.txt').write_text(B + '\n'); (H / 'w/live-t6.txt').write_text(new + '\n')
