# ictdraw.py: the ICT face (MIT licence) from 53 weights, drawn with rast.so
import numpy as np, ctypes
B = '/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/'
z = np.load(B + 'f-rig/ict/ict.npz'); NEU = z['neutral'].astype(np.float32); EXP = z['exp'].astype(np.float32); IDM = z['idm'].astype(np.float32); EXPN = [str(n) for n in z['expN']]; Q = z['quads']
lm = np.load(B + 'f-capture/proof/lm478.npz'); LT, LW, USE = lm['tri'], lm['w'], lm['use']
_l = ctypes.CDLL(B + 'f-capture/proof/rast.so'); fp = ctypes.POINTER(ctypes.c_float); ip = ctypes.POINTER(ctypes.c_int)
# only the parts a viewer sees: face, head and neck, mouth socket, eye sockets, gums, teeth, eyeballs, lashes (the fluid, blend and occlusion shells are for a real skin shader)
KEEP = [(0, 9408), (9409, 11247), (11248, 13293), (13294, 14061), (14062, 17038), (17039, 21450), (21451, 22220), (23021, 23790)]
own = np.zeros(len(NEU), bool)
for a, b in KEEP: own[a:b + 1] = True
T = []
for q in Q:
    if not own[q[0]]: continue
    T.append((q[0], q[1], q[2]))
    if q[3] >= 0: T.append((q[0], q[2], q[3]))
T = np.array(T, np.int32)
COL = np.tile(np.array([0.62, 0.40, 0.30], np.float32), (len(NEU), 1)); GL = np.full(len(NEU), 0.12, np.float32)
def setc(a, b, c, g=0.1): COL[a:b + 1] = c; GL[a:b + 1] = g
setc(11248, 13293, (0.10, 0.02, 0.02)); setc(13294, 14061, (0.30, 0.12, 0.09)); setc(14062, 17038, (0.42, 0.13, 0.12), 0.4); setc(17039, 21450, (0.80, 0.74, 0.62), 0.6)
setc(21451, 24590, (0.82, 0.80, 0.78), 1.0); setc(25351, 26718, (0.03, 0.02, 0.02))
EYE = {}
for a, b in ((21451, 22220), (23021, 23790)):   # the iris and the pupil, by angle from the ball's own centre (the lens bulge is part of this shell)
    v = NEU[a:b + 1]; A = np.c_[2 * v, np.ones(len(v))]; q = np.linalg.lstsq(A, (v ** 2).sum(1), rcond=None)[0]; c = q[:3]; d = v - c; d = d / np.linalg.norm(d, axis=1, keepdims=True); f = np.array([0, 0, 1.0]); f = d[np.argmax(np.linalg.norm(v - c, axis=1))]; f = f if f[2] > 0.8 else np.array([0, 0, 1.0]); ang = np.degrees(np.arccos(np.clip(d @ f, -1, 1)))
    i = np.arange(a, b + 1); COL[i[ang < 29]] = (0.085, 0.040, 0.022); COL[i[ang < 12]] = (0.004, 0.004, 0.004); EYE[a] = (c, f, ang)
L0 = (NEU[LT] * LW[..., None]).sum(1)   # the 478 points on the neutral face
def chain(ids, closed=False):   # points laid close together along a chain of the 478
    P = L0[ids + (ids[:1] if closed else [])]; return np.concatenate([P[i] + (P[i + 1] - P[i]) * np.linspace(0, 1, 14, endpoint=False)[:, None] for i in range(len(P) - 1)] + [P[-1:]])
def tint(P, c, rad, k0=1.5):   # colour near them (lips, brows): so a tracker, and an eye, can read them
    d = np.min(np.linalg.norm(NEU[:9409, None] - P[None], axis=2), axis=1); k = np.minimum(1, np.clip(1 - d / rad, 0, 1) * k0)[:, None]; COL[:9409] = COL[:9409] * (1 - k) + np.array(c, np.float32) * k
OUTU = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291]; INU = [78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308]; OUTL = [61, 146, 91, 181, 84, 17, 314, 405, 321, 375, 291]; INL = [78, 95, 88, 178, 87, 14, 317, 402, 318, 324, 308]
def band(A, Bb): a, b = chain(A), chain(Bb); return np.concatenate([a + (b - a) * t for t in np.linspace(0.12, 1, 7)])
tint(np.concatenate([band(OUTU, INU), band(OUTL, INL)]), (0.50, 0.17, 0.15), 0.52, 2.6)
for up, lo in (([70, 63, 105, 66, 107], [46, 53, 52, 65, 55]), ([300, 293, 334, 296, 336], [276, 283, 282, 295, 285])):
    a, b = chain(up), chain(lo); tint(np.concatenate([a + (b - a) * t for t in np.linspace(0.15, 0.9, 6)]), (0.085, 0.045, 0.032), 0.34, 1.9)
def verts(w, idc=None):
    V = NEU + np.tensordot(np.asarray(w, np.float32), EXP, 1)
    if idc is not None: V = V + np.tensordot(np.asarray(idc, np.float32), IDM[:len(idc)], 1)
    return V
def normals(V):
    n = np.zeros_like(V); f = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]])
    for k in range(3): np.add.at(n, T[:, k], f)
    return n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-9)
def draw(V, W=700, H=900, R=np.eye(3), s=None, c=None, ss=2, bg=(0.020, 0.022, 0.026), dist=140.0):
    # V in the model's units (about centimetres); R turns the head; a long lens
    W2, H2 = W * ss, H * ss; P = (V - (np.array([0, -1.5, 0]) if c is None else c)) @ np.asarray(R).T; n = normals(V) @ np.asarray(R).T; s = (H2 / 33.0) if s is None else s * ss
    k = dist / (dist - P[:, 2]); X = np.stack([W2 / 2 + P[:, 0] * k * s, H2 / 2 - P[:, 1] * k * s, P[:, 2]], 1).astype(np.float32); n = n.astype(np.float32)
    Z = np.full(W2 * H2, -1e9, np.float32); O = np.tile(np.array(bg, np.float32), (W2 * H2, 1)); F = T.astype(np.int32)
    a = lambda q, t: q.ctypes.data_as(t); C = np.ascontiguousarray
    X, n, col, gl, F = C(X), C(n), C(COL.astype(np.float32)), C(GL), C(F)
    _l.rast(a(X, fp), a(n, fp), a(col, fp), a(gl, fp), a(F, ip), len(F), W2, H2, a(Z, fp), a(O, fp))
    o = O.reshape(H2, W2, 3).reshape(H, ss, W, ss, 3).mean((1, 3)); return (np.clip(o, 0, 1) ** (1 / 2.2) * 255 + 0.5).astype(np.uint8)
def rot(yaw, pitch, roll):
    y, p, r = np.radians([yaw, pitch, roll]); cy, sy, cp, sp, cr, sr = np.cos(y), np.sin(y), np.cos(p), np.sin(p), np.cos(r), np.sin(r)
    return np.array([[cr, -sr, 0], [sr, cr, 0], [0, 0, 1]]) @ np.array([[1, 0, 0], [0, cp, -sp], [0, sp, cp]]) @ np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]])
if __name__ == '__main__':
    import cv2, time
    t = time.time(); w = np.zeros(53); a = draw(verts(w)); w[EXPN.index('mouthSmile_L')] = w[EXPN.index('mouthSmile_R')] = 0.8; w[EXPN.index('cheekSquint_L')] = w[EXPN.index('cheekSquint_R')] = 0.7; b = draw(verts(w))
    w[:] = 0
    for k, q in dict(browInnerUp_L=.9, browInnerUp_R=.9, eyeWide_L=.9, eyeWide_R=.9, jawOpen=.25, mouthStretch_L=.6, mouthStretch_R=.6).items(): w[EXPN.index(k)] = q
    c = draw(verts(w), R=rot(20, 0, 0)); print('three pictures', round(time.time() - t, 2), 's'); cv2.imwrite(B + 'f-capture/pics/ict-test.png', cv2.cvtColor(np.hstack([a, b, c]), cv2.COLOR_RGB2BGR))
