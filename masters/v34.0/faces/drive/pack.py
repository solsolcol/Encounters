# pack.py: how small do fifty-two curves a line pack, and what is lost
import sys; sys.path.insert(0,'port'); from lib import *; import zlib,glob
try: import brotli
except Exception: brotli=None
def z(b): return len(brotli.compress(b,quality=11)) if brotli else len(zlib.compress(b,9))
FS=sys.argv[1:]; L=[]
for f in FS:
    Z=np.load(f); W=Z['w']; L.append((os.path.basename(f)[:-4],W,[str(n) for n in Z['names']],len(W)/60))
allW=np.concatenate([w for _,w,_,_ in L]); N=L[0][2]; mv=np.ptp(allW,axis=0); dead=[n for n,m in zip(N,mv) if m<0.01]; print('never move:',dead)
pairs=[(n,n.replace('Left','Right')) for n in N if n.endswith('Left') and n.replace('Left','Right') in N]; print('left against right, greatest difference:',{a[:-4]:round(float(np.abs(allW[:,N.index(a)]-allW[:,N.index(b)]).max()),3) for a,b in pairs})
secs=sum(q[3] for q in L); keep=[i for i,n in enumerate(N) if n not in dead and (os.environ.get('BOTH') or not (n.endswith('Right') and n.replace('Right','Left') in N))]; print('curves worth keeping',len(keep),'of 52; seconds',round(secs,1))
def lin(W,fps,bits,ch):
    n=len(W); t=np.arange(0,n/60,1/fps); D=np.stack([np.interp(t,np.arange(n)/60,W[:,c]) for c in ch],1); q=np.round(D*(2**bits-1)).astype(np.int16); d=np.diff(q,axis=0,prepend=np.zeros((1,q.shape[1]),np.int16)); return t,q,d
def spline(q,t,T):                                   # the uniform cubic (Catmull-Rom) the game would play
    fps=1/(t[1]-t[0]); f=T*fps; i=np.floor(f).astype(int); k=(f-i)[:,None]; at=lambda j: q[np.clip(j,0,len(q)-1)]; a,b,c,d=at(i-1),at(i),at(i+1),at(i+2); return b+0.5*k*(c-a+k*(2*a-5*b+4*c-d+k*(3*(b-c)+d-a)))
for fps,bits in ((60,8),(30,8),(30,7),(30,6),(30,5),(25,6),(20,6)):
    tot=0; er=[]; blob=b''
    for k,W,_,s in L:
        t,q,d=lin(W,fps,bits,keep); b=(d.T.astype(np.int8) if bits<8 else np.clip(d.T,-128,127).astype(np.int8)).tobytes(); tot+=z(b); blob+=b; R=spline(q/(2**bits-1),t,np.arange(len(W))/60); er.append(np.abs(R-W[:,keep]))
    E=np.concatenate(er); print(f'{fps} a second, {bits} bits: {tot/secs:6.0f} bytes a second line by line, {z(blob)/secs:6.0f} as one file; error 95th {np.percentile(E,95):.3f} 99.9th {np.percentile(E,99.9):.3f} worst {E.max():.3f}')
# fewer curves: the lines' own main movements
C=allW[:,keep]; m=C.mean(0); U,S,V=np.linalg.svd(C-m,full_matrices=False)
for r in (8,12,16,20):
    P=(C-m)@V[:r].T; sc=np.abs(P).max(0); qq=np.round(P/sc*127); R=(qq/127*sc)@V[:r]+m; e=np.abs(R-C); i=0; tot=0
    for k,W,_,s in L:
        n=len(W); p=qq[i:i+n][::2].astype(np.int16); i+=n; tot+=z(np.clip(np.diff(p,axis=0,prepend=0*p[:1]),-128,127).astype(np.int8).T.tobytes())
    print(f'{r} mixed curves, 30 a second, 8 bits: {tot/secs:6.0f} bytes a second; error 95th {np.percentile(e,95):.3f} worst {e.max():.3f}')
