# track_sizes2.py: our OWN lines as the open voice-to-face network draws them (FACE-DRIVE's run, 52 muscles, 60 frames a second): how many points a second a track needs, what it weighs, what it loses
import numpy as np, glob, json, subprocess, re
from scipy.interpolate import BSpline
R0='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/'; MM=json.load(open(R0+'f-engine/src/mm52.json'))
CH=''.join(chr(c) for c in range(35,127) if c!=92)
def br(s): return len(subprocess.run(['node','-e',"let c=[];process.stdin.on('data',d=>c.push(d)).on('end',()=>process.stdout.write(require('zlib').brotliCompressSync(Buffer.concat(c))))"],input=s,capture_output=True).stdout)
def fit(V,fps,R):
    N=len(V); t=np.arange(N)/fps; dur=t[-1]; n=int(np.ceil(dur*R))+3; k=np.arange(-3,n+1)/R; A=np.zeros((N,n))
    for i in range(n): A[:,i]=np.nan_to_num(BSpline.basis_element(k[i:i+5],extrapolate=False)(t))
    return A,np.linalg.lstsq(A.T@A+1e-6*np.eye(n),A.T@V,rcond=None)[0]
D=[]
for f in sorted(glob.glob(R0+'f-drive/out/v3[ne]/*.npz')):
    z=np.load(f,allow_pickle=True); D.append((f.split('/')[-2]+'/'+f.split('/')[-1][:-4],np.clip(z['w'].astype(float),0,1),[str(x) for x in z['names']],float(z['fps'])))
print('lines',len(D),'seconds',round(sum(len(w)/fp for _,w,_,fp in D),1),'names',D[0][2][:6])
nm=D[0][2]; key=lambda n:n[0].lower()+n[1:]; mm=np.array([MM.get(key(n),0) for n in nm]); quick=np.array([bool(re.match('(jaw|mouth|tongue)',key(n))) for n in nm]); eyes=np.array(['Look' in n or 'Blink' in n for n in nm])
al=np.concatenate([np.abs(np.diff(w,axis=0))*fp for _,w,_,fp in D]); top=np.argsort(-al.max(0))[:8]; print('fastest:',', '.join(f'{nm[i]} {al[:,i].max():.1f}/s' for i in top)); print('strongest use:',', '.join(f'{nm[i]} {max(w[:,i].max() for _,w,_,_ in D):.2f}' for i in np.argsort(-np.max([w.max(0) for _,w,_,_ in D],axis=0))[:14]))
# how quick the lips really go: the share of the movement under each frequency
for lab,sel in (('lips and jaw',quick),('brows, cheeks, lids',~quick&~eyes)):
    P=0
    for _,w,_,fp in D:
        if len(w)<128: continue
        x=(w[:,sel]-w[:,sel].mean(0))*mm[sel]; F=np.abs(np.fft.rfft(x*np.hanning(len(x))[:,None],n=1024,axis=0))**2; P=P+F.sum(1)
    fr=np.fft.rfftfreq(1024,1/60); c=np.cumsum(P)/P.sum(); print(lab,'share of the movement under 4/6/8/10/12/15 Hz:',[round(float(c[np.searchsorted(fr,h)]),4) for h in (4,6,8,10,12,15)])
def run(Rq,Rs,L=90):
    s=b'';e2=[];worst=0;who='';secs=0;raw=0
    for name,w,_,fp in D:
        secs+=len(w)/fp
        for sel,R in ((quick,Rq),(~quick&~eyes,Rs)):
            ix=np.where(sel)[0]; use=[i for i in ix if w[:,i].max()>0.012]
            if not use: continue
            A,C=fit(w[:,use],fp,R); Q=np.clip(np.round(C*L),0,L); X=A@(Q/L); e=np.abs(X-w[:,use])*mm[use]; e2.append((e**2).ravel()); 
            if e.max()>worst: worst=e.max(); who=name+' '+nm[use[int(e.max(0).argmax())]]
            t=''.join(CH[int(q)] for q in Q.T.ravel()); s+=t.encode(); raw+=len(t)
    E=np.concatenate(e2); return raw/secs,br(s)/secs,np.sqrt(E.mean()),np.percentile(np.sqrt(E),99.9),worst,who
for Rq,Rs in ((25,12.5),(30,15),(30,12.5),(40,15),(50,25),(60,30)):
    a=run(Rq,Rs); print(f'points a second {Rq:4} lips / {Rs:4} the rest: {a[0]:5.0f} letters, {a[1]:4.0f} bytes a second sent; typical error {a[2]:.3f} mm, 999 of 1,000 under {a[3]:.2f}, worst {a[4]:.2f} ({a[5]})')
