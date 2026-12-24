# cal.py: the same solve, CALIBRATED on the person's own resting face: resting frames must come out as all zeros (what every production tracker asks for first)
import numpy as np, sys, os, solve as S, ictdraw as D
E = D.EXPN; wr = np.zeros(478); wr[S.RIG] = 1; wr[[33, 133, 362, 263]] = 6
def rest_frames(z, n=8):
    nm = [str(q) for q in z['names']]; b = z['b']; I = lambda q: nm.index(q); v = b[:, I('jawOpen')] * 2 + b[:, I('mouthSmileLeft')] + b[:, I('browInnerUp')] + b[:, I('browDownLeft')] + .5 * (b[:, I('eyeBlinkLeft')] + b[:, I('eyeBlinkRight')]) + b[:, I('mouthPucker')] + b[:, I('mouthStretchLeft')] + b[:, I('mouthPressLeft')] * .5
    return np.argsort(np.where(np.isnan(v), 9, v))[:n]
def calibrate(z, frames, rounds=6):
    x, ok = S.prep(z); fr = [k for k in frames if ok[k]]; a = np.zeros(S.NI); w0 = np.zeros(S.NE); P = {}
    for r in range(rounds):
        base = S.L0 + np.tensordot(a, S.LI, 1)
        for k in fr: P[k] = S.pose(base, x[k], wr, P.get(k, [None])[0])
        a = S.identity([x[k] for k in fr], [P[k] for k in fr], [w0] * len(fr), reg=0.08)
    base = S.L0 + np.tensordot(a, S.LI, 1); d = np.zeros((478, 3))
    for _ in range(3):
        d2 = np.zeros((478, 3))
        for k in fr:
            R, s, t = P[k] = S.pose(base + d, x[k], wr, P[k][0]); q = (x[k] - t) / s - (base @ R.T)[:, :2]; d2 += np.c_[q, np.zeros(478)] @ R
        d = d2 / len(fr)
    return a, base + d
def run(z, base, smooth=0.0):
    x, ok = S.prep(z); w = np.full((len(x), S.NE), np.nan); Rm = np.full((len(x), 3, 3), np.nan); st = np.full((len(x), 3), np.nan); er = np.full(len(x), np.nan); w0 = np.zeros(S.NE); R = None; I = [j for j in range(468) if j not in S.OVAL and D.USE[j]]
    for k in np.where(ok)[0]:
        for _ in range(3): R, s, t = S.pose(base + np.tensordot(w0, S.LE, 1), x[k], wr, R); w0 = S.expr(x[k], R, s, t, base, w0)
        w[k] = w0; Rm[k] = R; st[k] = [s, *t]; q = s * ((base + np.tensordot(w0, S.LE, 1)) @ R.T)[:, :2] + t; er[k] = np.mean(np.linalg.norm(q[I] - x[k][I], axis=1)) / (np.linalg.norm(base[263] - base[33]) * s)
    return w, Rm, st, er
if __name__ == '__main__':
    out, neu, files = sys.argv[1], sys.argv[2], sys.argv[3:]; zn = np.load(neu); fr = rest_frames(zn); a, base = calibrate(zn, fr); sv = dict(a=a, base=base, files=np.array(files), fps=np.array([float(np.load(f)['fps']) for f in files]))
    print('resting frames', sorted(int(k) for k in fr))
    for i, f in enumerate(files):
        z = np.load(f); w, R, st, er = run(z, base); sv.update({f'w{i}': w, f'R{i}': R, f'st{i}': st, f't{i}': z['t']}); m = np.nanmean(w, 0); o = np.argsort(-m)[:9]
        print(os.path.basename(f)[:-4], 'point error %.4f worst %.4f |' % (np.nanmean(er), np.nanmax(er)), ' '.join('%s %.2f' % (E[j], m[j]) for j in o))
    np.savez_compressed(out, **sv)
