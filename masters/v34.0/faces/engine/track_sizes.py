# track_sizes.py: a real 52-channel face recording (11.1 s at 30 a second, from three.js's example) put in every reasonable form: bytes a second after the web server's own squeeze, and what it costs in millimetres of skin
import json, numpy as np, zlib, subprocess, sys
from scipy.interpolate import BSpline
B='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-engine/'
J=json.load(open(B+'src/facecap-track.json')); t=np.array(J['t']); t-=t[0]; V=np.array(J['v']).reshape(len(t),52); N=J['names']; dur=t[-1]
Z=np.load(B+'src/zav52.npz',allow_pickle=True); mm=np.linalg.norm(Z['t'],axis=2).max(1)*1000                       # the most each shape moves his skin
def br(b): return len(subprocess.run(['node','-e',"let c=[];process.stdin.on('data',d=>c.push(d)).on('end',()=>process.stdout.write(require('zlib').brotliCompressSync(Buffer.concat(c))))"],input=bytes(b),capture_output=True).stdout)
def fit(R):                                                              # uniform cubic B-spline control points at R a second, least squares, ends free
    n=int(np.ceil(dur*R))+3; k=np.arange(-3,n+1)/R; A=np.zeros((len(t),n))
    for i in range(n): b=BSpline.basis_element(k[i:i+5],extrapolate=False); q=np.nan_to_num(b(t)); A[:,i]=q
    A[t==dur,-1]+=0; C=np.linalg.lstsq(A.T@A+1e-6*np.eye(n),A.T@V,rcond=None)[0]; return A,C
CH=''.join(chr(c) for c in range(35,127) if c not in (92,96,39,34))       # printable, no quote, no backslash
print('channels that ever pass 0.02:',int((V.max(0)>0.02).sum()),'of 52; seconds',round(dur,2))
print('as recorded, 8 bits a channel, 30 a second: %d bytes a second raw; brotli %.0f'%(52*30, br(np.round(np.clip(V,0,1)*255).astype('u1').T.tobytes())/dur))
for R in (30,25,20,15,12.5,10):
    A,C=fit(R)
    for L in (255,len(CH)-1,63):
        Q=np.round(np.clip(C,0,1)*L); X=A@(Q/L); e=np.abs(X-V)*mm; raw=Q.astype('u1').T
        d=np.diff(raw.astype(int),axis=1,prepend=0)&255; b1=br(raw.tobytes()); b2=br(d.astype('u1').tobytes()); tx=br(''.join(CH[int(q)] for q in Q.T.ravel()).encode()) if L<=len(CH)-1 else 0
        print(f'curve {R:4} points a second, {L+1:3d} steps: {b1/dur:5.0f} bytes a second (differences {b2/dur:4.0f}{", as text "+str(round(tx/dur)) if tx else ""}) | error in mm of skin: typical {np.sqrt((e**2).mean()):.2f}, worst {e.max():.1f} ({N[e.max(0).argmax()]})')
U,s,W=np.linalg.svd(V-V.mean(0),full_matrices=False); en=np.cumsum(s**2)/np.sum(s**2); print('movements that are truly different: kept by 4/8/12/16/20/24:',[round(float(en[k-1]),4) for k in (4,8,12,16,20,24)])
for K in (8,12,16,20):
    X=(U[:,:K]*s[:K])@W[:K]+V.mean(0); e=np.abs(X-V)*mm; print('  ',K,'of them: typical error',round(float(np.sqrt((e**2).mean())),2),'mm, worst',round(float(e.max()),1))
