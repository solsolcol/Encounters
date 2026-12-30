#!/usr/bin/env python3
"""ease.py <folder of what the check read> <out.json> [chapter ...] · WHERE A LENS OF HIS SETS OFF, STOPS OR JUMPS IN ONE PICTURE, THE LEAST THAT ROUNDS IT (30 Dec 2026).
His cameras stay as he made them (Chad's R307: the film's own lens is never touched, tools/lens/his.mjs reads that); what is laid over the DRAWN picture alone is worked out here, beforehand, from the way the lens goes as THE MOTION CHECK ITSELF reads it
(hl-<chapter>-<phone|desk>.json: every picture of every film with this rounding off, in the frame of a car while he sits in one; hl-<...>.txt: what it called new), so that no picture's look changes its pace by more than LOOK degrees a second, its place by
more than WAY metres a second, its width by more than WIDE degrees a second (the check's own limits are 9, 0.25 and 9: Chad's R112). Only round the moments the check named; nothing outside the few tenths of a second a corner needs.
What is written, a row a stretch: { t0, dt, c: which of the six it turns (yaw, pitch in degrees; x, y, z in centimetres; the lens in degrees), e: the rounded way of each, h: his own beside it, in hundredths, each number as its step from the one before };
{ first: true, T0, to } for a film that sets off from wherever he stands. src/films/over.mjs easeAt() lays them."""
import json, sys, math, re, os, numpy as np
FPS, LOOK, WAY, WIDE, D = 30.0, 7.4, 0.20, 6.9, 57.29578
def second(q): return q[2:] - 2 * q[1:-1] + q[:-2]
def smooth(X, lim, lo, hi, it=4000, rho=4.0):
    """the least d (0 outside lo..hi) so that every second difference of X + d stays within lim (its length over the columns)"""
    n = len(X); k = X.shape[1]; ix = np.arange(lo, hi + 1); m = len(ix); Q = np.zeros((n - 2, n)); r = np.arange(n - 2); Q[r, r] = 1; Q[r, r + 1] = -2; Q[r, r + 2] = 1; rows = [i for i in range(n - 2) if i + 2 >= lo and i <= hi]; Q = Q[rows][:, ix]; c = second(X)[rows]
    A = np.linalg.inv(np.eye(m) + rho * Q.T @ Q); x = np.zeros((m, k)); z = np.zeros((len(rows), k)); u = np.zeros_like(z)
    for _ in range(it):
        x = A @ (rho * Q.T @ (z - c - u)); v = Q @ x + c + u; l = np.linalg.norm(v, axis=1, keepdims=True); z = v * np.minimum(1, lim / np.maximum(l, 1e-12)); u = v - z
    out = np.zeros_like(X); out[ix] = x; return out, np.linalg.norm(Q @ x + c, axis=1).max()
def corners(S2, lim):
    """a corner between two pictures shares its change between them: the two together, less what goes on on either side (a turn that gathers pace evenly is none)"""
    n = len(S2); one = np.linalg.norm(S2, axis=1); bad = one > lim; p = np.concatenate([S2[:1] * 0, S2, S2[:1] * 0, S2[:1] * 0])
    for k in range(n - 1):
        if np.linalg.norm(p[k + 1] + p[k + 2] - p[k] - p[k + 3]) > lim * 1.06 and one[k] + one[k + 1] > lim: bad[k if one[k] >= one[k + 1] else k + 1] = True
    return bad
def yp(b): return np.stack([np.unwrap(np.arctan2(b[:, 0], b[:, 2])) * D, np.arcsin(np.clip(-b[:, 1], -1, 1)) * D], 1)
def solve(R, name, log, want):
    out = []; t = np.array([r[0] for r in R]); n = len(t); P = np.array([r[1:4] for r in R]); b = -np.array([r[4:7] for r in R]); f = np.array([r[7] for r in R]); cut = np.array([bool(r[8]) for r in R]); car = [np.array(r[9:25]).reshape(4, 4).T if len(r) > 20 else None for r in R]
    dp = np.linalg.norm(np.diff(P, axis=0), axis=1); da = np.degrees(np.arccos(np.clip((b[1:] * b[:-1]).sum(1), -1, 1))); jolt = np.concatenate([[False], (dp < .06) & (da < 2)]); hard = [i for i in range(1, n) if (cut[i] and not jolt[i]) or ((car[i] is None) != (car[i - 1] is None))]; edges = [0] + hard + [n]
    for s, e in zip(edges, edges[1:]):
        if e - s < 5: continue
        B, X, F = b[s:e], P[s:e], f[s:e]; bad = corners(second(B) * FPS * D, 8.6) | corners(second(X) * FPS, .235) | corners(second(F[:, None]) * FPS, 8.6); I = np.where(bad)[0] + 1; groups = []
        for i in I:
            if groups and i - groups[-1][1] <= 26: groups[-1][1] = i
            else: groups.append([i, i])
        bb, PP, ff = B.copy(), X.copy(), F.copy(); touched = []
        for g0, g1 in groups:
            if not any(t[s + g0] <= q[1] and t[s + g1] >= q[0] for q in want): continue
            pad = 4; ok = False
            while pad <= 46 and not ok:
                lo, hi = max(1, g0 - pad), min(e - s - 2, g1 + pad); near = slice(max(0, g0 - 3), g1 + 3); E, Q, Z = bb, PP, ff; wl = wp = wf = 0
                if corners(second(bb) * FPS * D, 8.6)[near].any():
                    lim = LOOK
                    for _ in range(5):      # (brought back onto the ball, it bends a little more: a little stricter then)
                        d3, _w = smooth(E, lim / FPS / D, lo, hi, it=2500); E = E + d3; E = E / np.linalg.norm(E, axis=1, keepdims=True); wl = (np.linalg.norm(second(E), axis=1) * FPS * D)[max(0, lo - 2):hi + 1].max()
                        if wl <= 8.2: break
                        lim *= .93
                if corners(second(PP) * FPS, .235)[near].any(): dq, wp = smooth(PP, WAY / FPS, lo, hi); Q = PP + dq
                if corners(second(ff[:, None]) * FPS, 8.6)[near].any(): dz, wf = smooth(ff[:, None], WIDE / FPS, lo, hi); Z = ff + dz[:, 0]
                ok = wl <= 8.25 and wp * FPS <= WAY * 1.1 and wf * FPS <= WIDE * 1.06; pad += 0 if ok else 3
            if s + lo - 1 <= 1 and car[s] is None:
                a = yp(B); sp = np.linalg.norm(np.diff(B, axis=0), axis=1); jj = max(1, g1 - 1) + int(np.argmin(sp[max(1, g1 - 1):g1 + 6])); out.append(dict(first=True, T0=round(round(float(t[s + jj]) / .05 - .2) * .05, 3), to=[round(float(v), 2) for v in [a[jj, 0], a[jj, 1], *(X[jj] * 100), F[jj]]])); log.append(f"{name:9s} {t[s + g0]:7.2f}..{t[s + g1]:6.2f} s  from where he stands"); continue
            dev = np.degrees(np.arccos(np.clip((E * B).sum(1), -1, 1))); log.append(f"{name:9s} {t[s + g0]:7.2f}..{t[s + g1]:6.2f} s  {'ok ' if ok else 'NOT'}{' (in the car)' if car[s] is not None else ''} aside {dev[lo:hi + 1].max():5.2f} deg ({(dev[lo:hi + 1] > 1.5).sum() / FPS:.2f} s over 1.5), {np.linalg.norm(Q - X, axis=1).max() * 100:5.1f} cm, lens {np.abs(Z - F).max():5.2f} deg"); bb, PP, ff = E, Q, Z; touched.append([lo - 1, hi + 1])
        U = []
        for lo, hi in sorted(touched):
            if U and lo <= U[-1][1] + 1: U[-1][1] = max(U[-1][1], hi)
            else: U.append([lo, hi])
        for q in U:                                                      # (a lens that has come round quickly and then stands like a rock for two seconds: carried, it settles; a quarter of a degree, over one second and a bit)
            hi = q[1]; T = 38
            if hi + T + 14 < e - s and np.degrees(np.arccos(np.clip(B[hi:hi + T + 14] @ B[hi], -1, 1))).max() < .09 and np.degrees(np.arccos(np.clip(B[q[0]] @ B[hi], -1, 1))) > 8:
                w = yp(bb[hi:hi + T + 1]); w[:, 1] += .25 * np.sin(np.pi * np.arange(T + 1) / T) ** 2; y, p = w[:, 0] / D, w[:, 1] / D; bb[hi:hi + T + 1] = np.stack([np.sin(y) * np.cos(p), -np.sin(p), np.cos(y) * np.cos(p)], 1); q[1] = hi + T; log.append(f"{name:9s} settles from {t[s + hi]:.2f} s")
        for lo, hi in U:                                                 # (only what is turned aside is kept; back in the world's frame where a car carried him)
            def world(bv, pv, fv):
                w = np.empty((hi - lo + 1, 6)); vb = bv[lo:hi + 1].copy(); vp = pv[lo:hi + 1].copy()
                for i in range(hi - lo + 1):
                    M = car[s + lo + i]
                    if M is not None: vb[i] = M[:3, :3] @ vb[i]; vb[i] /= np.linalg.norm(vb[i]); vp[i] = (M @ np.append(vp[i], 1))[:3]
                w[:, :2] = yp(vb); w[:, 2:5] = vp * 100; w[:, 5] = fv[lo:hi + 1]; return w
            EE, HH = world(bb, PP, ff), world(B, X, F); EE[:, 0] += np.round((HH[0, 0] - EE[0, 0]) / 360) * 360; c = [k for k in range(6) if np.abs(EE[:, k] - HH[:, k]).max() > .006]
            code = lambda v: (lambda q: [int(q[0])] + [int(x) for x in np.diff(q)])(np.round(v * 100).astype(int)); out.append(dict(t0=round(float(t[s + lo]), 4), dt=round(float((t[s + hi] - t[s + lo]) / (hi - lo)), 5), c=c, e=[code(EE[:, k]) for k in c], h=[code(HH[:, k]) for k in c]))
    return out
def named(p):
    """the moments the check called new, a film: [[from, to], ...]; and where the lens stood too still"""
    W, S = {}, {}
    for l in open(p, encoding='utf-8'):
        m = re.match(r'\s*(\S+)\s+NEW\s+(lens|still)\s.*?([\d.]+) to ([\d.]+)\s', l)
        if m: (W if m[2] == 'lens' else S).setdefault(m[1], []).append([float(m[3]) - .12, float(m[4]) + .12])
    return W, S
if __name__ == '__main__':
    F, O = sys.argv[1:3]; J = json.load(open(O)) if os.path.exists(O) else {}
    for c in sys.argv[3:] or ['e4c1', 'e4c2', 'e4c3', 'e4c4', 'e4c5']:
        J.pop(c, None); at = {}
        for k in ('phone', 'desk'):
            p = f'{F}/hl-{c}-{k}.json'
            if not os.path.exists(p): continue
            W, still = named(p[:-4] + 'txt'); log = []
            for name, R in json.load(open(p)).items():
                r = solve(R, name, log, W.get(name, []))
                if r: J.setdefault(c, {}).setdefault(name, {}).setdefault('ease', {})[k] = r
            for name, L in still.items(): at.setdefault(name, []).extend(L)
            print('==', c, k); print('\n'.join('  ' + l for l in log))
        for name, L in at.items():                                       # (where he stands like a rock for two seconds: a breath, deep enough to be one)
            U = []
            for a, z in sorted(L):
                if U and a <= U[-1][1] + 1: U[-1][1] = max(U[-1][1], z)
                else: U.append([a, z])
            J.setdefault(c, {}).setdefault(name, {})['at'] = [q for a, z in U for q in ([round(max(0, a - .7), 2), {'breath': 3.4}], [round(z + 2.4, 2), {'breath': 0}])]; print('  breathes:', name, U)
    json.dump(J, open(O, 'w'), separators=(',', ':')); print(os.path.getsize(O) // 1024, 'KB')
