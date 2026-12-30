"""ease9.py <walks' folder> <out.json> · WHERE A LENS OF HIS SETS OFF, STOPS OR JUMPS IN ONE PICTURE, THE LEAST THAT ROUNDS IT (30 Dec 2026). His cameras stay as he made them (Chad's R307); what is laid over the drawn picture alone is worked out here, beforehand: the smallest turn aside, picture by picture, with which
no picture's look changes its pace by more than LOOK degrees a second, its place by more than WAY metres a second, its width by more than WIDE degrees a second (the motion check's own limits are 9, 0.25 and 9: Chad's R112). Nothing outside the few tenths of a second round such a corner; never over a cut"""
import json, sys, math, numpy as np
FPS, LOOK, WAY, WIDE = 30.0, 7.4, 0.20, 6.9
def paths(film):
    R = film['rows']; t = np.array([r[0] for r in R]); M = np.array([r[2] for r in R]); f = np.array([r[1] for r in R]); b = M[:, 8:11]; yaw = np.unwrap(np.arctan2(b[:, 0], b[:, 2])) * 57.29578; pit = np.arcsin(np.clip(-b[:, 1], -1, 1)) * 57.29578      # (the lens looks along -b)
    return t, np.stack([yaw, pit], 1), M[:, 12:15], f, b
def cutsOf(P, b, f):
    dp = np.linalg.norm(np.diff(P, axis=0), axis=1); da = np.degrees(np.arccos(np.clip((b[1:] * b[:-1]).sum(1), -1, 1))); df = np.abs(np.diff(f)); c = (dp > .42) | (da > 10.66) | (df > 4); return c, c & (dp < .06) & (da < 2)
def smooth(X, lim, lo, hi, w=None, it=4000, rho=4.0):
    """the least d (0 outside lo..hi) so that every second difference of X + d stays within lim (its length over the columns)"""
    n = len(X); k = X.shape[1]; ix = np.arange(lo, hi + 1); m = len(ix); D = np.zeros((n - 2, n)); r = np.arange(n - 2); D[r, r] = 1; D[r, r + 1] = -2; D[r, r + 2] = 1; rows = [i for i in range(n - 2) if i + 2 >= lo and i <= hi]; D = D[rows][:, ix]; c = (X[2:] - 2 * X[1:-1] + X[:-2])[rows]
    A = np.linalg.inv(np.eye(m) + rho * D.T @ D); x = np.zeros((m, k)); z = np.zeros((len(rows), k)); u = np.zeros_like(z)
    for _ in range(it):
        x = A @ (rho * D.T @ (z - c - u)); v = D @ x + c + u; l = np.linalg.norm(v, axis=1, keepdims=True); z = v * np.minimum(1, lim / np.maximum(l, 1e-12)); u = v - z
    out = np.zeros_like(X); out[ix] = x; worst = np.linalg.norm(D @ x + c, axis=1).max(); return out, worst
def solve(film, name, log, want):
    t, A, P, f, b = paths(film); n = len(t); cut, jolt = cutsOf(P, b, f); hard = cut & ~jolt; edges = [0] + [i + 1 for i in np.where(hard)[0]] + [n]; out = []
    for s, e in zip(edges, edges[1:]):
        if e - s < 5: continue
        a = A[s:e].copy(); cosp = np.cos(np.radians(a[:, 1])); L = np.stack([a[:, 0] * 1.0, a[:, 1]], 1); cs = np.stack([np.gradient(a[:, 0]) * 0 + cosp, np.ones(len(a))], 1)
        d2 = lambda q: q[2:] - 2 * q[1:-1] + q[:-2]; look = look3 = np.linalg.norm(d2(b[s:e]), axis=1) * FPS * 57.29578; way = np.linalg.norm(d2(P[s:e]), axis=1) * FPS; wide = np.abs(d2(f[s:e])) * FPS
        bad = (look > 8.6) | (way > .235) | (wide > 8.6); I = np.where(bad)[0] + 1
        if not len(I): continue
        groups = []; 
        for i in I:
            if groups and i - groups[-1][1] <= 26: groups[-1][1] = i
            else: groups.append([i, i])
        bb, PP, ff = b[s:e].copy(), P[s:e].copy(), f[s:e].copy(); touched = []; note = []
        for g0, g1 in groups:
            if not any(t[s + g0] <= q[1] and t[s + g1] >= q[0] for q in want): continue
            pad = 4; ok = False; first = False
            while pad <= 46 and not ok:
                lo, hi = max(1, g0 - pad), min(e - s - 2, g1 + pad); near = slice(max(0, g0 - 3), g1 + 3); E, Q, Z = bb, PP, ff; wl = wp = wf = 0
                if (np.linalg.norm(d2(bb), axis=1) * FPS * 57.29578)[near].max() > 8.6:
                    lim = LOOK
                    for _ in range(5):      # (brought back onto the ball, it bends a little more: a little stricter then)
                        d3, _w = smooth(E, lim / FPS / 57.29578, lo, hi, it=2500); E = E + d3; E = E / np.linalg.norm(E, axis=1, keepdims=True); wl = (np.linalg.norm(d2(E), axis=1) * FPS * 57.29578)[max(0, lo - 2):hi + 1].max()
                        if wl <= 8.2: break
                        lim *= .93
                if (np.linalg.norm(d2(PP), axis=1) * FPS)[near].max() > .235: dq, wp = smooth(PP, WAY / FPS, lo, hi); Q = PP + dq
                if (np.abs(d2(ff)) * FPS)[near].max() > 8.6: dz, wf = smooth(ff[:, None], WIDE / FPS, lo, hi); Z = ff + dz[:, 0]
                ok = wl <= 8.25 and wp * FPS <= WAY * 1.1 and wf * FPS <= WIDE * 1.06; pad += 0 if ok else 3
            if s + lo - 1 <= 1:
                sp = np.linalg.norm(np.diff(b[s:e], axis=0), axis=1); jj = max(1, g1 - 1) + int(np.argmin(sp[max(1, g1 - 1):g1 + 6])); out.append(dict(first=True, T0=round(round(float(t[s + jj]) / .05 - .2) * .05, 3), to=[round(float(v), 2) for v in [a[jj, 0], a[jj, 1], *(P[s + jj] * 100), f[s + jj]]])); note.append((g0, g1, True, 0, 0, 0, 0, 'from where he stands')); continue
            dev = np.degrees(np.arccos(np.clip((E * b[s:e]).sum(1), -1, 1))); over = lambda v, l: (np.abs(v) > l).sum() / FPS; note.append((g0, g1, ok, dev[lo:hi + 1].max(), over(dev[lo:hi + 1], 1.5), np.linalg.norm(Q - P[s:e], axis=1).max() * 100, np.abs(Z - f[s:e]).max(), '')); bb, PP, ff = E, Q, Z; touched.append([lo - 1, hi + 1])
        for g0, g1, ok, dv, sv, cm, wd, w in note: log.append(f"{name:9s} {t[s + g0]:7.2f}..{t[s + g1]:6.2f} s  {'ok ' if ok else 'NOT'} aside {dv:5.2f} deg ({sv:.2f} s over 1.5), {cm:5.1f} cm, lens {wd:5.2f} deg {w}")
        U = []
        for lo, hi in sorted(touched):
            if U and lo <= U[-1][1] + 1: U[-1][1] = max(U[-1][1], hi)
            else: U.append([lo, hi])
        ye = np.unwrap(np.arctan2(bb[:, 0], bb[:, 2])) * 57.29578; pe = np.arcsin(np.clip(-bb[:, 1], -1, 1)) * 57.29578
        for q in U:                                                      # (a lens that has come round quickly and then stands like a rock for two seconds: carried, it settles; a quarter of a degree, over one second and a bit)
            hi = q[1]; T = 38; gone = np.degrees(np.arccos(np.clip(b[s + hi:min(e, s + hi + T + 14)] @ b[s + hi], -1, 1))); log.append(f"{name:9s} after {t[s + hi]:.2f} s: moves {gone.max():.3f} deg, came {np.degrees(np.arccos(np.clip(b[s + q[0]] @ b[s + hi], -1, 1))):.1f}") if name in ('call', 'intro') else None
            if hi + T + 14 < e - s and np.degrees(np.arccos(np.clip((b[s + hi:s + hi + T + 14] @ b[s + hi]), -1, 1))).max() < .09 and np.degrees(np.arccos(np.clip(b[s + q[0]] @ b[s + hi], -1, 1))) > 8: pe[hi:hi + T + 1] += .25 * np.sin(np.pi * np.arange(T + 1) / T) ** 2; q[1] = hi + T; log.append(f"{name:9s} settles from {t[s + hi]:.2f} s")
        for lo, hi in U:                                                 # (only what is turned aside is kept, in hundredths, each number as its step from the one before: the rounded way, and his own beside it)
            EE = np.stack([ye, pe, *(PP.T * 100), ff], 1)[lo:hi + 1]; HH = np.stack([a[:, 0], a[:, 1], *(P[s:e].T * 100), f[s:e]], 1)[lo:hi + 1]; EE[:, 0] += np.round((HH[0, 0] - EE[0, 0]) / 360) * 360; c = [k for k in range(6) if np.abs(EE[:, k] - HH[:, k]).max() > .006]
            code = lambda v: (lambda q: [int(q[0])] + [int(x) for x in np.diff(q)])(np.round(v * 100).astype(int)); out.append(dict(t0=round(float(t[s + lo]), 4), dt=round(float((t[s + hi] - t[s + lo]) / (hi - lo)), 5), c=c, e=[code(EE[:, k]) for k in c], h=[code(HH[:, k]) for k in c]))
    return out
F, O = sys.argv[1:3]; J = {}; WANT = json.load(open(F + '/ease0.json')); import os, glob
for c in ('e4c1', 'e4c2', 'e4c3', 'e4c4', 'e4c5'):
    for k in ('phone', 'desk'):
        p = f'{F}/walk-{c}-{k}.json'
        if not os.path.exists(p): continue
        W = json.load(open(p)); log = []
        for name, film in W['films'].items():
            if not film.get('rows'): continue
            r = solve(film, name, log, WANT.get(c, {}).get(name, {}).get('soft', []))
            if r: J.setdefault(c, {}).setdefault(name, {})[k] = r
        print('==', c, k); print('\n'.join('  ' + l for l in log))
json.dump(J, open(O, 'w'), separators=(',', ':')); print(os.path.getsize(O) // 1024, 'KB')
