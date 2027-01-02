#!/home/user/mpenv/bin/python
"""occthin.py <in.npz> <out.npz> [--drop x0,y0,z0,x1,y1,z1 ..] [--least .3] [--hull 260] · THE THINGS THAT ONLY THROW SHADE, MADE LIGHT (2 Jan 2027): what occ.py brought out of the game for a big place is too much for the project and for the card.
What is smaller than --least in every way goes, what lies wholly in a --drop box goes (the inside of a hall throws no shade on its yard), and a thing of more than --hull triangles and less than five metres (a statue, a jar) is kept as its own closed hull: its shade on the ground is the same to a hand's breadth"""
import sys, numpy as np
from scipy.spatial import ConvexHull
A = sys.argv[1:]; drop = []; least, hull = .3, 260; P = []; i = 0
while i < len(A):
    if A[i] == '--drop': drop.append([float(v) for v in A[i + 1].split(',')]); i += 2
    elif A[i] == '--least': least = float(A[i + 1]); i += 2
    elif A[i] == '--hull': hull = int(A[i + 1]); i += 2
    else: P.append(A[i]); i += 1
z = np.load(P[0]); KS = float(z['k']) if 'k' in z.files else 2000.0; V = z['v'] / KS; F, O, C = z['f'], z['o'], z['c']; v2, f2, o2, c2 = [], [], [], []; n = 0; went = [0, 0, 0]
order = np.argsort(O, kind='stable'); F, O = F[order], O[order]; cut = np.searchsorted(O, np.arange(len(C) + 1))
for k in range(len(C)):
    f = F[cut[k]:cut[k + 1]]
    if not len(f): continue
    ix, inv = np.unique(f, return_inverse=True); p = V[ix]; f = inv.reshape(-1, 3); a, b = p.min(0), p.max(0); s = b - a
    if s.max() < least: went[0] += 1; continue
    if any((a >= np.array(d[:3]) - 1e-6).all() and (b <= np.array(d[3:]) + 1e-6).all() for d in drop): went[1] += 1; continue
    if len(f) > hull and s.max() < 5 and s.min() > .02:
        try: h = ConvexHull(p + np.random.default_rng(k).normal(0, 1e-5, p.shape)); ix = np.unique(h.simplices); m = -np.ones(len(p), int); m[ix] = np.arange(len(ix)); p, f = p[ix], m[h.simplices]; went[2] += 1
        except Exception: pass
    v2.append(p); f2.append(f + n); o2.append(np.full(len(f), len(c2))); c2.append(np.clip(C[k], 14, 205)); n += len(p)
v2, f2, o2 = np.concatenate(v2), np.concatenate(f2), np.concatenate(o2); np.savez_compressed(P[1], k=KS, v=np.round(v2 * KS).astype(z['v'].dtype), f=f2.astype(z['f'].dtype), o=o2.astype(z['o'].dtype), c=np.array(c2, z['c'].dtype)); print('OCCTHIN', len(c2), 'of', len(C), 'things,', len(f2), 'of', len(F), 'triangles; too small', went[0], 'inside', went[1], 'as hulls', went[2])
