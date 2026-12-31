"""nearsheet.py <folder of round pictures, with each chapter's where.txt> <folder with <chapter>.places.json> <out.jpg> [build folder, another build folder ...] : PLACES LOOKED AT FROM NEAR. <chapter>.places.json: { "<place>.<hour>": [[a name, the lens x, y, z, what it looks at x, y, z, degrees], ..] } (spots.py writes them): for each a moment of the chapter's own films
   that stands in that place at that hour; one small picture each, one row a build, its name on it."""
import sys, os, json, glob, subprocess, numpy as np, cv2
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); SB, D, OUT, *BLD = sys.argv[1:]; BLD = BLD or [os.environ.get('ENC_DIST', R + '/dist')]; jobs = []; names = []
for f in sorted(glob.glob(D + '/*.places.json')):
    c = os.path.basename(f)[:-12]; W = [l.split() for l in open(f'{SB}/{c}/where.txt')]; L = {}
    for k, q in json.load(open(f)).items():
        n, h = k.split('.'); m = next((w for w in W if w[1] == n and w[2] == h and '-opening-' in w[0]), None) or next((w for w in W if w[1] == n and w[2] == h), None) or next((w for w in W if w[1] == n), None)
        if not m: print(c, k, 'in no picture of his films'); continue
        _, film, _, t = (m[0].split('-') + [''])[:4]; L.setdefault(f'{film}={t}', []).extend(q); names += [(c, v[0]) for v in q]
    if L:
        by = {}; [by.setdefault(q.split('=')[0], []).append(float(q.split('=')[1])) for q in L]; json.dump(L, open(f'{D}/{c}.lens.json', 'w'))
        for i, b in enumerate(BLD): os.makedirs(f'{D}/p{i}', exist_ok=True); jobs.append((c, i, b, f'{D}/{c}.lens.json', [f"{q}={','.join('%g' % t for t in sorted(v))}" for q, v in sorted(by.items(), key=lambda q: q[0] != 'opening')]))
def go(j): c, i, b, f, a = j; return subprocess.Popen(['node', R + '/tools/place/see.mjs', c, f'{D}/p{i}', *a], env=dict(os.environ, LENS=f, FAST='1', ALLDRAW='1', AS='1', ENC_DIST=b), stdout=open(f'{D}/p{i}/{c}.log', 'w'), stderr=subprocess.STDOUT)
run = []; todo = list(jobs)
while todo or run:
    while todo and len(run) < int(os.environ.get('LANES', 5)): run.append(go(todo.pop(0)))
    run[0].wait(); run = [q for q in run if q.poll() is None]
rows = []
for i, b in enumerate(BLD):
    T = []
    for c, nm in names:
        a = cv2.imread(f'{D}/p{i}/{c}-near-{nm}.jpg'); a = np.zeros((300, 300, 3), np.uint8) if a is None else a; h, w = a.shape[:2]; s = min(h, w); a = a[(h - s) // 2:(h + s) // 2, (w - s) // 2:(w + s) // 2]; a = cv2.resize(a, (300, 300), interpolation=cv2.INTER_AREA); cv2.putText(a, f'{c} {nm} build {i}', (4, 13), 0, .4, (0, 230, 255), 1, cv2.LINE_AA); T.append(np.pad(a, ((0, 4), (0, 4), (0, 0))))
    rows.append(T)
C = 10; out = []
for j in range(0, len(names), C):
    for T in rows: t = T[j:j + C]; t += [np.zeros((304, 304, 3), np.uint8)] * (C - len(t)); out.append(np.hstack(t))
if out: cv2.imwrite(OUT, np.vstack(out), [1, 88]); print(len(names), 'places,', len(BLD), 'builds', np.vstack(out).shape, 'NEAR_DONE')
