# tools/face/voice/lips55.py · THE NEW LIPS IN THE FORM THE FINALE ALREADY READS (R170, docs/V34.0-FACES-PLAN.md step 2): a finished line's lips (speak.py) written as four letters twenty-five times a second (jaw, wide,
#   round, press: a_talk.js LIP55, read by c_zface.js lipsAt), so the faces the game has speak them with no new shape and no new code. The curve is FITTED to the movement, so a quick lip keeps its height; a mouth that
#   must shut is held shut; each line is then read back through a copy of the game's own reader on that person's own head and told in millimetres.
#     python3 tools/face/voice/lips55.py [--share 0.8] [--out lips55.json] [--into masters/v33.0/parts/a_talk.js] <line> ...
import os, sys, re, json, subprocess, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from net import HOME, HERE, REPO
from scipy.optimize import lsq_linear
HEADS = {'ch': 'p55cherylh', 'zv': 'p55zavh', 'ck': 'p55clerk'}; _H = {}
class Ours:                                            # one of the game's own heads, its lips measured as the actor's are: what the jaw moves most near the mouth's middle, and what stands just above it unmoved
    def __init__(s, k):
        src, f = f'{REPO}/assets/{k}.glb', f'{HOME}heads/{k}.json'; os.makedirs(HOME + 'heads', exist_ok=True)
        if not os.path.exists(f) or os.path.getmtime(f) < os.path.getmtime(src): subprocess.run(['node', HERE + '/headdump.cjs', src, f], check=True, capture_output=True)
        q = [r for r in json.load(open(f)) if r['node'] == 'face'][0]; s.pos = np.array(q['pos']).reshape(-1, 3) * 1000; s.S = np.stack([np.array(t).reshape(-1, 3) * 1000 for t in q['shapes']]); J = s.S[1]; mv = np.linalg.norm(J, axis=1)
        cx = np.median(s.pos[mv > mv.max() * 0.8, 0]); front = s.pos[:, 2] > np.percentile(s.pos[:, 2], 75); mid = (np.abs(s.pos[:, 0] - cx) < 9) & front; lo = np.where(mid & (-J[:, 1] > 0.75 * (-J[:, 1]).max()))[0]; top = s.pos[lo, 1].max(); s.lo = lo[s.pos[lo, 1] > top - 1.5]
        s.up = np.where(mid & (np.abs(J[:, 1]) < 0.12 * (-J[:, 1]).max()) & (s.pos[:, 1] > top - 1.5) & (s.pos[:, 1] < top + 4))[0]; s.g0 = 0.0; s.g0 = float(s.gap(np.zeros((1, 4)))[0]); s.most = float(s.gap(np.array([[1, 0, 0, 0]]))[0])
    def gap(s, W): d = lambda v: np.tensordot(W, s.S[1:5, v, 1], 1); return (s.pos[s.up, 1] + d(s.up)).min(1) - (s.pos[s.lo, 1] + d(s.lo)).max(1) - s.g0
def head(k): return _H.setdefault(k[:2], Ours(HEADS[k[:2]]))
def played(S, t):                                      # the game's own reader (c_zface.js lipsAt and faceLay): the four shapes at moments t
    n = len(S) // 4; A = np.array([[int(S[j * 4 + c], 16) for c in range(4)] for j in range(n)], float); f = t * 25; i = np.floor(f).astype(int); k = (f - i)[:, None]; k2, k3 = k * k, k * k * k; at = lambda j: np.where(((j >= 0) & (j < n))[:, None], A[np.clip(j, 0, n - 1)], 0)
    o = ((1 - 3 * k + 3 * k2 - k3) * at(i - 1) + (4 - 6 * k2 + 3 * k3) * at(i) + (1 + 3 * k + 3 * k2 - 3 * k3) * at(i + 1) + k3 * at(i + 2)) / 90; o[(i >= n - 1) | (t < 0)] = 0; fr = 1 - 0.85 * o[:, 3]; return np.stack([o[:, 0] * 0.80 * fr, o[:, 1] * 0.75 * fr, o[:, 2] * 0.85 * fr, o[:, 3] * 0.95], 1)
def basis(t, n):
    f = t * 25; i = np.floor(f).astype(int); k = f - i; B = np.zeros((len(t), n))
    for d, q in zip((-1, 0, 1, 2), ((1 - k) ** 3 / 6, (4 - 6 * k ** 2 + 3 * k ** 3) / 6, (1 + 3 * k + 3 * k ** 2 - 3 * k ** 3) / 6, k ** 3 / 6)): j = i + d; m = (j >= 0) & (j < n); B[np.where(m)[0], j[m]] += q[m]
    return B
def fit(y, B, lam=0.02):
    n = B.shape[1]; D = np.diff(np.eye(n), 2, axis=0) * lam; a = np.round(lsq_linear(np.vstack([B / 15, D / 15]), np.concatenate([y, np.zeros(n - 2)]), (0, 15)).x)
    for _ in range(3):                                 # rounded, then each letter settled against its neighbours
        for j in range(n):
            s = np.where(B[:, j] > 0)[0]
            if len(s): e = [(((B[s] @ np.where(np.arange(n) == j, v, a)) / 15 - y[s]) ** 2).sum() for v in (max(a[j] - 1, 0), a[j], min(a[j] + 1, 15))]; a[j] = np.clip(a[j] + np.argmin(e) - 1, 0, 15)
    return a.astype(int)
def write(key, share):
    h = head(key); Z = np.load(f'{HOME}faces/{key}.npz'); N = [str(q) for q in Z['names']]; W = Z['w']; g = Z['lip']; t = np.arange(len(g)) / 60; c = lambda *q: sum(W[:, N.index(x)] for x in q)
    want = np.clip(g * share, 0, h.most * 0.74); sh = np.clip((1.0 - g) / 1.4, 0, 1); press = 0.55 * sh; wide = np.clip(0.55 * c('mouthStretchLeft', 'mouthStretchRight', 'mouthSmileLeft', 'mouthSmileRight'), 0, 0.9) * (1 - 0.6 * sh); rnd = np.clip(1.05 * c('mouthPucker') + 0.55 * c('mouthFunnel'), 0, 0.95); jaw = np.clip(want / h.most / 0.80 / (1 - 0.85 * press), 0, 1) * (1 - sh)
    n = int(np.ceil(t[-1] * 25)) + 1; B = basis(t, n); A = [fit(y, B) for y in (jaw, wide, rnd, press)]; S = ''.join(f'{A[0][i]:x}{A[1][i]:x}{A[2][i]:x}{A[3][i]:x}' for i in range(n)); L = json.loads(str(Z['say'])); G = h.gap(played(S, t)); P = [q for q in L['p'] if q['p'] in 'PBM']
    r = [float(G[(t > q['t'] - 0.15) & (t < q['t'] + 0.03)].min()) for q in P if ((t > q['t'] - 0.15) & (t < q['t'] + 0.03)).any()]; return S, dict(shut=sum(x < 1 for x in r), of=len(r), opens=float(np.percentile(G, 95)), follows=float(np.corrcoef(G, g)[0, 1]))
if __name__ == '__main__':
    A = sys.argv[1:]; opt = lambda n, d=None: (A.pop(A.index(n) + 1), A.remove(n))[0] if n in A else d; share = float(opt('--share', '0.8')); out = opt('--out'); into = opt('--into'); O, T = {}, []
    for k in A: O[k], r = write(k, share); T.append(r); print(f"{k}: {r['shut']} of {r['of']} p b m shut, opens {r['opens']:.1f} mm, follows the actor {r['follows']:.2f}, {len(O[k])} letters", flush=True)
    if T: print(f"{len(T)} lines: {sum(r['shut'] for r in T)} of {sum(r['of'] for r in T)} shut, opens {np.mean([r['opens'] for r in T]):.1f} mm, follows {np.mean([r['follows'] for r in T]):.2f}")
    if out: json.dump(O, open(out, 'w'))
    if into:
        s = open(into, encoding='utf-8').read()
        for k, S in O.items(): s, n = re.subn(r"(\b" + k + r":\s*')[0-9a-f]*(')", lambda m: m.group(1) + S + m.group(2), s); assert n == 1, (k, n)
        open(into, 'w', encoding='utf-8').write(s); print('written into', into)
