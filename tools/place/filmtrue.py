"""filmtrue.py <folder his> <folder new> <chapter> [<out.json>] · EVERY PICTURE OF EVERY FILM AND WALK HELD AGAINST HIS, ten a second (31 Dec 2026): what true.py asks of a thousand stills, asked of the whole of it. The stills said 959 of 1,024 held; between them whole stretches stood too dark, a phase of play stood blue, and a level changed a tenth of a second before its cut: only the pictures in between can say so.
  The folders hold small pictures of the same films by the same clock (tools/gpu/hsame.mjs SMALL=10 WALK=1). HIS: his own game of 26 December. (What he asked to have changed counts as held: shotlist.py ASKED.) A line a film: how much of it holds (Lab: lightness within 9, colour within 7, strength 0.75 to 1.35 or within 5: true.py's own limits), and the stretches that do not, each with how far. <out.json>: the numbers of every picture, for filmlevel.py"""
import sys, os, json, glob, numpy as np, cv2; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from shotlist import asked
A, B, C = sys.argv[1:4]; OUT = sys.argv[4] if len(sys.argv) > 4 else None; ALL = {}; T = K = 0; TF = KF = 0; SAY = []
for f in sorted(glob.glob(f'{B}/{C}/*.rgb')):
    n = os.path.basename(f)[:-4]; g = f'{A}/{C}/{n}.rgb'; jf = f'{B}/{C}/{n}.json'
    if not os.path.getsize(f) or (os.path.exists(g) and not os.path.getsize(g)): continue
    if not os.path.exists(g) or not os.path.exists(jf): SAY.append((0, f'{n}: not in his')); continue
    J = json.load(open(jf)); w, h = J['small']; S = w * h * 3; a, b = np.memmap(g, np.uint8, 'r'), np.memmap(f, np.uint8, 'r'); N = min(len(a), len(b)) // S; at = np.array((J.get('at') or [i / 10 for i in range(N)])[:N], float); y0, y1 = int(h * .125), int(h * .875); R = []
    for i in range(N):
        v = []
        for q in (a, b):
            p = np.array(q[i * S:(i + 1) * S]).reshape(h, w, 3)[y0:y1:2, ::2].astype(np.float32) / 255; L = cv2.cvtColor(p, cv2.COLOR_RGB2LAB); v += [*L.reshape(-1, 3).mean(0), np.hypot(L[..., 1], L[..., 2]).mean()]
        R.append(v)
    R = np.array(R); dl = R[:, 4] - R[:, 0]; dc = np.hypot(R[:, 5] - R[:, 1], R[:, 6] - R[:, 2]); r = R[:, 7] / np.maximum(.5, R[:, 3]); new9 = np.array([asked(C, n.rsplit('-', 1)[0], t) for t in at]); dark = (R[:, 0] < 1.5) | new9; ok = dark | ((np.abs(dl) <= 9) & (dc <= 7) & (((r >= .75) & (r <= 1.35)) | (np.abs(R[:, 7] - R[:, 3]) <= 5))); film = not n.startswith(('phase_', 'play_')); T += N; K += int(ok.sum()); TF += N * film; KF += int(ok.sum()) * film; ALL[n] = {'at': at.round(2).tolist(), 'his': R[:, :4].round(1).tolist(), 'now': R[:, 4:].round(1).tolist()}
    i = 0; st = []
    while i < N:
        if ok[i]: i += 1; continue
        k = i
        while k < N and (not ok[k] or (k + 3 < N and not ok[k:k + 4].all())): k += 1
        if k - i >= 4: s = slice(i, k); st.append((k - i, '%.1f-%.1f (%.0f->%.0f, %+.0f %+.0f)' % (at[i], at[min(k, N - 1)], R[s, 0].mean(), R[s, 4].mean(), (R[s, 5] - R[s, 1]).mean(), (R[s, 6] - R[s, 2]).mean())))
        i = k
    if ok.mean() < .97: SAY.append((int((~ok).sum()), f'{n}: {ok.mean() * 100:.0f} in a hundred of {N / 10:.0f} s | ' + '; '.join(t for _, t in sorted(st, reverse=True)[:7])))
for _, s in sorted(SAY, reverse=True)[:int(os.environ.get('SHOW', 40))]: print('  ', C, s)
print(f'FILMTRUE {C}: {K / max(1, T) * 100:.1f} in a hundred of {T / 10:.0f} s as he gave it; its films {KF / max(1, TF) * 100:.1f} of {TF / 10:.0f} s')
if OUT: json.dump(ALL, open(OUT, 'w'))
