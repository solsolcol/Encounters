#!/usr/bin/env python3
"""v33.0 (R166, the night clerk, 23 Dec 2026): A SHIPPED BODY'S PAINT MADE FINER, NOTHING ELSE OF IT TOUCHED. A person made
for a crowd carries a small colour sheet (1,024 or less); brought before the lens, or given a face, he needs his paint as
fine as a hero's. The game's file keeps its own layout (its charts, laid out with margins by tools/repaint.py), so only the
picture is made again: every triangle of the shipped body is found on the generator's own body (kept on the sources branch,
masters/<v>/src/body-<name>-<triangles>.glb, whose sheet is 8,192), and each new texel takes the average, in light, of
8 x 8 looks at that sheet through the triangle's old coordinates; the gaps are filled outward from each chart's edge.
Refused unless every place and every triangle of the one is on the other (within a third of a millimetre).

  python3 -I tools/sheetfine.py <shipped .glb, written plain: tools/glbplain.mjs> <the generator's body .glb> <pixels> <out.png>

Prints how far the new picture, brought down to the shipped sheet's own size, lies from that sheet: a few levels of 255 (its
compression) when the two bodies belong together."""
import ctypes, io, json, os, struct, subprocess, sys, tempfile
import numpy as np
from PIL import Image
from scipy import ndimage
from scipy.spatial import cKDTree
Image.MAX_IMAGE_PIXELS = None
CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}
C = r'''
#include <math.h>
void bake(int n,const float*A,const float*B,int W,int S,int w,int h,const unsigned char*im,const float*lin,float*acc,float*cnt){
 int F=W*S; for(int t=0;t<n;t++){const float*a=A+6*t,*b=B+6*t; double x0=a[0]*F,y0=a[1]*F,x1=a[2]*F,y1=a[3]*F,x2=a[4]*F,y2=a[5]*F;
  double ar=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0); if(fabs(ar)<1e-12)continue;
  int lx=floor(fmin(x0,fmin(x1,x2))),hx=ceil(fmax(x0,fmax(x1,x2))),ly=floor(fmin(y0,fmin(y1,y2))),hy=ceil(fmax(y0,fmax(y1,y2)));
  if(lx<0)lx=0;if(ly<0)ly=0;if(hx>=F)hx=F-1;if(hy>=F)hy=F-1;
  for(int y=ly;y<=hy;y++)for(int x=lx;x<=hx;x++){double px=x+.5,py=y+.5;
   double l1=((px-x0)*(y2-y0)-(x2-x0)*(py-y0))/ar,l2=((x1-x0)*(py-y0)-(px-x0)*(y1-y0))/ar,l0=1-l1-l2; if(l0<-1e-9||l1<-1e-9||l2<-1e-9)continue;
   double u=(l0*b[0]+l1*b[2]+l2*b[4])*w-.5,v=(l0*b[1]+l1*b[3]+l2*b[5])*h-.5; int iu=floor(u),iv=floor(v); double fu=u-iu,fv=v-iv;
   long q=(long)(y/S)*W+x/S; for(int c=0;c<3;c++){double s=0; for(int k=0;k<4;k++){int uu=iu+(k&1),vv=iv+(k>>1); uu=uu<0?0:uu>=w?w-1:uu; vv=vv<0?0:vv>=h?h-1:vv;
     s+=lin[im[3*((long)vv*w+uu)+c]]*((k&1)?fu:1-fu)*((k>>1)?fv:1-fv);} acc[3*q+c]+=s;} cnt[q]+=1;}}}
'''


def body(path):
    b = open(path, 'rb').read()
    n = struct.unpack('<I', b[12:16])[0]
    J, B = json.loads(b[20:20 + n]), b[20 + n + 8:]
    if [e for e in J.get('extensionsRequired', []) if 'meshopt' in e or 'quant' in e]:
        raise SystemExit(f'{path}: write it plain first (node tools/glbplain.mjs)')

    def acc(i):
        a = J['accessors'][i]; v = J['bufferViews'][a['bufferView']]; t = CT[a['componentType']]; c = NC[a['type']]
        o = v.get('byteOffset', 0) + a.get('byteOffset', 0); size = c * np.dtype(t).itemsize; st = v.get('byteStride') or size
        r = np.frombuffer(B, np.uint8, count=st * (a['count'] - 1) + size, offset=o)
        return r[np.arange(a['count'])[:, None] * st + np.arange(size)[None]].copy().view(t).reshape(-1, c)
    prims = [p for m in J['meshes'] for p in m['primitives']]
    if len(prims) != 1:
        raise SystemExit(f'{path}: {len(prims)} pieces, one is wanted (a body without a face)')
    p = prims[0]
    tex = J['textures'][J['materials'][p['material']]['pbrMetallicRoughness']['baseColorTexture']['index']]
    im = tex.get('source', (tex.get('extensions') or {}).get('EXT_texture_webp', {}).get('source'))
    v = J['bufferViews'][J['images'][im]['bufferView']]
    sheet = np.ascontiguousarray(np.asarray(Image.open(io.BytesIO(B[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']])).convert('RGB')))
    return acc(p['attributes']['POSITION']).astype(np.float64), acc(p['attributes']['TEXCOORD_0']).astype(np.float64), acc(p['indices']).reshape(-1, 3).astype(np.int64), sheet


def pair(P, I, Q, K):
    """the generator's triangle, and its corner, under each corner of the shipped one"""
    s = (Q[:, 1].max() - Q[:, 1].min()) / (P[:, 1].max() - P[:, 1].min())
    P = (P - (P.max(0) + P.min(0)) / 2) * s + (Q.max(0) + Q.min(0)) / 2
    places, qi = np.unique(Q, axis=0, return_inverse=True)
    qi = qi.ravel()
    d, w = cKDTree(places).query(P)
    if d.max() > 0.00035:
        raise SystemExit(f'refused: a point of the shipped body lies {d.max() * 1000:.2f} mm from any place of the other: not the same body')
    have = {}
    for k, r in enumerate(map(tuple, np.sort(qi[K], 1))):
        have.setdefault(r, []).append(k)
    Pn = np.cross(P[I[:, 1]] - P[I[:, 0]], P[I[:, 2]] - P[I[:, 0]])
    Qn = np.cross(Q[K[:, 1]] - Q[K[:, 0]], Q[K[:, 2]] - Q[K[:, 0]])
    out, lost = np.zeros((len(I), 3), np.int64), 0
    for k, r in enumerate(map(tuple, np.sort(w[I], 1))):
        L = have.get(r)
        if not L:
            lost += 1
            continue
        q = max(L, key=lambda c: Pn[k] @ Qn[c])
        for e in range(3):
            out[k, e] = K[q][np.flatnonzero(qi[K[q]] == w[I[k, e]])[0]]
    if lost:
        raise SystemExit(f'refused: {lost} of {len(I)} triangles are not on the other body')
    print(f'{len(I)} triangles found on the generator\'s body, its places within {d.max() * 1000:.2f} mm')
    return out


def bake(new, src, sheet, px, ss=8):
    f = os.path.join(tempfile.mkdtemp(), 'bake')
    open(f + '.c', 'w').write(C)
    subprocess.run(['cc', '-O3', '-shared', '-fPIC', '-o', f + '.so', f + '.c', '-lm'], check=True)
    L = ctypes.CDLL(f + '.so')
    i = np.arange(256) / 255.0
    lin = np.where(i <= 0.04045, i / 12.92, ((i + 0.055) / 1.055) ** 2.4).astype(np.float32)
    acc, cnt = np.zeros((px, px, 3), np.float32), np.zeros((px, px), np.float32)
    fp, bp = ctypes.POINTER(ctypes.c_float), ctypes.POINTER(ctypes.c_ubyte)
    a, b = np.ascontiguousarray(new.astype(np.float32)), np.ascontiguousarray(src.astype(np.float32))
    L.bake(len(a), a.ctypes.data_as(fp), b.ctypes.data_as(fp), px, ss, sheet.shape[1], sheet.shape[0], sheet.ctypes.data_as(bp), lin.ctypes.data_as(fp), acc.ctypes.data_as(fp), cnt.ctypes.data_as(fp))
    have = cnt > 0
    acc /= np.maximum(cnt, 1)[..., None]
    ix = ndimage.distance_transform_edt(~have, return_distances=False, return_indices=True)
    acc = acc[ix[0], ix[1]]
    s = np.where(acc <= 0.0031308, acc * 12.92, 1.055 * np.maximum(acc, 1e-9) ** (1 / 2.4) - 0.055)
    return (np.clip(s, 0, 1) * 255 + 0.5).astype(np.uint8), have


def main(a):
    if len(a) != 4:
        print(__doc__)
        return 2
    P, U, I, now = body(a[0])
    Q, V, K, big = body(a[1])
    px = int(a[2])
    at = pair(P, I, Q, K)
    small, have = bake(U[I], V[at], big, now.shape[0])
    d = np.abs(small.astype(int) - now.astype(int)).max(-1)[have]
    print(f'at the shipped sheet\'s own {now.shape[0]} pixels the paint laid again lies {d.mean():.1f} levels of 255 from it on average, 99 in 100 texels within {np.percentile(d, 99):.0f}')
    if d.mean() > 6:
        print('refused: not the paint this body was shipped with')
        return 1
    im, have = bake(U[I], V[at], big, px)
    Image.fromarray(im).save(a[3])
    print(f'wrote {a[3]}: {px} x {px}, {100 * have.mean():.0f} % of it under a chart, from a sheet of {big.shape[1]}')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
