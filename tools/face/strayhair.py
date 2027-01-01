#!/home/user/mpenv/bin/python
"""strayhair.py <lighter.glb> <close.glb> [--write] · A BLACK PATCH ON A CHEEK (1 Jan 2027, Chad's R432: "And why is there a black patch on his face"). Where the lighter body's paint is dark on a spot where the close body has skin, the spot takes the close body's colour; nothing else of the sheet is touched, and every file that carries the same sheet is given the new one, so that it stays one picture on the chip.
Asked first (no --write): what would be painted, in square centimetres, and where on him."""
import json, sys, io, struct, numpy as np; from PIL import Image; from scipy.spatial import cKDTree; from scipy.ndimage import gaussian_filter
import subprocess, tempfile, os; D9 = tempfile.mkdtemp(); R9 = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
for q, f in (('a', sys.argv[1]), ('b', sys.argv[2])): subprocess.run(['node', 'tools/face/bodyout.mjs', os.path.abspath(f), D9 + '/%s.json' % q, D9 + '/%s_' % q], cwd=R9, check=True, stdout=subprocess.DEVNULL)      # (both bodies written out: the lighter one to be mended, the close one to be held against)
def load(j,pre):
    o=[]
    for q in json.load(open(j)):
        if not q['uv']: continue
        try: im=np.asarray(Image.open(pre+q['mesh']+'.webp').convert('RGB')).astype(float)/255
        except Exception: im=None
        o.append([q['mesh'],np.array(q['pos']).reshape(-1,3),np.array(q['uv']).reshape(-1,2),np.array(q['idx']).reshape(-1,3),im])
    return o
def samp(im,uv): H,W=im.shape[:2]; return im[np.clip((uv[...,1]%1*H).astype(int),0,H-1),np.clip((uv[...,0]%1*W).astype(int),0,W-1)]
F=[x for x in load(D9+'/a.json',D9+'/a_') if x[0]=='Mesh_0'][0]; A=load(D9+'/b.json',D9+'/b_'); base=[x for x in A if x[0]=='Mesh_0'][0][4]; N=[x for x in A if x[0] in ('face','Mesh_0')]
for n in N:
    if n[4] is None: n[4]=base
L=np.array([.2126,.7152,.0722]); g=[(i/12,j/12,1-i/12-j/12) for i in range(1,12) for j in range(1,12-i)]; bary=np.array(g); small=np.array([[1/3,1/3,1/3],[.7,.15,.15],[.15,.7,.15],[.15,.15,.7]])
_,P,U,I,im=F; h=np.where(P[I].mean(1)[:,1]>.70)[0]; pts=np.einsum('bk,tkc->tbc',bary,P[I[h]]); col=samp(im,np.einsum('bk,tkc->tbc',bary,U[I[h]]))
NP=[];NC=[]
for n,p,u,i,m in N: sel=np.where(p[i].mean(1)[:,1]>.68)[0]; NP.append(np.einsum('bk,tkc->tbc',small,p[i[sel]]).reshape(-1,3)); NC.append(samp(m,np.einsum('bk,tkc->tbc',small,u[i[sel]])).reshape(-1,3))
NP=np.vstack(NP);NC=np.vstack(NC); T=cKDTree(NP); d,k=T.query(pts.reshape(-1,3),k=6); near=np.median(NC[k],1).reshape(col.shape); bad=(col@L<.17)&(near@L>.27); nb=bad.mean(1)
W = H = im.shape[0]; out = im.copy(); mask = np.zeros((H, W)); C = P[I[h]].mean(1); pick = [q for q in np.where(nb > .02)[0] if C[q][2] > .03 and C[q][1] < .86]; print('faces looked at:', len(pick))
for q in pick:
    t = U[I[h[q]]] % 1 * W; x0, y0 = np.floor(t.min(0)).astype(int) - 2; x1, y1 = np.ceil(t.max(0)).astype(int) + 3; X, Y = np.meshgrid(np.arange(x0, x1) + .5, np.arange(y0, y1) + .5); a, b, c = t; D = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
    if abs(D) < 1e-6: continue
    u = ((b[1] - c[1]) * (X - c[0]) + (c[0] - b[0]) * (Y - c[1])) / D; v = ((c[1] - a[1]) * (X - c[0]) + (a[0] - c[0]) * (Y - c[1])) / D; w = 1 - u - v; ins = (u > -.06) & (v > -.06) & (w > -.06); yy, xx = np.where(ins)
    if not len(yy): continue
    B = np.stack([u[yy, xx], v[yy, xx], w[yy, xx]], 1); pt = B @ P[I[h[q]]]; d, k = T.query(pt, k=12); nc = np.median(NC[k], 1); ty, tx = np.clip(yy + y0, 0, H - 1), np.clip(xx + x0, 0, W - 1); own = im[ty, tx]; take = (own @ L < .22) & (nc @ L > .25); out[ty[take], tx[take]] = nc[take]; mask[ty[take], tx[take]] = 1
print('points painted:', int(mask.sum())); soft = np.clip(gaussian_filter(mask, 1.6) * 2.2, 0, 1)[..., None]; fill = out.copy(); m = mask[..., None]; blur = gaussian_filter(out * m, (1.2, 1.2, 0)) / np.maximum(gaussian_filter(m, (1.2, 1.2, 0)), 1e-3); fill = np.where(m > 0, blur, im * (1 - soft) + np.where(gaussian_filter(m, (2, 2, 0)) > 1e-3, gaussian_filter(out * m, (2, 2, 0)) / np.maximum(gaussian_filter(m, (2, 2, 0)), 1e-3), im) * soft); keep = (im @ L)[..., None] > .25; new = np.where((m > 0) | (~keep & (soft > .05)), fill, im)
print('points changed at all:', int((np.abs(new - im).max(2) > 1e-4).sum())); ys, xs = np.where(mask); print('where on the sheet:', xs.min(), ys.min(), xs.max(), ys.max())
Image.fromarray((np.clip(new, 0, 1) * 255 + .5).astype(np.uint8)).save('/tmp/strayhair.png')
if '--write' in sys.argv:
    b = io.BytesIO(); Image.fromarray((np.clip(new, 0, 1) * 255 + .5).astype(np.uint8)).save(b, 'WEBP', quality=95, method=6, exact=True); N9 = b.getvalue(); old = open(D9 + '/a_Mesh_0.webp', 'rb').read(); back = np.asarray(Image.open(io.BytesIO(N9)).convert('RGB')).astype(float) / 255; print('the sheet again: %d KB for %d, mean change elsewhere %.2f of 255' % (len(N9) >> 10, len(old) >> 10, np.abs(back - im)[mask == 0].mean() * 255))
    for f in sys.argv[1:3]:
        d = open(f, 'rb').read(); i = d.find(old)
        if i < 0: print(f, 'does not carry this sheet'); continue
        n = struct.unpack('<I', d[12:16])[0]; J = json.loads(d[20:20 + n]); B0 = 20 + n + 8; BIN = d[B0:]; vi = next(k for k, v in enumerate(J['bufferViews']) if v.get('buffer', 0) == 0 and v.get('byteOffset', 0) == i - B0); V = J['bufferViews'][vi]; L0 = V['byteLength']; pad = lambda q: q + b'\0' * (-len(q) % 4); a0 = V.get('byteOffset', 0); oldpad = len(pad(BIN[a0:a0 + L0])); NB = BIN[:a0] + pad(N9) + BIN[a0 + oldpad:]; shift = len(pad(N9)) - oldpad; V['byteLength'] = len(N9)
        for k, v in enumerate(J['bufferViews']):
            if v.get('buffer', 0) == 0 and v.get('byteOffset', 0) > a0: v['byteOffset'] += shift
            e = (v.get('extensions') or {}).get('EXT_meshopt_compression')
            if e and e.get('buffer', 0) == 0 and e.get('byteOffset', 0) > a0: e['byteOffset'] += shift
        J['buffers'][0]['byteLength'] += shift; j = json.dumps(J, separators=(',', ':'), ensure_ascii=False).encode(); j += b' ' * (-len(j) % 4); open(f, 'wb').write(struct.pack('<4sII', b'glTF', 2, 12 + 8 + len(j) + 8 + len(NB)) + struct.pack('<I4s', len(j), b'JSON') + j + struct.pack('<I4s', len(NB), b'BIN\0') + NB); print(f, 'has the new sheet')
