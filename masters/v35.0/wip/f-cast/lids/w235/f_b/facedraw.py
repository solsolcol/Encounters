# tools/face/facedraw.py · A FINISHED FACE DRAWN AS THE GAME DRAWS IT, from its own file, without a browser (R166): the skin and the body's head, the lids as c_cast.js lidHook lays them (LIDVERT the shape,
# lidatlas.py compose the paint), the lashes as lashHook does, the mouth. What the chapter's lamps do is not here: one lamp and a soft fill, or the paint alone, or the shape alone. facecheck.py reads its pictures.
import os, sys, json, ctypes, subprocess, tempfile, hashlib, numpy as np; T_ = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, T_)
from PIL import Image; import lidatlas as LA
C_ = r'''
#include <math.h>
void ras(int W,int H,int nt,const int*t,const float*x,const float*y,const float*z,float*Z,int*T,float*L0,float*L1,int base){
 for(int i=0;i<nt;i++){int a=t[3*i],b=t[3*i+1],c=t[3*i+2];float x0=x[a],x1=x[b],x2=x[c],y0=y[a],y1=y[b],y2=y[c];float den=(y1-y2)*(x0-x2)+(x2-x1)*(y0-y2);if(fabsf(den)<1e-7f)continue;
  float mnx=fminf(x0,fminf(x1,x2)),mxx=fmaxf(x0,fmaxf(x1,x2)),mny=fminf(y0,fminf(y1,y2)),mxy=fmaxf(y0,fmaxf(y1,y2));int xa=(int)floorf(mnx),xb=(int)ceilf(mxx),ya=(int)floorf(mny),yb=(int)ceilf(mxy);
  if(xa<0)xa=0;if(ya<0)ya=0;if(xb>W-1)xb=W-1;if(yb>H-1)yb=H-1;
  for(int j=ya;j<=yb;j++)for(int k=xa;k<=xb;k++){float X=k+0.5f,Y=j+0.5f;float l0=((y1-y2)*(X-x2)+(x2-x1)*(Y-y2))/den,l1=((y2-y0)*(X-x2)+(x0-x2)*(Y-y2))/den,l2=1-l0-l1;if(l0<-1e-4f||l1<-1e-4f||l2<-1e-4f)continue;float zz=l0*z[a]+l1*z[b]+l2*z[c];int q=j*W+k;if(zz>Z[q]){Z[q]=zz;T[q]=base+i;L0[q]=l0;L1[q]=l1;}}}
}
void shut(int ns,const float*S,const float*D,int nr,int nt,const float*V,float far,float*out){   /* of nr directions at every place, the share shut in by a triangle nearer than `far` */
 for(int i=0;i<ns;i++){int h=0;for(int r=0;r<nr;r++){const float*o=S+3*i,*d=D+3*(i*nr+r);for(int k=0;k<nt;k++){const float*a=V+9*k;float e1x=a[3]-a[0],e1y=a[4]-a[1],e1z=a[5]-a[2],e2x=a[6]-a[0],e2y=a[7]-a[1],e2z=a[8]-a[2];
   float px=d[1]*e2z-d[2]*e2y,py=d[2]*e2x-d[0]*e2z,pz=d[0]*e2y-d[1]*e2x,det=e1x*px+e1y*py+e1z*pz;if(fabsf(det)<1e-12f)continue;float inv=1/det,sx=o[0]-a[0],sy=o[1]-a[1],sz=o[2]-a[2],u=(sx*px+sy*py+sz*pz)*inv;if(u<0||u>1)continue;
   float qx=sy*e1z-sz*e1y,qy=sz*e1x-sx*e1z,qz=sx*e1y-sy*e1x,v=(d[0]*qx+d[1]*qy+d[2]*qz)*inv;if(v<0||u+v>1)continue;float w=(e2x*qx+e2y*qy+e2z*qz)*inv;if(w>1e-3f&&w<far){h++;break;}}}out[i]=(float)h/nr;}
}
void blend(int W,int H,int nt,const int*t,const float*x,const float*y,const float*z,const float*Z,const float*uv,const float*vv,const float*P,int pw,int ph,float*im){   /* soft cards, far to near, over what is drawn: uv their sheet, vv how much the eye is open behind (cover up, a step browner) */
 for(int i=0;i<nt;i++){int a=t[3*i],b=t[3*i+1],c=t[3*i+2];float x0=x[a],x1=x[b],x2=x[c],y0=y[a],y1=y[b],y2=y[c];float den=(y1-y2)*(x0-x2)+(x2-x1)*(y0-y2);if(fabsf(den)<1e-7f)continue;
  int xa=(int)floorf(fminf(x0,fminf(x1,x2))),xb=(int)ceilf(fmaxf(x0,fmaxf(x1,x2))),ya=(int)floorf(fminf(y0,fminf(y1,y2))),yb=(int)ceilf(fmaxf(y0,fmaxf(y1,y2)));if(xa<0)xa=0;if(ya<0)ya=0;if(xb>W-1)xb=W-1;if(yb>H-1)yb=H-1;
  for(int j=ya;j<=yb;j++)for(int k=xa;k<=xb;k++){float X=k+0.5f,Y=j+0.5f;float l0=((y1-y2)*(X-x2)+(x2-x1)*(Y-y2))/den,l1=((y2-y0)*(X-x2)+(x0-x2)*(Y-y2))/den,l2=1-l0-l1;if(l0<0||l1<0||l2<0)continue;float zz=l0*z[a]+l1*z[b]+l2*z[c];int q=j*W+k;if(zz<Z[q]-0.05f)continue;
   float u=(l0*uv[2*a]+l1*uv[2*b]+l2*uv[2*c])*pw-0.5f,v=(l0*uv[2*a+1]+l1*uv[2*b+1]+l2*uv[2*c+1])*ph-0.5f,o=l0*vv[a]+l1*vv[b]+l2*vv[c];if(u<0)u=0;if(v<0)v=0;if(u>pw-1.001f)u=pw-1.001f;if(v>ph-1.001f)v=ph-1.001f;int i0=(int)u,j0=(int)v;float ax=u-i0,ay=v-j0,s[4];
   for(int m=0;m<4;m++)s[m]=(P[4*(j0*pw+i0)+m]*(1-ax)+P[4*(j0*pw+i0+1)+m]*ax)*(1-ay)+(P[4*((j0+1)*pw+i0)+m]*(1-ax)+P[4*((j0+1)*pw+i0+1)+m]*ax)*ay;
   float al=1-powf(1-s[3],1+0.6f*o);static const float br[3]={0.953f,0.883f,0.839f};for(int m=0;m<3;m++)im[3*q+m]=im[3*q+m]*(1-al)+s[m]*0.9f*(1+o*(br[m]-1))*al;}}
}
'''
def lib():
    p = os.path.join(tempfile.gettempdir(), 'facedraw-%s.so' % hashlib.sha1(C_.encode()).hexdigest()[:12])
    if not os.path.exists(p): f = p + '.%d' % os.getpid(); open(f + '.c', 'w').write(C_); subprocess.run(['cc', '-O3', '-shared', '-fPIC', '-o', f, f + '.c', '-lm'], check=True); os.replace(f, p); os.unlink(f + '.c')
    L = ctypes.CDLL(p); fp = np.ctypeslib.ndpointer(np.float32, flags='C'); ip = np.ctypeslib.ndpointer(np.int32, flags='C'); i = ctypes.c_int; L.ras.argtypes = [i, i, i, ip, fp, fp, fp, fp, ip, fp, fp, i]; L.blend.argtypes = [i, i, i, ip, fp, fp, fp, fp, fp, fp, fp, i, i, fp]; L.shut.argtypes = [i, fp, fp, i, i, fp, ctypes.c_float, fp]; return L
L_ = lib(); smo = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1)); MORPHS = ['blink', 'jaw', 'wide', 'round', 'press', 'smile', 'browUp', 'worry', 'lookX', 'lookY', 'lidUp']
def read(im, u, v):                                    # a sheet read as the game reads it, half a point inside its edges
    h, w = im.shape[:2]; x = np.clip(u * w - 0.5, 0, w - 1); y = np.clip(v * h - 0.5, 0, h - 1); x0 = np.floor(x).astype(int); y0 = np.floor(y).astype(int); x1 = np.minimum(x0 + 1, w - 1); y1 = np.minimum(y0 + 1, h - 1); fx = (x - x0)[..., None]; fy = (y - y0)[..., None]
    if im.dtype == np.uint8: fx = fx.astype(np.float32) / 255; fy = fy.astype(np.float32); return (im[y0, x0] * (np.float32(1 / 255) - fx) + im[y0, x1] * fx) * (1 - fy) + (im[y1, x0] * (np.float32(1 / 255) - fx) + im[y1, x1] * fx) * fy      # (a sheet kept as its bytes, 0..1 when read)
    return (im[y0, x0] * (1 - fx) + im[y0, x1] * fx) * (1 - fy) + (im[y1, x0] * (1 - fx) + im[y1, x1] * fx) * fy
class Head:
    def __init__(s, d):
        s.M = json.load(open(d + '/index.json')); A = {n: np.fromfile(d + '/%s.bin' % n, dict(Float32Array=np.float32, Uint32Array=np.uint32)[t]) for n, (t, k) in s.M['arrays'].items()}; s.SC = float(s.M.get('scale') or 0.85); s.P = {}
        for k in s.M['has']:
            q = dict(pos=A[k + '_pos'].reshape(-1, 3), ix=np.ascontiguousarray(A[k + '_ix'].astype(np.int32).reshape(-1, 3)))
            for n, c in (('nor', 3), ('uv', 2), ('uv1', 2), ('col', 3)):
                if k + '_' + n in A: q[n] = A[k + '_' + n].reshape(-1, c)
            n = s.M['pieces'][k]['targets']; q['m'] = np.stack([A[k + '_t%d' % i].reshape(-1, 3) for i in range(n)], 1) if n and k != 'body' else None; q['mn'] = A[k + '_n0'].reshape(-1, 3) if k + '_n0' in A else None; s.P[k] = q
        im = lambda n, m: np.asarray(Image.open(d + '/%s.img' % n).convert(m)); s.T = im('sheet', 'RGB').copy(); s.lids = 'lids_paint' in s.M and 'lids_data' in s.M and 'face' in s.P and 'uv1' in s.P['face']; s.line = None; s.names = (s.M['pieces'].get('face') or {}).get('names') or MORPHS
        if s.lids:
            s.P8 = im('lids_paint', 'RGBA'); s.D8 = im('lids_data', 'RGBA'); p, q = s.P['face']['pos'][:, :2], s.P['face']['uv1']; k = ((q > 0.02) & (q < 0.98)).all(1)
            if k.sum() > 50: s.line = [np.polyfit(p[k, c], q[k, c], 1) for c in (0, 1)]
            s.ride = bool(s.M.get('lid')) and len(s.M['lid']) == 4 and s.M['lid'][3] < 0.2 and s.P8.shape[0] == LA.TH
        s.lids = s.lids and s.line is not None
    def place(s, p): return np.polyval(s.line[0], p[:, 0]), np.polyval(s.line[1], p[:, 1])          # a point's place in the lids' sheets
    def num(s, qx, qy): d = read(s.D8, qx, qy); return d[..., 0] * 4 - 1, d[..., 1] * 0.016, d[..., 2]      # how far down the eye it lies; how far the lid travels there (m); across the eye
    def share(s, p, b):                                # c_cast.js LIDVERT: how much of the shut lid's shape a point has at this blink
        out = np.full(len(p), b, float)
        if b < 0.004 or b > 0.996: return out
        qx, qy = s.place(p); m = (qx >= 0) & (qx <= 1) & (qy >= 0) & (qy <= 1); v, h, _ = s.num(qx[m], qy[m]); e = 0.00045 / np.maximum(h, 0.0006); on, end, kc = smo(0, 0.08, b), smo(0.84, 1.0, b), smo(0.45, 1.0, b)
        lid = np.maximum(smo(v - e, v + e, b) * on, end); over = b + (on - b) * smo(-0.35, 0, v); q = over + (lid - over) * smo(-0.02, 0.02, v); out[m] = kc + (q - kc) * smo(0.0030, 0.0062, h); return out
    def posed(s, k, piece):                            # a piece's points, metres, in these shapes
        q = s.P[piece]; V = q['pos'].astype(np.float64)
        if q['m'] is None: return V * s.SC, q.get('nor')
        w = np.array([k.get(n, 0.0) for n in s.names[:q['m'].shape[1]]]); b = float(k.get('blink', 0)); V = V + np.tensordot(q['m'], w, axes=([1], [0])); N = q.get('nor')
        if piece == 'face' and b > 0 and s.lids and s.ride: wl = s.share(V, b); V = V + q['m'][:, 0] * (wl - b)[:, None]; N = N + q['mn'] * s.share(q['pos'], b)[:, None] if q['mn'] is not None else N
        if piece == 'lid' and s.lids and s.ride and q['m'].shape[1] > 4: V = V + q['m'][:, 4] * (4 * b * (1 - b) - w[4])
        return V * s.SC, N
    def draw(s, k, yaw, C, hw, K, pitch=0, asp=0.66, mode='light', ss=2, lash=True, key=(0.35, 0.45, 0.85), amb=0.45, pieces=('face', 'body', 'mouth'), cover=False):
        b = float(k.get('blink', 0)); K = K * ss; W, H = 2 * int(round(hw * K / 2)) * 1, 2 * int(round(hw * K * asp / 2)) * 1; W, H = 2 * W, 2 * H; a, c = np.radians(yaw), np.radians(pitch)
        Rm = np.array([[1, 0, 0], [0, np.cos(c), -np.sin(c)], [0, np.sin(c), np.cos(c)]]) @ np.array([[np.cos(a), 0, np.sin(a)], [0, 1, 0], [-np.sin(a), 0, np.cos(a)]]); Z = np.full(W * H, -1e9, np.float32); T = np.full(W * H, -1, np.int32); l0 = np.zeros(W * H, np.float32); l1 = l0.copy(); base = 0; off = {}; back = np.zeros(W * H, bool)
        for p in pieces:
            if p not in s.P: continue
            V, N = s.posed(k, p); t = s.P[p]['ix']; Q = ((V - C) @ Rm.T * 1000).astype(np.float32); near = (np.abs(Q[:, 0]) < hw * 1.6 + 8) & (np.abs(Q[:, 1]) < hw * asp * 1.6 + 8); t = np.ascontiguousarray(t[near[t].any(1)]); L_.ras(W, H, len(t), t, (Q[:, 0] * K + W / 2).astype(np.float32), (-Q[:, 1] * K + H / 2).astype(np.float32), np.ascontiguousarray(Q[:, 2]), Z, T, l0, l1, base); off[p] = (base, t, V, N, Q); base += len(t)
        im = np.zeros((W * H, 3), np.float32) + np.array([0.10, 0.12, 0.16], np.float32); kk = np.array(key, float); kk /= np.linalg.norm(kk); ident = np.zeros(W * H, np.uint8)
        for n_, p in enumerate(pieces, 1):
            if p not in off: continue
            b0, t, V, N, Q = off[p]; qa = np.flatnonzero((T >= b0) & (T < b0 + len(t))); ident[qa] = n_
            for lo_ in range(0, len(qa), 120000):              # (a piece of the picture at a time: a large one took half a gigabyte)
                q = qa[lo_:lo_ + 120000]; tr = t[T[q] - b0]; A, B = l0[q][:, None], l1[q][:, None]; Cc = 1 - A - B; mix = lambda M: M[tr[:, 0]] * A + M[tr[:, 1]] * B + M[tr[:, 2]] * Cc; e = np.cross(Q[tr[:, 1]] - Q[tr[:, 0]], Q[tr[:, 2]] - Q[tr[:, 0]]); back[q] = e[:, 2] < 0
                if p == 'mouth': col = np.clip(mix(s.P[p]['col']) * 0.46, 0, 1) if 'col' in s.P[p] else np.full((len(q), 3), 0.1)
                else:
                    uv = mix(s.P[p]['uv']); col = read(s.T, uv[:, 0] % 1, uv[:, 1] % 1)
                    if p == 'face' and b > 0.004 and s.lids and s.ride:
                        qx, qy = s.place(mix(V / s.SC)); m = (qx > 0) & (qx < 1) & (qy > 0) & (qy < 1)
                        if m.any(): col[m] = LA.compose(s.P8, s.D8, col[m], b, np.clip(qx[m], 0.002, 0.998), np.clip(qy[m], 0.004, 0.996))
                    col = np.clip(col, 0, 1) ** 2.2
                if mode == 'shape': col = np.full_like(col, 0.5)
                if mode != 'paint':
                    nn = (mix(N) if N is not None else e) @ Rm.T if p != 'mouth' else e; nn = nn / np.maximum(np.linalg.norm(nn, axis=1, keepdims=True), 1e-9); nn = np.where(nn[:, 2:3] < 0, -nn, nn) if p == 'mouth' else nn; col = col * (amb + (1.6 - amb) * np.clip(nn @ kk, 0, 1))[:, None]
                im[q] = np.clip(col, 0, 1) ** (1 / 2.2)
        im = np.ascontiguousarray(im.astype(np.float32)); s.bare = im.reshape(H, W, 3).copy() if ss == 1 else None
        if lash and 'lid' in s.P and s.lids:
            V, _ = s.posed(k, 'lid'); Q = ((V - C) @ Rm.T * 1000).astype(np.float32); t = s.P['lid']['ix']; o = np.zeros(len(V), np.float32)
            if s.ride and b > 0.02: v, h, u = s.num(*s.place(V / s.SC)); o = (smo(b - 0.02, b + 0.05, v) * (1 - smo(0.95, 1.15, v)) * smo(0, 0.06, u) * smo(0, 0.06, 1 - u) * smo(0.02, 0.25, b)).astype(np.float32)
            t = np.ascontiguousarray(t[np.argsort(Q[t][:, :, 2].mean(1), kind='stable')]); P = np.ascontiguousarray(s.P8.astype(np.float32) / 255); L_.blend(W, H, len(t), t, (Q[:, 0] * K + W / 2).astype(np.float32), (-Q[:, 1] * K + H / 2).astype(np.float32), np.ascontiguousarray(Q[:, 2]), Z, np.ascontiguousarray(s.P['lid']['uv'].astype(np.float32)), o, P, P.shape[1], P.shape[0], im)
            if cover: s.cover = np.zeros((W * H, 3), np.float32); L_.blend(W, H, len(t), t, (Q[:, 0] * K + W / 2).astype(np.float32), (-Q[:, 1] * K + H / 2).astype(np.float32), np.ascontiguousarray(Q[:, 2]), Z, np.ascontiguousarray(s.P['lid']['uv'].astype(np.float32)), o * 0, np.ascontiguousarray(np.dstack([np.full_like(P[..., :3], 1 / 0.9), P[..., 3:]])), P.shape[1], P.shape[0], s.cover); s.cover = s.cover[:, 0].reshape(H, W)
        out = im.reshape(H, W, 3); info = dict(ident=ident.reshape(H, W), back=back.reshape(H, W), Z=Z.reshape(H, W), K=K)
        return (out.reshape(H // ss, ss, W // ss, ss, 3).mean((1, 3)) if ss > 1 else out), info
