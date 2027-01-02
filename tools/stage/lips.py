#!/usr/bin/env python3
"""lips.py [<place> ...] [--dry] · THE SLITS OF THE MODELLED PLACES CLOSED, in the models already lit (2 Jan 2027). A box of the kit (kit.box) with a cut edge stopped its sides short of every edge, also where the face beyond was not drawn: a post stood a cut's width over its floor and one saw the floor through it, a slab hung under its planks.
The kit is right since; here each place is built twice, as its model stands (LIPS=old) and as it must be, piece by piece the same, and every point that lies elsewhere is moved in the game's own file: the light, the paint and the number of triangles stay as they are. No place named: every place of tools/stage/surf.py. That a file is still what its set builds is asked of its own points (tools/stage/lips.mjs)."""
import glob, json, os, re, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); BP = '/home/user/bpyenv/bin/python'; W = '/tmp/lips'
if len(sys.argv) > 2 and sys.argv[1] == '--one':      # one building of one set: every piece's points, one after another
    import runpy, numpy as np; sys.path[:0] = [os.path.join(R, 'tools/stage'), os.path.dirname(os.path.abspath(sys.argv[2]))]; out = sys.argv[3]; f = os.path.abspath(sys.argv[2]); import kit; ALL = []; o = kit.Set.__init__
    def init(s, *a, **k): o(s, *a, **k); ALL.append(s)
    kit.Set.__init__ = init; sys.argv = [f, 'none']
    try: runpy.run_path(f, run_name='__main__')
    except SystemExit as e: print('left with', str(e)[:160])
    C = [c for s in ALL for c in s.C]; np.savez(out, p=np.concatenate([np.asarray(c[1], 'f8') for c in C]) if C else np.zeros((0, 3)), w=np.concatenate([np.asarray(c[5], 'f4').reshape(-1, 3) for c in C]) if C else np.zeros((0, 3)), n=np.array([len(c[1]) for c in C], 'i4')); print('PIECES', len(C)); sys.exit(0)
import numpy as np
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.join(R, 'tools/stage')); from surf import SETS; SETS = {**SETS, 'sgbus': ('e3c3/street/bus.py', 'X=1', ['ph_sgbus'], 0)}
dry = '--dry' in sys.argv; A = [a for a in sys.argv[1:] if a != '--dry'] or list(SETS); odd = [a for a in A if a not in SETS]
if odd: sys.exit('NO SUCH PLACE: ' + ' '.join(odd) + '\n' + ' '.join(SETS))
os.makedirs(W, exist_ok=True)
def one(a):
    f, e, k, _ = SETS[a]; N = []
    for w in ('old', 'new'):
        o = '%s/%s-%s.npz' % (W, a, w); r = subprocess.run([BP, '-I', os.path.abspath(__file__), '--one', 'masters/up/' + f, o], cwd=R, capture_output=True, text=True, timeout=900, env={**os.environ, **dict(x.split('=', 1) for x in e.split()), 'LIPS': w})
        if 'PIECES' not in r.stdout: print('NOT BUILT', a, (r.stdout + r.stderr).strip().split('\n')[-1][:200], flush=True); return None
        N.append(np.load(o))
    a_, b_ = N
    if len(a_['n']) != len(b_['n']) or (a_['n'] != b_['n']).any():      # (a side no higher than its own cut was not laid at all: it is there now. The others are still met, in their order, by their number of points, the way they look and where they stand)
        oa, ob = np.r_[0, np.cumsum(a_['n'])], np.r_[0, np.cumsum(b_['n'])]; K = []; j = 0
        for i in range(len(a_['n'])):
            while j < len(b_['n']) and not (b_['n'][j] == a_['n'][i] and np.abs(a_['w'][oa[i]:oa[i + 1]] - b_['w'][ob[j]:ob[j + 1]]).max() < 1e-3 and np.abs(a_['p'][oa[i]:oa[i + 1]] - b_['p'][ob[j]:ob[j + 1]]).max() < .16): j += 1
            if j == len(b_['n']): print('OTHER PIECES, light it again:', a, f, e, len(a_['n']), len(b_['n']), flush=True); return None
            K.append(np.arange(ob[j], ob[j + 1])); j += 1
        print('%-8s %d small sides were never laid: they come when it is lit again' % (a, len(b_['n']) - len(a_['n'])), flush=True); K = np.concatenate(K); b_ = dict(p=b_['p'][K], n=a_['n'])
    d = np.abs(a_['p'] - b_['p']).max(1); print('%-8s %6d pieces %7d points %6d of them move, by %.1f cm at the most' % (a, len(a_['n']), len(d), (d > 1e-7).sum(), 100 * d.max() if len(d) else 0), flush=True)
    for q, n in (('old', a_['p']), ('new', b_['p']), ('way', a_['w'])): np.asarray(n, '<f4').tofile('%s/%s.%s' % (W, a, q))
    return dict(i=a, set=f, env=e, key=k[0])
with ThreadPoolExecutor(3) as T: L = [x for x in T.map(one, A) if x]
json.dump(L, open(W + '/list.json', 'w')); sys.exit(subprocess.run(['node', 'tools/stage/lips.mjs', *(['--dry'] if dry else [])], cwd=R).returncode)
