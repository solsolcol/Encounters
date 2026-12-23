# fdraw.py: a face as the rig has it (all its pieces), from any side, unlit or with the light of a lamp and a soft fill; numpy + a small C z-buffer. import it, or:
#   fdraw.py <rig.npz> <sheet.png> <out.png> "<shape=val,..>|..." "<yaw>/<pitch>,..." <half width mm> <px per mm> [centre landmark] [lm3d.npy] [mode: paint|light|id]
import sys, ctypes, numpy as np
from PIL import Image
S = '/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'; L = ctypes.CDLL(S + 'ras.so'); fp = np.ctypeslib.ndpointer(np.float32, flags='C'); ip = np.ctypeslib.ndpointer(np.int32, flags='C'); L.ras.argtypes = [ctypes.c_int, ctypes.c_int, ctypes.c_int, ip, fp, fp, fp, fp, ip, fp, fp, ctypes.c_int]
class Face:
    def __init__(s, rig, sheet):
        s.D = D = np.load(rig, allow_pickle=True); s.names = [str(m) for m in D['morphs']]; s.SC = float(D['sc']); s.T = np.asarray(Image.open(sheet).convert('RGB'), np.float32) / 255; s.hb = D['b_pos'][:, 1] > 0.35; r = np.full(len(s.hb), -1); r[s.hb] = np.arange(s.hb.sum()); t = D['b_ix']; s.bt = r[t[s.hb[t].all(1)]]
    def draw(s, k, yaw, pitch, C, hw, K, asp=0.65, mode='paint', persp=None, mk=1.0, pieces='bfm', key=(0.5, 0.35, 0.8), amb=0.45):
        D = s.D; w = np.array([k.get(n, 0.0) for n in s.names]); SC = s.SC; W, H = int(2 * hw * K), int(2 * hw * K * asp); Z = np.full(W * H, -1e9, np.float32); T = np.full(W * H, -1, np.int32); l0 = np.zeros(W * H, np.float32); l1 = np.zeros(W * H, np.float32)
        a, b = np.radians(yaw), np.radians(pitch); R = np.array([[1, 0, 0], [0, np.cos(b), -np.sin(b)], [0, np.sin(b), np.cos(b)]]) @ np.array([[np.cos(a), 0, np.sin(a)], [0, 1, 0], [-np.sin(a), 0, np.cos(a)]]); P = {}
        P['f'] = ((D['f_pos'] + np.tensordot(D['f_m'], w, axes=([1], [0]))) * SC, D['f_ix']); P['m'] = ((D['m_pos'] + np.tensordot(D['m_m'], w, axes=([1], [0]))) * SC, D['m_ix']); P['b'] = (D['b_pos'][s.hb] * SC, s.bt); base = 0; off = {}
        for p in pieces:
            V, t = P[p]; Q = ((V - C) @ R.T * 1000).astype(np.float32); f = 1.0 if persp is None else (persp / np.maximum(persp - Q[:, 2], 20)); x = (Q[:, 0] * f * K + W / 2).astype(np.float32); y = (-Q[:, 1] * f * K + H / 2).astype(np.float32); z = Q[:, 2].astype(np.float32)
            if persp is not None: t = t[(z[t] < persp - 25).all(1)]
            t = np.ascontiguousarray(t, np.int32); off[p] = (base, len(t), t, V); L.ras(W, H, len(t), t, x, y, z, Z, T, l0, l1, base); base += len(t)
        im = np.zeros((W * H, 3), np.float32) + np.array([0.0, 0.35, 0.0], np.float32); ident = np.zeros(W * H, np.uint8)
        for p in pieces:
            b0, n, t, V = off[p]; q = (T >= b0) & (T < b0 + n); 
            if not q.any(): continue
            tr = t[T[q] - b0]; A, B = l0[q][:, None], l1[q][:, None]; Cc = 1 - A - B; ident[q] = {'b': 1, 'f': 2, 'm': 3}[p]
            if p == 'm': c = np.clip((D['m_col'][tr[:, 0]] * A + D['m_col'][tr[:, 1]] * B + D['m_col'][tr[:, 2]] * Cc) * mk, 0, 1)
            else:
                uv = D['f_uv'] if p == 'f' else D['b_uv'][s.hb]; u = uv[tr[:, 0]] * A + uv[tr[:, 1]] * B + uv[tr[:, 2]] * Cc; h_, w_ = s.T.shape[:2]; fx = (u[:, 0] % 1) * w_ - 0.5; fy = (u[:, 1] % 1) * h_ - 0.5; x0 = np.floor(fx).astype(int); y0 = np.floor(fy).astype(int); ax = (fx - x0)[:, None]; ay = (fy - y0)[:, None]
                g = lambda yy, xx: s.T[np.clip(yy, 0, h_ - 1), np.clip(xx, 0, w_ - 1)]; c = ((g(y0, x0) * (1 - ax) + g(y0, x0 + 1) * ax) * (1 - ay) + (g(y0 + 1, x0) * (1 - ax) + g(y0 + 1, x0 + 1) * ax) * ay) ** 2.2
            if mode == 'light':
                fn = np.cross(V[tr[:, 1]] - V[tr[:, 0]], V[tr[:, 2]] - V[tr[:, 0]]) if p == 'm' else None
                N = (D['f_nor'] if p == 'f' else D['b_nor'][s.hb]) if p != 'm' else None; nn = fn if p == 'm' else N[tr[:, 0]] * A + N[tr[:, 1]] * B + N[tr[:, 2]] * Cc; nn = (nn / np.maximum(np.linalg.norm(nn, axis=1, keepdims=True), 1e-9)) @ R.T; nn *= np.where(nn[:, 2:3] < 0, -1, 1); kk = np.array(key, float); kk /= np.linalg.norm(kk); c = c * (amb + (1.6 - amb) * np.clip(nn @ kk, 0, 1))[:, None]
            im[q] = np.clip(c, 0, 1) ** (1 / 2.2)
        if mode == 'id': im = np.array([[0, .35, 0], [0.2, 0.3, 0.9], [0.8, 0.6, 0.5], [0.9, 0.2, 0.2]], np.float32)[ident]
        return im.reshape(H, W, 3), ident.reshape(H, W)
if __name__ == '__main__':
    rig, sheet, out, shapes, views, hw, K = sys.argv[1:8]; F = Face(rig, sheet); lm = np.load(sys.argv[9]); C = lm[int(sys.argv[8])] - np.array([0, F.SC, 0]); mode = sys.argv[10] if len(sys.argv) > 10 else 'paint'; pr = float(sys.argv[11]) if len(sys.argv) > 11 else None; rows = []
    for sh in shapes.split('|'):
        k = dict((a.split('=')[0], float(a.split('=')[1])) for a in sh.split(',') if a); rows.append(np.hstack([F.draw(k, *[float(q) for q in v.split('/')], C, float(hw), float(K), mode=mode, persp=pr)[0] for v in views.split(',')]))
    I = np.vstack(rows); Image.fromarray((np.clip(I, 0, 1) * 255).astype(np.uint8)).save(out); print(out, I.shape)
