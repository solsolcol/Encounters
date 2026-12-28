# tools/face/facedots.py <folder made by faceraw.mjs> [<picture prefix>] · BLACK PINHOLES (R180, 24 Dec 2026): the dark dots a phone draws on the skin of a face that moves.
#   THE PICTURE IS MADE AS THE GRAPHICS CHIP MAKES IT, not as a drawing tool would: each movement read from src/faces/skin.mjs's own whole-number list (11, 11 and 10 bits, its order, the shapes it lets go), summed in 32 bits; four samples
#   a pixel, each covered or not by itself, but the paint and the light worked out ONCE, at the pixel's middle, even where the triangle does not reach it; both sides of the skin drawn, the light turned round on a back. Beside it the picture
#   as it should be (every triangle lit by its true front, the paint read inside the triangle, nothing drawn twice): a pixel over a seventh darker than that, with skin on both sides of it, is a dot.
#   Three sizes (1.6, 2.4 and 4.3 pixels a millimetre: a phone's middle, close and closest face), six turns of the head, every face of the list. `count(folder, weights)` is what the face check reads (`pinholes`), and the threads of skin an open jaw draws from lip to lip (`threads`).
import os, sys, json, ctypes, subprocess, tempfile, hashlib, numpy as np
from scipy import ndimage as ndi
C_ = r'''
#include <math.h>
#include <string.h>
#include <stdlib.h>
/* gl: 1 the paint and light worked out at the pixel's middle, 2 the light turned round on a back (4: only on the body's triangles, from `nf` on); 3 as the chip was left to do it, 4 as the game asks it to (src/faces/skin.mjs edgeHook), 0 as it should be. nt triangles t, places x y (pixels) z (nearer is more), normals n, paint uv; tex W H; out rgb; who: the triangle that has most of a pixel */
static const float SX[4]={-0.125f,0.375f,-0.375f,0.125f},SY[4]={-0.375f,-0.125f,0.125f,0.375f};
void pic(int gl,int nf,int W,int H,int nt,const int*t,const float*x,const float*y,const float*z,const float*n,const float*uv,const unsigned char*tex,int tw,int th,const float*key,float amb,float*out,int*who,unsigned char*skin){
 int S4=W*H*4;float*Z=malloc(S4*4);float*C=malloc(S4*12);int*T=malloc(S4*4);for(int i=0;i<S4;i++){Z[i]=-1e30f;T[i]=-1;C[3*i]=C[3*i+1]=C[3*i+2]=0.0f;}
 for(int i=0;i<nt;i++){int a=t[3*i],b=t[3*i+1],c=t[3*i+2];double x0=x[a],x1=x[b],x2=x[c],y0=y[a],y1=y[b],y2=y[c];double ar=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(ar==0)continue;double inv=1.0/ar;
  int xa=(int)floor(fmin(x0,fmin(x1,x2))-0.5),xb=(int)ceil(fmax(x0,fmax(x1,x2))+0.5),ya=(int)floor(fmin(y0,fmin(y1,y2))-0.5),yb=(int)ceil(fmax(y0,fmax(y1,y2))+0.5);if(xa<0)xa=0;if(ya<0)ya=0;if(xb>W-1)xb=W-1;if(yb>H-1)yb=H-1;
  float sg=ar<0?1.0f:-1.0f;            /* (y runs down the picture: a front turns the other way round) */
  for(int j=ya;j<=yb;j++)for(int k=xa;k<=xb;k++){int hit=0;double g0=0,g1=0,cnt=0;
   for(int s=0;s<4;s++){double X=k+0.5+SX[s],Y=j+0.5+SY[s];double e0=((x1-X)*(y2-Y)-(x2-X)*(y1-Y))*inv,e1=((x2-X)*(y0-Y)-(x0-X)*(y2-Y))*inv,e2=1-e0-e1;
    /* the chip's own rule for an edge two triangles share: one of them has it (top-left) */
    int in=e0>=0&&e1>=0&&e2>=0;if(in){double q0=e0,q1=e1,q2=e2;if(q0==0){double dx=x2-x1,dy=y2-y1;if(ar<0){dx=-dx;dy=-dy;}if(!(dy<0||(dy==0&&dx>0)))in=0;}if(q1==0){double dx=x0-x2,dy=y0-y2;if(ar<0){dx=-dx;dy=-dy;}if(!(dy<0||(dy==0&&dx>0)))in=0;}if(q2==0){double dx=x1-x0,dy=y1-y0;if(ar<0){dx=-dx;dy=-dy;}if(!(dy<0||(dy==0&&dx>0)))in=0;}}
    if(!in)continue;float zz=(float)(e0*z[a]+e1*z[b]+e2*z[c]);int q=(j*W+k)*4+s;if(zz<=Z[q])continue;Z[q]=zz;T[q]=i;hit|=1<<s;g0+=e0;g1+=e1;cnt++;}
   if(!hit)continue;double X=k+0.5,Y=j+0.5,l0=((x1-X)*(y2-Y)-(x2-X)*(y1-Y))*inv,l1=((x2-X)*(y0-Y)-(x0-X)*(y2-Y))*inv;if(!(gl&1)){l0=g0/cnt;l1=g1/cnt;}double l2=1-l0-l1;
   float nx=l0*n[3*a]+l1*n[3*b]+l2*n[3*c],ny=l0*n[3*a+1]+l1*n[3*b+1]+l2*n[3*c+1],nz=l0*n[3*a+2]+l1*n[3*b+2]+l2*n[3*c+2],ln=sqrtf(nx*nx+ny*ny+nz*nz)+1e-9f;nx/=ln;ny/=ln;nz/=ln;if((gl&2)||((gl&4)&&i>=nf)){nx*=sg;ny*=sg;nz*=sg;}
   float d=nx*key[0]+ny*key[1]+nz*key[2];d=(d+0.25f)/1.25f;if(d<0)d=0;float lit=amb*(0.55f+0.45f*nz)+(1-amb)*d;if(lit<0)lit=0;
   double u=(l0*uv[2*a]+l1*uv[2*b]+l2*uv[2*c])*tw-0.5,v=(l0*uv[2*a+1]+l1*uv[2*b+1]+l2*uv[2*c+1])*th-0.5;if(u<0)u=0;if(v<0)v=0;if(u>tw-1.001)u=tw-1.001;if(v>th-1.001)v=th-1.001;int i0=(int)u,j0=(int)v;float ax=u-i0,ay=v-j0;const unsigned char*p=tex+3*(j0*tw+i0),*r=p+3*tw;
   for(int m=0;m<3;m++){float cc=((p[m]*(1-ax)+p[3+m]*ax)*(1-ay)+(r[m]*(1-ax)+r[3+m]*ax)*ay)/255.0f*lit*1.55f;for(int s=0;s<4;s++)if(hit>>s&1)C[((j*W+k)*4+s)*3+m]=cc;}
  }}
 for(int q=0;q<W*H;q++){int m=0;for(int c=0;c<3;c++){float s_=0;for(int s=0;s<4;s++)s_+=C[(q*4+s)*3+c];out[3*q+c]=s_*0.25f;}for(int s=0;s<4;s++)m+=T[q*4+s]>=0;skin[q]=m;who[q]=T[q*4]>=0?T[q*4]:T[q*4+1]>=0?T[q*4+1]:T[q*4+2]>=0?T[q*4+2]:T[q*4+3];}
 free(Z);free(C);free(T);}
'''
def lib():
    p = os.path.join(tempfile.gettempdir(), 'dots-%s.so' % hashlib.sha1(C_.encode()).hexdigest()[:12])
    if not os.path.exists(p): f = p + '.%d' % os.getpid(); open(f + '.c', 'w').write(C_); subprocess.run(['cc', '-O3', '-shared', '-fPIC', '-o', f, f + '.c', '-lm'], check=True); os.replace(f, p); os.unlink(f + '.c')
    L = ctypes.CDLL(p); a = lambda t: np.ctypeslib.ndpointer(t, flags='C'); i = ctypes.c_int; L.pic.argtypes = [i, i, i, i, i, a(np.int32), a(np.float32), a(np.float32), a(np.float32), a(np.float32), a(np.float32), a(np.uint8), i, i, a(np.float32), ctypes.c_float, a(np.float32), a(np.int32), a(np.uint8)]; return L
L_ = lib()
class List:                                            # src/faces/skin.mjs fxList and fxSum, number for number
    def __init__(s, P, N, turn, still=4e-5, tn=0.03):
        n, M = P.shape[:2]; s.P0 = None; s.k = []; P = P.astype(np.float32); N = (N * turn[None, :, None]).astype(np.float32)
        for k in range(M):
            a, b = P[:, k], N[:, k]; on = ((a.astype(float) ** 2).sum(1) >= still * still) | ((b.astype(float) ** 2).sum(1) > tn * tn); i = np.where(on)[0]
            if not len(i): s.k.append(None); continue
            mx, nm = max(1e-9, float(np.abs(a[i]).max())), max(1e-9, float(np.abs(b[i]).max())); q = lambda v, sc, bits: np.clip(np.floor(v / sc * ((1 << (bits - 1)) - 1) + 0.5), -((1 << (bits - 1)) - 1), (1 << (bits - 1)) - 1)
            p = np.stack([q(a[i, 0].astype(float), mx, 11), q(a[i, 1].astype(float), mx, 11), q(a[i, 2].astype(float), mx, 10) * 2.0019569], 1).astype(np.float32); t = q(b[i].astype(float), nm, 8).astype(np.float32); s.k.append((i, p, np.float32(np.float32(mx) / 1023), t, np.float32(np.float32(nm) / 127)))
    def sum(s, w, n):
        X = np.zeros((n, 3), np.float32); T = X.copy()
        for k, e in enumerate(s.k):
            if e is None: continue
            i, p, a, t, b = e; X[i] += p * np.float32(np.float32(w[k]) * a); T[i] += t * np.float32(np.float32(w[k]) * b)
        return X, T
class Face:
    def __init__(s, d):
        from PIL import Image
        M = json.load(open(d + '/raw.json')); raw = np.memmap(d + '/raw.bin', np.uint8, 'r'); g = lambda k, c, p='face': np.frombuffer(raw[M['arrays'][p + '_' + k][1]:M['arrays'][p + '_' + k][1] + 4 * M['arrays'][p + '_' + k][2]].tobytes(), np.uint32 if M['arrays'][p + '_' + k][0] == 'u' else np.float32).reshape(-1, c); m = M['pieces']['face']; s.names = m['names']; nt = len(s.names); s.g = g; s.M = M
        s.SC = float(M.get('scale') or 0.876); s.pos = g('pos', 3); s.nor = g('nor', 3); s.uv = np.ascontiguousarray(g('uv', 2)); s.ix = np.ascontiguousarray(g('ix', 3).astype(np.int32)); s.T = np.asarray(Image.open(d + '/sheet.img').convert('RGB')).copy(); s.n = len(s.pos); P = np.stack([g('t%d' % i, 3) for i in range(nt)], 1); s.w = {}
        s.area = 'face_g0' in M['arrays']; s.g0 = g('g0', 3) if s.area else None; N = np.zeros_like(P)
        for k in range(nt):
            if 'face_n%d' % k in M['arrays']: N[:, k] = g('n%d' % k, 3)
        # the body's own skin round the face, which the join runs into (its paint is the same sheet)
        s.bo = None
        if 'body_pos' in M['arrays'] and M['arrays']['body_uv']:
            bp, bn, bu, bi = g('pos', 3, 'body'), g('nor', 3, 'body'), g('uv', 2, 'body'), g('ix', 3, 'body').astype(np.int32); lo, hi = s.pos.min(0) - 0.04, s.pos.max(0) + 0.04; k = ((bp > lo) & (bp < hi)).all(1); bi = bi[k[bi].all(1)]; u, inv = np.unique(bi, return_inverse=True); s.bo = (bp[u], bn[u], bu[u], inv.reshape(-1, 3).astype(np.int32)); s.fix = s.ix; s.fn = len(s.ix); s.ix = np.ascontiguousarray(np.vstack([s.ix, s.bo[3] + s.n]).astype(np.int32)); s.uv = np.ascontiguousarray(np.vstack([s.uv, s.bo[2]]))
        # (the line where the two lips meet is dark in anyone, and what stands behind it is the mouth's own piece, not drawn here: a place there is no dot)
        if 'jawOpen' in s.names:
            jy = P[:, s.names.index('jawOpen'), 1]; q_ = np.unique(np.round(s.pos * 32767).astype(np.int64), axis=0, return_inverse=True)[1].reshape(-1); lo_, hi_ = np.full(q_.max() + 1, 9.0), np.full(q_.max() + 1, -9.0); np.minimum.at(lo_, q_, jy); np.maximum.at(hi_, q_, jy); g_ = (hi_ - lo_)[q_] * s.SC; cut = g_ > 0.002      # (to the very end of the corner, where the two lips part by a third of a millimetre: found within 6 mm of the rest of the line, so a crack anywhere else is still a crack)
            if cut.any(): from scipy.spatial import cKDTree; cut |= (g_ > 0.0003) & (cKDTree(s.pos[:len(q_)][cut]).query(s.pos[:len(q_)])[0] * s.SC < 0.006)
            s.lipt = cut[s.fix if s.bo is not None else s.ix].any(1)
        else: s.lipt = np.zeros(len(s.ix), bool)
        t = m.get('turn') or {}; s.L = List(P, N, np.array([t.get(k, 1.0) for k in s.names], np.float32))
    def posed(s, w):
        X, T = s.L.sum(np.asarray(w, np.float32), s.n); V = s.pos + X
        if s.area: g = s.g0 + T; T = g / np.sqrt(np.maximum((g * g).sum(1, keepdims=True), 0.04)) - s.g0
        V, N = V, s.nor + T
        return (V, N) if s.bo is None else (np.vstack([V, s.bo[0]]), np.vstack([N, s.bo[1]]))
YAW = (-50, -28, -8, 12, 32, 55)
def cam(V, N, yaw, K, SC, C, pitch=0):
    a, c = np.radians(yaw), np.radians(pitch); R = (np.array([[1, 0, 0], [0, np.cos(c), -np.sin(c)], [0, np.sin(c), np.cos(c)]]) @ np.array([[np.cos(a), 0, np.sin(a)], [0, 1, 0], [-np.sin(a), 0, np.cos(a)]])).astype(np.float32); Q = ((V - C) @ R.T).astype(np.float32); W = 2 * int(105 * K); H = 2 * int(135 * K); k = np.float32(SC * 1000 * K)
    return W, H, (Q[:, 0] * k + np.float32(W / 2)).astype(np.float32), (-Q[:, 1] * k + np.float32(H / 2)).astype(np.float32), np.ascontiguousarray(Q[:, 2]), np.ascontiguousarray((N @ R.T).astype(np.float32))
def pair(f, V, N, yaw, K, C, key=(0.42, 0.38, 0.82), amb=0.34, chip=4):
    W, H, x, y, z, n = cam(V, N, yaw, K, f.SC, C); ky = np.array(key, np.float32); ky /= np.linalg.norm(ky); o = []
    for gl in (chip, 0): im = np.zeros((H * W, 3), np.float32); who = np.zeros(H * W, np.int32); sk = np.zeros(H * W, np.uint8); L_.pic(gl, getattr(f, 'fn', len(f.ix)), W, H, len(f.ix), f.ix, x, y, z, n, f.uv, f.T, f.T.shape[1], f.T.shape[0], ky, amb, im, who, sk); o.append((im.reshape(H, W, 3), who.reshape(H, W), sk.reshape(H, W)))
    return o
def dots(a, b):                                        # darker by a seventh and more than what should stand there, small, with skin round it
    la, lb = a[0].mean(2), b[0].mean(2); full = ndi.minimum_filter(b[2], 5) == 4; return (lb > 0.10) & (la < 0.86 * ndi.minimum_filter(lb, 3)) & full
def holes(a):                                          # places inside the face where a sample of a pixel has no skin at all under it: a true crack
    m = a[2] == 4; return ndi.binary_closing(m, np.ones((3, 3)), iterations=1) & ~m & (ndi.uniform_filter(m.astype(float), 5) > 0.86)
# (not counted: the line where the lips meet and a millimetre and a fifth round it, and an opening that runs out of it: a mouth's own corner parting by a hair in grief. What stands behind it is the mouth, not drawn here)
def count(d, w, sizes=(1.6, 2.4, 4.3), yaws=YAW, pic=None, say=False, chip=4):
    f = d if isinstance(d, Face) else Face(d); w = json.load(open(w)) if isinstance(w, str) else w; o = [w['names'].index(k) for k in f.names]; C = np.array([f.pos[:, 0].mean(), 0.5 * (f.pos[:, 1].min() + f.pos[:, 1].max()), 0], np.float32); tot = {}; worst = (0, None); at = []
    for r in w['rec']:
        V, N = f.posed(np.array(r['w'])[o]); 
        for K in sizes:
            for y in yaws:
                a, b = pair(f, V, N, y, K, C, chip=chip); m = dots(a, b) | holes(a); tw_ = np.append(np.append(f.lipt, np.zeros(max(len(f.ix) - len(f.lipt), 0), bool)), True); lip = ndi.binary_dilation(tw_[a[1]] & (a[1] >= 0), iterations=max(2, int(round(1.2 * K)))); lab = ndi.label(ndi.binary_dilation(a[2] < 4), np.ones((3, 3)))[0]; m &= ~lip & ~np.isin(lab, np.unique(lab[lip & (lab > 0)])) & (ndi.minimum_filter(np.where((a[1] >= 0) & (a[1] < getattr(f, 'fn', len(f.ix))), 1, 0), 3) > 0); c = int(m.sum()); tot[(r['tag'], K)] = tot.get((r['tag'], K), 0) + c
                if c: at += [(r['tag'], K, y, int(t)) for t in a[1][m]]
                if c > worst[0]: worst = (c, (r['tag'], K, y, a[0], b[0], m))
    if say: print('   dots over', len(yaws), 'turns:', '; '.join('%s %s' % (t, '/'.join(str(tot[(t, K)]) for K in sizes)) for t in [r['tag'] for r in w['rec']])); print('   in all', sum(tot.values()), '; the worst picture', worst[0], worst[1] and worst[1][:3])
    if pic and worst[1]:
        from PIL import Image; t, K, y, a, b, m = worst[1]; j, k = np.where(m); c0, c1 = int(np.median(j)), int(np.median(k)); h = int(24 * K); sl = (slice(max(0, c0 - h), c0 + h), slice(max(0, c1 - h), c1 + h)); q = [np.kron(np.clip(v[sl], 0, 1), np.ones((4, 4, 1))) for v in (a, b)]; Image.fromarray((np.hstack(q) * 255).astype(np.uint8)).save(pic + '.png')
    return sum(tot.values()), at, f
def threads(f):                                        # triangles of the face that an open jaw pulls out by more than six millimetres: skin that still joins the two lips (an open mouth's own corner stretches by five)
    k = f.names.index('jawOpen') if 'jawOpen' in f.names else -1
    if k < 0 or f.L.k[k] is None: return 0, []
    w = np.zeros(len(f.names)); w[k] = 1; X, _ = f.L.sum(w, f.n); V, Q = f.pos * f.SC * 1000, (f.pos + X) * f.SC * 1000; t = f.fix if f.bo is not None else f.ix; g = lambda P, a, b: np.linalg.norm(P[t[:, a]] - P[t[:, b]], axis=1); m = np.max([g(Q, a, b) - g(V, a, b) for a, b in ((0, 1), (1, 2), (2, 0))], 0); j = np.where(m > 6)[0]; return len(j), [V[t[i]].mean(0).round(1).tolist() for i in j[:6]]
if __name__ == '__main__':
    import sys
    f = Face(sys.argv[1]); n, at, f = count(f, sys.argv[1] + '/w.json', pic=sys.argv[2] if len(sys.argv) > 2 else None, say=True); print('   threads of skin between the lips, the jaw open:', *threads(f))
