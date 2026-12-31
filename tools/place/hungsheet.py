"""hungsheet.py <folder of round pictures, with each chapter's where.txt> <out folder> [chapter ...] : EVERY LAMP THAT HANGS, SEEN FROM NEAR (31 Dec 2026: a ceiling can had been hung inside a taxi, and it was on no sheet of mine). For each lamp of
   src/place/hang.json a moment of its own place and hour, the lens a metre and a half before it, a little under it; one small picture each, all laid on one sheet with their names. Read: does such a lamp hang in such a place, is it whole, does it touch what holds it?
     /root/mp/bin/python tools/place/hungsheet.py /root/sb-r7 /root/hung            (on the card: ENC_DIST and env.sh as for see.mjs)"""
import sys, os, json, glob, subprocess, numpy as np, cv2
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); SB, OUT, *CHS = sys.argv[1:]; os.makedirs(OUT, exist_ok=True)
H = json.load(open(R + '/src/place/hang.json'))['at']; CHS = CHS or [os.path.basename(f)[:-5] for f in sorted(glob.glob(R + '/tools/place/gaffer/*.json'))]; jobs = []; names = []
for c in CHS:
    G = json.load(open(f'{R}/tools/place/gaffer/{c}.json')); W = [l.split() for l in open(f'{SB}/{c}/where.txt')] if os.path.exists(f'{SB}/{c}/where.txt') else []; L = {}; k0 = 0
    for k, g in G.items():
        if not isinstance(g, dict) or 'lamps' not in g: continue
        n, h = (k.split('.')[0].split('+')[0], (k.split('.') + ['0'])[1] if '.' in k else '0')
        for q in g['lamps']:
            at = q['at']; hk = H.get(','.join('%.2f' % (v + 0.0) for v in at))
            if not hk: continue
            m = next((w for w in W if w[1] == n and w[2] == h), None) ; nm = f"{k.replace('.', '_')}-{hk[0]}-{k0}"; k0 += 1; names.append((c, nm))
            if not m: print(c, k, at, hk[0], 'in no picture of his films'); names.pop(); continue
            _, film, _, t = (m[0].split('-') + [''])[:4]; w = np.array([hk[3], 0, hk[4]], float); a = np.array(at, float); up = a + np.array([0, hk[1] * .5, 0]) + w * (hk[2] * .5 if hk[0] in ('neck', 'cup', 'bat', 'bulk') else 0); e = up - w * 1.15 + np.array([-w[2], 0, w[0]]) * .75 - np.array([0, .42, 0])
            L.setdefault(f'{film}={t}', []).append([nm, *[round(float(v), 3) for v in e], *[round(float(v), 3) for v in up], 58])
    if L: f = f'{OUT}/{c}.json'; json.dump(L, open(f, 'w')); by = {}; [by.setdefault(q.split('=')[0], []).append(float(q.split('=')[1])) for q in L]; jobs.append((c, f, [f"{q}={','.join('%g' % t for t in sorted(v))}" for q, v in sorted(by.items(), key=lambda q: q[0] != 'opening')]))
def go(j): c, f, a = j; return subprocess.Popen(['node', R + '/tools/place/see.mjs', c, OUT, *a], env=dict(os.environ, LENS=f, FAST='1', ALLDRAW='1', AS='1'), stdout=open(f'{OUT}/{c}.log', 'w'), stderr=subprocess.STDOUT)
run = []; todo = list(jobs)
while todo or run:
    while todo and len(run) < 6: run.append(go(todo.pop(0)))
    run[0].wait(); run = [q for q in run if q.poll() is None]
T = []
for c, nm in names:
    a = cv2.imread(f'{OUT}/{c}-near-{nm}.jpg'); a = np.zeros((300, 300, 3), np.uint8) if a is None else a; h, w = a.shape[:2]; s = min(h, w); a = a[(h - s) // 2:(h + s) // 2, (w - s) // 2:(w + s) // 2]; a = cv2.resize(a, (300, 300), interpolation=cv2.INTER_AREA); print(end='') if not os.path.exists(f'{OUT}/{c}-near-{nm}.jpg') else None; cv2.putText(a, f'{c} {nm}', (4, 13), 0, .4, (0, 230, 255), 1, cv2.LINE_AA); T.append(np.pad(a, ((0, 4), (0, 4), (0, 0))))
C = 11
while len(T) % C: T.append(np.zeros_like(T[0]))
im = np.vstack([np.hstack(T[i:i + C]) for i in range(0, len(T), C)]); cv2.imwrite(f'{OUT}/sheet.jpg', im, [1, 88]); print(len(names), 'lamps', im.shape, 'HUNG_DONE')
