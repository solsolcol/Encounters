# tools/face/borderpaint.py <body> <in.glb> <out.glb> [<folder to work in>] · PAINT OF ONE THING ON THE SHAPE OF ANOTHER (24 Dec 2026, H-OWED; Cheryl near and far, Zavier's left ear)
#   A generated body is one skin, painted by a machine that did not always know where one thing ends: the last 6 mm of her hair and all of its underside were painted as her shirt, so from behind, and wherever her head
#   bows, a ragged white line of collar stripes ran through the tips of her hair (ending C's last shot); a strip of hair ran down the back of her ear and a patch of ear lay on the hair over it (every close shot from her left);
#   and hair lay on the back of Zavier's left ear, and a scrap of ear on the hair behind its lobe (every shot over his left shoulder). Nothing is wrong with the shape: at the ear's edge and under the hair's hem it folds sharply inward.
#   WHAT EACH TRIANGLE IS is found by both together: the cheapest line between hair and skin (or hair and cloth), where a line costs its length over smooth skin and next to nothing along a fold, and paint that says otherwise costs its area
#   (a minimum cut). Then, near those folds alone, what is painted as the wrong thing takes the paint of the right one: hair and cloth from their own clean paint mirrored over the fault's edge, skin from all the clean skin round it with its own
#   grain; and the line between the two is evened over a millimetre, so it does not follow the triangles' teeth. A HAIRLINE DRAWN ON SMOOTH SKIN IS LEFT AS IT IS (no fold, no mend): each ear has its front, beyond which nothing is touched.
#   AND HER OPEN COLLAR (24 Dec 2026, HUNT-GONE; the blind judge: "the inner edge of her collar saw-toothed like torn paper"): inside it her chest was painted as a second layer of striped cloth with torn corners, and skin was smeared on the collar's own inner side.
#   The same cut finds her chest right up to the fold where the collar meets her, all the way round; her clean skin is carried on to that fold, a little darker under the cloth, and the smear on the cloth is covered from the cloth beside it (Body.throat).
#   Only the sheet's own bytes change in the file: the points, normals, shares, bones, faces and takes are the same bytes, and that is read back. The sheet is packed as glbset.mjs packs it (webp, 93).
#   After it: sh tools/face/facecheck <file> (its pass is by the file's own sha), and look at her from behind and at both ears from 40 to 130 degrees.
#   Run on a file it has mended already it changes nothing and says so. With a folder named, the sheet as it was and as it is stand there (sheet.img, sheet-new.png).
import sys, os, atexit, shutil, json, subprocess, struct, io, ctypes, tempfile, hashlib, numpy as np, cv2
from PIL import Image
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import maximum_flow, breadth_first_order
HAIR, SKIN, CLOTH = 0, 1, 2; HERE = os.path.dirname(os.path.abspath(__file__))
# each body: millimetres a unit; what counts as clean hair; each region: its box in the file's units, the other thing, and what the cut and the mend are told (ears: FZ how far forward the ear's own outline runs in mm, y0 to y1 the height where its front meets the hairline; top: nothing over it is touched, mm; back: how far from the fold hair is looked for on the ear's back); specks: over this height every bright scrap in dark hair is painted out
CH = dict(mm=830.0, dark=74, specks=0.66, R=[dict(k='earL', box=(0.050, 0.130, 0.765, 0.885, -0.075, 0.035), o=SKIN, lam=0.05, FZ=-7.05, y0=0.832, y1=0.8405), dict(k='earR', box=(-0.130, -0.050, 0.765, 0.885, -0.075, 0.035), o=SKIN, lam=0.05, FZ=-4.2, y0=0.836, y1=0.8435),
                                dict(k='hem', box=(-0.160, 0.160, 0.575, 0.745, -0.170, 0.060), o=CLOTH, lam=0.012)],
          throat=dict(box=(-0.120, 0.120, 0.440, 0.700, -0.130, 0.160), z0=-5.0, y0=0.58, y1=0.672, y2=0.645, lam=0.012))
ZA = dict(mm=870.0, dark=88, R=[dict(k='earL', box=(0.055, 0.135, 0.735, 0.860, -0.105, 0.020), o=SKIN, lam=0.05, FZ=2.0, y0=-1, y1=-0.9, top=706.0, back=16.0)])
BODY = {'p55cherylh': CH, 'p55cheryl': CH, 'p55zavh': ZA}
SRC = r'''
#include <math.h>
void ras(int W,int H,int nt,const int*t,const float*x,const float*y,const float*z,float*Z,int*T,float*b0,float*b1){for(int i=0;i<nt;i++){int a=t[3*i],b=t[3*i+1],c=t[3*i+2];float x0=x[a],x1=x[b],x2=x[c],y0=y[a],y1=y[b],y2=y[c];float ar=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(ar==0)continue;
int xa=(int)floorf(fminf(x0,fminf(x1,x2))),xb=(int)ceilf(fmaxf(x0,fmaxf(x1,x2))),ya=(int)floorf(fminf(y0,fminf(y1,y2))),yb=(int)ceilf(fmaxf(y0,fmaxf(y1,y2)));if(xa<0)xa=0;if(ya<0)ya=0;if(xb>W-1)xb=W-1;if(yb>H-1)yb=H-1;
for(int j=ya;j<=yb;j++)for(int k=xa;k<=xb;k++){float X=k+0.5f,Y=j+0.5f;float e0=((x1-X)*(y2-Y)-(x2-X)*(y1-Y))/ar,e1=((x2-X)*(y0-Y)-(x0-X)*(y2-Y))/ar,e2=1-e0-e1;if(e0<-1e-5f||e1<-1e-5f||e2<-1e-5f)continue;float d=e0*z[a]+e1*z[b]+e2*z[c];int q=j*W+k;if(d>Z[q]){Z[q]=d;T[q]=i;b0[q]=e0;b1[q]=e1;}}}}
'''
so = os.path.join(tempfile.gettempdir(), 'enc_border_' + hashlib.sha1(SRC.encode()).hexdigest()[:10] + '.so')
if not os.path.exists(so): open(so + '.c', 'w').write(SRC); subprocess.check_call(['cc', '-O2', '-shared', '-fPIC', '-o', so, so + '.c', '-lm'])
LIB = ctypes.CDLL(so); PT = lambda a, t: a.ctypes.data_as(ctypes.POINTER(t)); ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def ras(W, H, tri, x, y, z):
    n = W * H; Z = np.full(n, -1e9, np.float32); Q = np.full(n, -1, np.int32); b0 = np.zeros(n, np.float32); b1 = np.zeros(n, np.float32); f, i = ctypes.c_float, ctypes.c_int; tri, x, y, z = [np.ascontiguousarray(a) for a in (tri.astype(np.int32), x.astype(np.float32), y.astype(np.float32), z.astype(np.float32))]
    LIB.ras(W, H, len(tri), PT(tri, i), PT(x, f), PT(y, f), PT(z, f), PT(Z, f), PT(Q, i), PT(b0, f), PT(b1, f)); return Q.reshape(H, W), b0.reshape(H, W), b1.reshape(H, W)
lum = lambda c: c @ np.array([.299, .587, .114]); rb = lambda c: c[..., 0] - c[..., 2]
class Body:
    def __init__(s, D, U):
        X = json.load(open(D + '/raw.json')); B = np.memmap(D + '/raw.bin', dtype=np.uint8, mode='r'); A = lambda k: np.frombuffer(B[X['arrays'][k][1]:X['arrays'][k][1] + 4 * X['arrays'][k][2]].tobytes(), np.uint32 if X['arrays'][k][0] == 'u' else np.float32); P, T, V, off = [], [], [], 0
        for nm in ('body', 'face'):
            if nm + '_pos' not in X['arrays']: continue
            p = A(nm + '_pos').reshape(-1, 3); P.append(p); T.append(A(nm + '_ix').astype(np.int64).reshape(-1, 3) + off); V.append(A(nm + '_uv').reshape(-1, 2)); off += len(p)
        s.U, s.P, s.T, s.V = U, np.concatenate(P), np.concatenate(T), np.concatenate(V); s.sheet = np.asarray(Image.open(D + '/sheet.img').convert('RGB')).astype(np.float32); s.H, s.W = s.sheet.shape[:2]
        _, w = np.unique(np.round(s.P * 20000).astype(np.int64), axis=0, return_inverse=True); s.TW = w.ravel()[s.T]; s.nW = s.TW.max() + 1; s.wp = np.zeros((s.nW, 3)); s.wp[s.TW.ravel()] = s.P[s.T.ravel()]      # (the pieces of its skin joined again where they touch)
        N = np.cross(s.P[s.T[:, 1]] - s.P[s.T[:, 0]], s.P[s.T[:, 2]] - s.P[s.T[:, 0]]); l = np.linalg.norm(N, axis=1); s.a = l * U * U / 2; s.N = N / (l[:, None] + 1e-12); s.C = s.P[s.T].mean(1)
        s.own, s.b0, s.b1 = ras(s.W, s.H, s.T, s.V[:, 0] * s.W, s.V[:, 1] * s.H, np.zeros(len(s.P))); s.out = s.sheet.copy(); s.chg = np.zeros((s.H, s.W), bool); s.plain = 0
    def pairs(s, ids):       # neighbours over an edge, and how sharply the surface folds inward there (degrees)
        t = s.TW[ids]; e = np.sort(np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]), 1); f = np.tile(np.arange(len(ids)), 3); k = e[:, 0] * s.nW + e[:, 1]; o = np.argsort(k, kind='stable'); k, f, e = k[o], f[o], e[o]; q = np.where(k[1:] == k[:-1])[0]; i, j, ev = f[q], f[q + 1], e[q]
        d = s.C[ids[j]] - s.C[ids[i]]; b = np.degrees(np.arccos(np.clip((s.N[ids[i]] * s.N[ids[j]]).sum(1), -1, 1))) * ((s.N[ids[i]] * d).sum(1) > 0); return i, j, ev, b
    def cut(s, box, K, lam):
        C = s.C; ids = np.where((C[:, 0] > box[0]) & (C[:, 0] < box[1]) & (C[:, 1] > box[2]) & (C[:, 1] < box[3]) & (C[:, 2] > box[4]) & (C[:, 2] < box[5]))[0]; t = s.T[ids]; n = len(ids); S = []
        for a, b in ((1 / 3, 1 / 3), (.6, .2), (.2, .6), (.2, .2), (.8, .1), (.1, .8), (.1, .1)):
            u = s.V[t[:, 0]] * a + s.V[t[:, 1]] * b + s.V[t[:, 2]] * (1 - a - b); c = s.sheet[np.clip((u[:, 1] * s.H).astype(int), 0, s.H - 1), np.clip((u[:, 0] * s.W).astype(int), 0, s.W - 1)]; h = np.clip((95 - lum(c)) / 35, 0, 1); S.append(np.stack([h, (1 - h) * np.clip((rb(c) - 22) / 22, 0, 1), (1 - h) * np.clip((44 - rb(c)) / 22, 0, 1)], -1))
        S = np.mean(S, 0); i, j, ev, b = s.pairs(ids); w = np.linalg.norm(s.wp[ev[:, 0]] - s.wp[ev[:, 1]], axis=1) * s.U * (0.02 + 0.98 * np.exp(-b / 12.0)); un = (1 - S[:, :K]) * s.a[ids][:, None] * lam; lab = S[:, :K].argmax(1); r = np.arange(n); E = lambda l: un[r, l].sum() + w[l[i] != l[j]].sum(); best = E(lab)
        for _ in range(3):
            moved = False
            for al in range(K):      # (each thing in turn offered to every triangle: the cheapest answer to that is a minimum cut)
                D0 = un[r, lab].copy(); D0[lab == al] = 1e6; e00 = np.where(lab[i] == lab[j], 0, w); e10 = w * (lab[j] != al); e01 = w * (lab[i] != al); t1 = un[:, al] - D0; np.add.at(t1, i, e10 - e00); np.add.at(t1, j, -e10)
                R = np.concatenate([np.full(n, n), r, i]); Cc = np.concatenate([r, np.full(n, n + 1), j]); v = np.round(np.minimum(np.concatenate([np.maximum(t1, 0), np.maximum(-t1, 0), e01 + e10 - e00]) * 2000, 2 ** 30 - 1)).astype(np.int32); g = v > 0; G = coo_matrix((v[g], (R[g], Cc[g])), shape=(n + 2, n + 2)).tocsr()
                left = G - maximum_flow(G, n, n + 1, method='dinic').flow; left.data[left.data < 0] = 0; left.eliminate_zeros(); x = np.ones(n + 2, bool); x[breadth_first_order(left, n, return_predecessors=False)] = False; nl = np.where(x[:n], al, lab)
                if E(nl) < best - 1e-3: best, lab, moved = E(nl), nl, True
            if not moved: break
        return ids, lab
    def mend(s, k, ids, lb, o, dark, FZ=None, y0=0, y1=0, top=1e9, back=0, **_):
        U = s.U; ear = o == SKIN; use = (lb == HAIR) | (lb == o); tw = s.TW[ids]; isH = (lb == HAIR).astype(float); a = s.a[ids]
        okH = (lambda c: (lum(c) < dark) & ~((rb(c) > 40) & (lum(c) > dark - 12))) if ear else (lambda c: (lum(c) < dark + 4) & ((rb(c) > 6) | (lum(c) < 52))); okO = (lambda c: (lum(c) > 122) & (rb(c) > 34) & ~((lum(c) > 186) & (rb(c) < 52))) if ear else (lambda c: (lum(c) > 98) & (rb(c) < 14)); rH, rO = (11.0, 5.0) if ear else (40.0, 16.0)
        # hair, yes or no, evened over the surface: its half-way line is the border
        num, den = np.zeros(s.nW), np.zeros(s.nW); [(np.add.at(num, tw[use][:, q], (isH * a)[use]), np.add.at(den, tw[use][:, q], a[use])) for q in range(3)]; h = np.where(den > 0, num / np.maximum(den, 1e-12), 0.5); e = np.unique(np.sort(np.concatenate([tw[use][:, [0, 1]], tw[use][:, [1, 2]], tw[use][:, [2, 0]]]), 1), axis=0); w = 1 / (np.linalg.norm(s.wp[e[:, 0]] - s.wp[e[:, 1]], axis=1) * U + 0.2)
        G = coo_matrix((np.concatenate([w, w]), (np.concatenate([e[:, 0], e[:, 1]]), np.concatenate([e[:, 1], e[:, 0]]))), shape=(s.nW, s.nW)).tocsr(); sm = np.asarray(G.sum(1)).ravel(); nb = sm > 0
        for _r in range(6 if ear else 3): g = (G @ h)[nb] / sm[nb]; h[nb] = 0.5 * h[nb] + 0.5 * g
        # the folds between the two (a stretch of the line is a fold by the middle of its bends within 3 mm)
        i, j, ev, b = s.pairs(ids); m = ((lb[i] == HAIR) & (lb[j] == o)) | ((lb[j] == HAIR) & (lb[i] == o)); mid = (s.wp[ev[m, 0]] + s.wp[ev[m, 1]]) / 2 * U; med = np.array([np.median(b[m][v]) for v in cKDTree(mid).query_ball_point(mid, 3.0)]); fold = (med > 22) & (mid[:, 1] < top) & (mid[:, 2] < FZ if ear else True); mid = mid[fold]
        if len(mid) < 40: sys.exit('borderpaint: ' + k + ': ' + str(len(mid)) + ' edges of a fold found; this is not the body, or not the place, the table was written for')
        tl = np.zeros(len(s.T), bool); tl[ids[use]] = True; yy, xx = np.where((s.own >= 0) & tl[np.maximum(s.own, 0)]); t = s.own[yy, xx]; e0, e1 = s.b0[yy, xx][:, None], s.b1[yy, xx][:, None]; mix = lambda q: q[:, 0] * e0 + q[:, 1] * e1 + q[:, 2] * (1 - e0 - e1); pos = mix(s.P[s.T[t]]) * U; hv = mix(h[s.TW[t]][..., None])[:, 0]
        dB = cKDTree(mid).query(pos)[0]; col = s.sheet[yy, xx]; H = hv > 0.5; lim = (pos[:, 1] < top) & (pos[:, 2] < FZ + 9 if ear else True); hid = ~H & (mix(s.N[t][:, None, :].repeat(3, 1))[:, 2] < -0.1) & (dB < back) & (lum(col) < dark) & lim; s.plain += int((H & (hv > 0.95) & (dB < rH) & lim & (lum(col) > 105)).sum() + (~H & (hv < 0.05) & (dB < max(rO, back)) & (hid | (dB < rO)) & lim & (lum(col) < 80)).sum()); near = lambda sd, same, r: same & (cKDTree(pos[sd]).query(pos, distance_upper_bound=r)[0] < r) if sd.any() else sd
        bH = near(H & (dB < rH) & lim & ~okH(col), H & (dB < rH + 2) & lim, 1.1); bO = near((~H & (dB < rO) & lim & ~okO(col)) | hid, ~H & (dB < max(rO, back) + 2) & lim, 1.0); al = ss(0.34, 0.66, hv); line = (al > 0.001) & (al < 0.999) & (dB < 4) & lim; nH = bH | (line & ~H); nO = bO | (line & H)
        gH = np.where(H & ~near(bH | line, H, 0.7) & okH(col) & (dB < rH + 45))[0]; gO = np.where(~H & ~near(bO | line, ~H, 0.9) & okO(col) & (dB < rO + 30))[0]; ph, po = col.copy(), col.copy(); said = []
        for nm, need, g, dst in (('hair', nH, gH, ph), (('skin', 'cloth')[o - 1], nO, gO, po)):
            if not need.any(): continue
            tr = cKDTree(pos[g]); p = pos[need]; d0, n0 = tr.query(p); q = 2 * pos[g[n0]] - p; d1, n1 = tr.query(q, k=4); w = 1 / (d1 + 0.05); v = (col[g[n1]] * (w / w.sum(1, keepdims=True))[..., None]).sum(1)
            if nm == 'skin': dk, nk = tr.query(p, k=min(200, len(g))); w = np.exp(-(dk / (d0[:, None] * 0.8 + 1.8)) ** 2); _d, ng = tr.query(q, k=min(24, len(g))); v = (col[g[nk]] * (w / w.sum(1, keepdims=True))[..., None]).sum(1) + (col[g[ng[:, 0]]] - col[g[ng]].mean(1)) * 0.6
            dst[need] = v; bad = bH if nm == 'hair' else bO; said.append('%s %d texels, clean paint %.1f to %.1f mm away%s' % (nm, bad.sum(), np.median(d0), d0.max(), ', %s -> %s' % (col[bad].mean(0).round().astype(int).tolist(), v[bad[need]].mean(0).round().astype(int).tolist()) if bad.any() else ''))
        wt = (1 - ss(np.where(H, rH, max(rO, back)), np.where(H, rH, max(rO, back)) + 2, dB)) * (1 - ss(top - 4, top, pos[:, 1]))
        if ear: wt = wt * np.where(H, ss(FZ + 9, FZ + 3, pos[:, 2]), pos[:, 2] < FZ + 1) * np.where((pos[:, 2] > FZ - 3) & H, ss(y0 * U, y1 * U, pos[:, 1]), 1)      # (the hair in front of the ear: the hairline stays as soft as it was)
        new = np.clip(col + (ph * al[:, None] + po * (1 - al[:, None]) - col) * wt[:, None], 0, 255); put = (bH | bO | line) & (np.abs(new - col).max(1) > 0.6); s.out[yy[put], xx[put]] = new[put]; s.chg[yy[put], xx[put]] = True; print(k + ': ' + '; '.join(said))
    def specks(s, low, dark):      # a triangle so small on the sheet that no texel is its own reads what lies between the islands: a white dot in black hair, on every close shot of her from the left
        ids = np.where(s.C[:, 1] > low)[0]; t = s.T[ids]; c = 0
        for x, y in ((1 / 3, 1 / 3), (.6, .2), (.2, .6), (.2, .2)):
            u = (s.V[t[:, 0]] * x + s.V[t[:, 1]] * y + s.V[t[:, 2]] * (1 - x - y)) * [s.W, s.H] - 0.5; i = np.floor(u).astype(int); f = u - i; g = lambda a, b: s.out[np.clip(b, 0, s.H - 1), np.clip(a, 0, s.W - 1)]; c = c + ((g(i[:, 0], i[:, 1]) * (1 - f[:, :1]) + g(i[:, 0] + 1, i[:, 1]) * f[:, :1]) * (1 - f[:, 1:]) + (g(i[:, 0], i[:, 1] + 1) * (1 - f[:, :1]) + g(i[:, 0] + 1, i[:, 1] + 1) * f[:, :1]) * f[:, 1:]) / 4
        a, dk, C = s.a[ids], lum(c) < dark, s.C[ids] * s.U; q = np.where((lum(c) > 96) & (a > 0.05))[0]; nb = cKDTree(C).query_ball_point(C[q], 6.0); q = [(i, n) for i, n in zip(q, nb) if a[n][dk[n]].sum() > 0.88 * a[n].sum()]; me = {int(ids[i]) for i, _n in q}; done = 0
        for i, n in q:
            n = np.array(n); n = n[dk[n]]; ink = (c[n] * a[n][:, None]).sum(0) / a[n].sum(); uv = s.V[t[i]] * [s.W, s.H] - 0.5; x0, y0 = np.floor(uv.min(0)).astype(int); x1, y1 = np.floor(uv.max(0)).astype(int) + 1
            for y in range(max(y0, 1), min(y1 + 1, s.H - 1)):
                for x in range(max(x0, 1), min(x1 + 1, s.W - 1)):
                    w = s.own[y - 1:y + 2, x - 1:x + 2]; o = int(s.own[y, x]); light = [k for k in set(w.ravel().tolist()) - {-1} - me if lum(s.out[y - 1:y + 2, x - 1:x + 2][w == k]).max() > dark + 20]
                    if (o < 0 or o in me) and not light: s.out[y, x] = ink; s.chg[y, x] = True; done += 1      # (never a texel that a pale neighbour of another place reads too)
        print('specks: %d bright scraps in dark hair, %d texels' % (len(q), done))
    def throat(s, box, z0, y0, y1, y2, lam, deep=0.08, **_):
        """THE OPEN COLLAR: her chest inside it was painted as a second layer of striped cloth, with torn corners against her neck, and skin was smeared on the collar's inner side. What each triangle is comes from the same cut
        (the collar meets her chest in a sharp fold all the way round); the skin's paint goes on to that fold, the cloth's stays off her. z0: the nape is left alone (mm); y0: over the button the cloth's side is mended (file's units); y1: and no higher; y2: nor hers over this (the hair's shade on her neck); deep: how much the skin darkens into the fold"""
        ids, lb = s.cut(box, 3, lam); U = s.U; use = lb != HAIR; what = np.full(len(s.T), -1); what[ids] = lb
        i, j, ev, b = s.pairs(ids); m = ((lb[i] == SKIN) & (lb[j] == CLOTH)) | ((lb[j] == SKIN) & (lb[i] == CLOTH)); mid = (s.wp[ev[m, 0]] + s.wp[ev[m, 1]]) / 2 * U; med = np.array([np.median(b[m][v]) for v in cKDTree(mid).query_ball_point(mid, 3.0)])
        if len(mid) < 60 or (med > 22).mean() < 0.9: sys.exit('borderpaint: throat: the collar\'s fold is not where the table says (%d edges, %.2f of them folded)' % (len(mid), (med > 22).mean()))
        tl = np.zeros(len(s.T), bool); tl[ids[use]] = True; yy, xx = np.where((s.own >= 0) & tl[np.maximum(s.own, 0)]); t = s.own[yy, xx]; e0, e1 = s.b0[yy, xx][:, None], s.b1[yy, xx][:, None]; mix = lambda q: q[:, 0] * e0 + q[:, 1] * e1 + q[:, 2] * (1 - e0 - e1); pos = mix(s.P[s.T[t]]) * U; col = s.sheet[yy, xx]
        # which side of the fold: farther than 3 mm off as its triangle says; nearer, by the fold's own line drawn straight through its neighbours within 4 mm, so the edge does not follow the triangles' teeth
        fold = cKDTree(mid); dB = fold.query(pos)[0]; hv = np.where(what[t] == SKIN, 9.0, -9.0); n = np.where(dB < 3.0)[0]; c = s.C[ids] * U; ps_, pc_ = [cKDTree(c[lb == k]) for k in (SKIN, CLOTH)]; cs, cc = c[lb == SKIN], c[lb == CLOTH]
        for q in n:
            v = fold.query_ball_point(pos[q], 5.0); m3 = mid[v]; w = np.exp(-(((m3 - pos[q]) ** 2).sum(1)) / 8.0); w /= w.sum(); o = w @ m3; d = m3 - o; ax = np.linalg.eigh((d * w[:, None]).T @ d)[1][:, 2]
            side = cs[ps_.query(o, k=24)[1]].mean(0) - cc[pc_.query(o, k=24)[1]].mean(0); side -= ax * (side @ ax); side /= np.linalg.norm(side) + 1e-9; hv[q] = (pos[q] - o) @ side
        S = hv > 0; lim = (pos[:, 2] > z0) & (pos[:, 1] < y1 * U); L, R = lum(col), rb(col); near = lambda sd, same, r: same & (cKDTree(pos[sd]).query(pos, distance_upper_bound=r)[0] < r) if sd.any() else sd
        okS = (L > 122) & (R > 34) & ~((L > 186) & (R < 52)); okC = (L > 84) & (R < -2); wS = S & lim & (pos[:, 1] < y2 * U) & (R < 34) & ~((L < 74) & (R > 2)); wC = ~S & lim & (pos[:, 1] > y0 * U) & (dB < 15) & (R > 1) & (L > 84); s.plain += int((wS & (hv > 1.5)).sum() + (wC & (hv < -1.5)).sum())
        bS = near(wS, S & lim, 2.6); bC = near(wC, ~S & lim, 2.0); al = ss(-0.45, 0.45, hv); line = (al > 0.001) & (al < 0.999) & (dB < 4) & lim & (near(bS | bC, lim, 4.0)); nS = bS | (line & ~S); nC = bC | (line & S)
        gS = np.where(S & ~near(bS | line, S, 1.2) & okS)[0]; gC = np.where(~S & ~near(bC | line, ~S, 1.2) & okC & (dB < 45))[0]; ps, pc = col.copy(), col.copy(); said = []
        for nm, need, g, dst, bad in (('skin', nS, gS, ps, bS), ('cloth', nC, gC, pc, bC)):
            if not need.any(): continue
            tr = cKDTree(pos[g]); p = pos[need]; d0, n0 = tr.query(p); q = 2 * pos[g[n0]] - p
            dk, nk = tr.query(p, k=min(900 if nm == 'skin' else 260, len(g)), workers=-1); w = np.exp(-(dk / (d0[:, None] + (3.0 if nm == 'skin' else 1.2))) ** 2); _d, ng = tr.query(q, k=min(24, len(g))); v = (col[g[nk]] * (w / w.sum(1, keepdims=True))[..., None]).sum(1) + (col[g[ng[:, 0]]] - col[g[ng]].mean(1)) * (0.6 if nm == 'skin' else 0.25)
            if nm == 'skin': v = v * (1 - deep * np.exp(-(dB[need] / 4.5) ** 2))[:, None]      # (a little shade where the collar stands over her)
            dst[need] = v; said.append('%s %d texels, clean paint %.1f to %.1f mm away%s' % (nm, bad.sum(), np.median(d0), d0.max(), ', %s -> %s' % (col[bad].mean(0).round().astype(int).tolist(), v[bad[need]].mean(0).round().astype(int).tolist()) if bad.any() else ''))
        new = np.clip(ps * al[:, None] + pc * (1 - al[:, None]), 0, 255); put = (bS | bC | line) & (np.abs(new - col).max(1) > 0.6); s.out[yy[put], xx[put]] = new[put]; s.chg[yy[put], xx[put]] = True; print('throat: ' + '; '.join(said))
    def finish(s):           # (the paint just beside an island's edge is read too: it takes its nearest mended neighbour's)
        _d, ix = cv2.distanceTransformWithLabels((s.own < 0).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); ly, lx = np.where(s.own >= 0); lut = np.zeros(ix.max() + 1, np.int64); lut[ix[ly, lx]] = ly * s.W + lx; q = lut[ix]; m = (s.own < 0) & (_d <= 4.5) & s.chg[q // s.W, q % s.W]; s.out[m] = s.out[q[m] // s.W, q[m] % s.W]; n = int(s.chg.sum()); s.chg |= m
        print('changed: %d texels on the body, %d beside its islands, of %d' % (n, int(m.sum()), s.H * s.W))
def swap(src, dst, webp):    # the sheet's bytes and nothing else
    raw = open(src, 'rb').read(); jl = struct.unpack_from('<I', raw, 12)[0]; J = json.loads(raw[20:20 + jl]); B = raw[28 + jl:28 + jl + struct.unpack_from('<I', raw, 20 + jl)[0]]; best = max(((J['accessors'][p['attributes']['POSITION']]['count'], p['material']) for m in J['meshes'] for p in m['primitives'] if 'material' in p and 'baseColorTexture' in J['materials'][p['material']].get('pbrMetallicRoughness', {})))[1]
    tx = J['textures'][J['materials'][best]['pbrMetallicRoughness']['baseColorTexture']['index']]; im = J['images'][tx.get('extensions', {}).get('EXT_texture_webp', {}).get('source', tx.get('source'))]; assert im['mimeType'] == 'image/webp', im; at = im['bufferView']; VW = J['bufferViews']; out = bytearray()
    for i in sorted(range(len(VW)), key=lambda q: VW[q].get('byteOffset', 0)):
        v = VW[i]; X = v.get('extensions', {}).get('EXT_meshopt_compression'); d = webp if i == at else B[(X or v).get('byteOffset', 0):(X or v).get('byteOffset', 0) + (X or v)['byteLength']]
        if X and v.get('buffer', 0) == 0 and X.get('buffer', 0) == 0: sys.exit('borderpaint: a file packed in a way this tool does not know')
        while len(out) % 8: out.append(0)
        if v.get('buffer', 0) != 0 and not X: sys.exit('borderpaint: a file packed in a way this tool does not know')
        (X or v)['byteOffset'] = len(out); (X or v)['byteLength'] = len(d); out += d
    while len(out) % 8: out.append(0)
    J['buffers'][0]['byteLength'] = len(out); j = json.dumps(J, separators=(',', ':'), ensure_ascii=False).encode(); j += b' ' * (-len(j) % 4); open(dst, 'wb').write(struct.pack('<III', 0x46546C67, 2, 28 + len(j) + len(out)) + struct.pack('<II', len(j), 0x4E4F534A) + j + struct.pack('<II', len(out), 0x004E4942) + bytes(out))
    a, b = views(src), views(dst); assert len(a) == len(b) and all(x == y for i, (x, y) in enumerate(zip(a, b)) if i != at) and b[at] == webp, 'a byte outside the sheet changed'; return len(a[at]), len(webp)
def views(f):
    raw = open(f, 'rb').read(); jl = struct.unpack_from('<I', raw, 12)[0]; J = json.loads(raw[20:20 + jl]); B = raw[28 + jl:]; r = []
    for v in J['bufferViews']: X = v.get('extensions', {}).get('EXT_meshopt_compression') or v; r.append(B[X.get('byteOffset', 0):X.get('byteOffset', 0) + X['byteLength']])
    return r
if __name__ == '__main__':
    who, src, dst = sys.argv[1:4]; OWN = len(sys.argv) < 5; D = tempfile.mkdtemp(prefix='border-') if OWN else sys.argv[4]; os.makedirs(D, exist_ok=True); atexit.register(lambda: [os.remove(os.path.join(D, f)) for f in ('raw.bin',) if os.path.exists(os.path.join(D, f))] + ([shutil.rmtree(D, ignore_errors=True)] if OWN else []))      # (90 MB of plain numbers: never left behind)
    subprocess.run(['node', os.path.join(HERE, 'faceraw.mjs'), src, D], check=True, stdout=subprocess.DEVNULL); t = BODY[who]; b = Body(D, t['mm'])
    for r in t['R']: ids, lab = b.cut(r['box'], 3 if r['o'] == CLOTH else 2, r['lam']); b.mend(ids=ids, lb=lab, dark=t['dark'], **r)
    if 'throat' in t: b.throat(**t['throat'])
    if b.plain < 250: open(dst, 'wb').write(open(src, 'rb').read()); print('nothing painted as the wrong thing here (%d texels): mended already, the file is left as it is' % b.plain); sys.exit(0)
    b.finish(); 'specks' in t and b.specks(t['specks'], t['dark']); im = np.clip(np.round(b.out), 0, 255).astype(np.uint8); Image.fromarray(im).save(D + '/sheet-new.png'); f = io.BytesIO(); Image.fromarray(im).save(f, 'WEBP', quality=93, method=6); w = f.getvalue(); q = np.asarray(Image.open(io.BytesIO(w)).convert('RGB')).astype(np.float32); m = ~b.chg; print('packed once more: elsewhere %.1f dB from the sheet as it was' % (10 * np.log10(255 ** 2 / np.mean((q[m] - b.sheet[m]) ** 2)))); print('wrote %s: the sheet %d -> %d bytes, every other byte the same' % ((dst,) + swap(src, dst, w)))
