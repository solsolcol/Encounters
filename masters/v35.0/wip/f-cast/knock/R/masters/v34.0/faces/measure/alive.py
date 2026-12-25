# alive.py <faces.json (trial/node.mjs)> <marks folder> [<film>,...] · OUR FACES IN UNTIL DAWN'S UNITS (R180): how far each part goes from rest, how often it moves, how long it stands still, speaking and not, a person at a time,
# from the faces themselves (every movement's own reach on that head: marks.mjs), beside what the same count gave on Until Dawn (docs/research/V34.0-FACES-STATE.md section 4: its instrument read brows at 85 to 90 %, cheeks at 40 to 50 %, so theirs are a little MORE than written).
import sys, json, numpy as np
from scipy.signal import find_peaks, savgol_filter
J = json.load(open(sys.argv[1]))['faces']; MK = sys.argv[2]; ONLY = sys.argv[3].split(',') if len(sys.argv) > 3 else None; HZ = 30.0
P = {'p55cheryl': 'cheryl', 'p55zav': 'zavier', 'p55clerk': 'clerk'}
R = {'forehead+brows': [9,107,336,105,334,70,300,66,296,69,299,108,337], 'lower lids': [145,374,153,380,144,373,110,339], 'cheeks': [205,425,50,280,118,347,101,330], 'nose wings': [129,358,49,279,48,278], 'upper lip': [0,37,267,39,269,164], 'lower lip+chin': [17,84,314,152], 'lip corners': [61,291]}
UD = {'forehead+brows': (1.4, 1.7), 'lower lids': (1.2, 1.4), 'cheeks': (1.8, 2.3), 'nose wings': (2.1, 2.4), 'upper lip': (3.4, 4.2), 'lower lip+chin': (4.6, 8.0), 'lip corners': (5.1, 5.1)}
def ev(a, prom):
    if len(a) < 9: return 0
    s = savgol_filter(a, 7, 2); return sum(len(find_peaks(g * s, prominence=prom, distance=4)[0]) for g in (1, -1))
for key, who in P.items():
    try: M = json.load(open(MK + '/%s.json' % who))
    except FileNotFoundError: continue
    D = np.array(M['move']); X0 = np.array(M['rest']); n = len(D); say, lis = [], []
    for f in J:
        if ONLY and f not in ONLY: continue
        A = J[f].get(key) or []
        if len(A) < 20: continue
        W = np.array([a[2][:n] for a in A]); W[:, [i for i, k in enumerate(M['names']) if k.startswith('eyeBlink')]] *= 0        # (blinks left out, as theirs were)
        X = np.einsum('ti,ikc->tkc', W, D); o = np.array([a[1] for a in A]); gap = X[:, 13, 1] - X[:, 14, 1]
        t = np.arange(len(A)); talk = np.convolve((np.abs(np.gradient(savgol_filter(gap, 5, 2))) * HZ > 6).astype(float), np.ones(25), mode='same') > 3        # speaking: the lips at work within four tenths of a second
        for sel, out in ((talk, say), (~talk, lis)):
            i = 0
            while i < len(t):
                if not sel[i]: i += 1; continue
                j = i
                while j < len(t) and sel[j]: j += 1
                if j - i >= 20: out.append((X[i:j], f))
                i = j
    print('\n==', who); 
    for nm, S_ in (('SPEAKING', say), ('not speaking', lis)):
        if not S_: continue
        T = sum(len(x) for x, _ in S_) / HZ; Z = np.concatenate([x for x, _ in S_])
        reach = {k: np.percentile(np.linalg.norm(Z[:, L][:, :, :2], axis=2).mean(1), (50, 95)) for k, L in R.items()}
        bi = [0.5 * (x[:, 107, 1] + x[:, 336, 1]) for x, _ in S_]; bo = [0.5 * (x[:, 105, 1] + x[:, 334, 1]) for x, _ in S_]; ck = [0.5 * (x[:, 205, 1] + x[:, 425, 1]) for x, _ in S_]; co = [0.5 * (x[:, 61, 1] + x[:, 291, 1]) for x, _ in S_]; kn = [np.linalg.norm(X0[107] + x[:, 107] - X0[336] - x[:, 336], axis=1) for x, _ in S_]
        per = lambda c, p: sum(ev(a, p) for a in c) / T * 10; lr = lambda a, b: float(np.mean(np.abs(Z[:, a, 1] - Z[:, b, 1]))); mv = lambda c: 100 * np.mean(np.concatenate([np.abs(np.gradient(savgol_filter(a, 7, 2))) * HZ > 1 for a in c]))
        gapz = Z[:, 13, 1] - Z[:, 14, 1]; ala = np.linalg.norm(X0[129] + Z[:, 129] - X0[358] - Z[:, 358], axis=1)
        print('%s, %.0f s' % (nm, T)); print('  how far, mm (middle / 95th | Until Dawn calm, upset at the 95th): ' + ' | '.join('%s %.1f / %.1f (%s, %s)' % (k, *reach[k], *UD[k]) for k in R))
        ud = dict(SPEAKING=('5.5, 14.4', '5.7, 14.4', '5.2, 10.5', '9.8, 14.2', '12.6, 21', '10.8, 18.2', '2.3, 4.0', '0.46, 0.98', '1.4, 1.4', '68 %, cheeks 71, corners 87')).get(nm, ('3.6', '3.6', '2.2', '1.6', '4.0', '6.7', '1.4', '0.54', '0.65', '40 %, cheeks 37, corners 61'))
        print('  in ten seconds: inner brow %.1f (%s), outer brow %.1f (%s), knit or apart %.1f (%s), cheeks %.1f (%s), corners %.1f (%s)' % (per(bi, 1), ud[0], per(bo, 1), ud[1], per(kn, 1), ud[2], per(ck, 1), ud[3], per(co, 1.5), ud[4]))
        print('  mouth open, widest twentieth %.1f mm (%s); nostrils\' range %.1f (%s); left against right: brows %.2f (%s), corners %.2f (%s); on the move: brows %.0f %%, cheeks %.0f, corners %.0f (%s)' % (np.percentile(gapz, 95), ud[5], np.ptp(np.percentile(ala, (2, 98))), ud[6], lr(107, 336), ud[7], lr(61, 291), ud[8], mv(bi), mv(ck), mv(co), ud[9]))
