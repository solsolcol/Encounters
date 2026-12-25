# match.py <out.json> <who=rec-prefix> ... [LINES=a,b] : EACH OF OUR LINES GIVEN ONE UNBROKEN STRETCH OF ONE REAL PERSON, by the rhythm of the voice (talk and pauses, loudness, pitch, where the stresses fall), stretched a little
#   to lay their stresses on ours (subsequence time warping, every step between two thirds and one and a half times their own pace, made smooth after)
import sys; sys.path.insert(0,'.'); from lib import *; import subprocess, re
REPO='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/f-cast/knock/R'; HZ=30; ROWS=json.load(open(HERE+'/rows-lips.json')); LINES={r['key']:r for r in json.load(open(REPO+'/masters/v33.0/script/lines.json'))['lines']}
FUNC=set('a an the and or but if so of to in on at it its it\'s is was were be been am are i i\'m you your me my he she him her his we us our they them their this that there then than as for with from by do did does done have has had not no can could would should will just only'.split())
def wavof(k):
    f=next((q for q in (REPO+'/assets/audio-opus/%s.ogg'%k,REPO+'/assets/audio/%s.mp3'%k) if os.path.exists(q)),None)
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32) if f else None
def smooth(x,s): return gaussian_filter1d(x,s*HZ,mode='nearest')
def feats(dur,lo100,f0100,vo100,phones):                       # phones: (start,end,symbol,stress,word)
    n=int(dur*HZ); t=(np.arange(n)+0.5)/HZ; p95=np.percentile(lo100,95); db=np.clip((lo100-p95)*8.686,-32,3); L=np.interp(t,(np.arange(len(db))+0.5)/100,gaussian_filter1d(db,4))/12
    v=(vo100>0.55)&(db>-22); st=np.where(v,12*np.log2(np.maximum(f0100,50)/np.median(f0100[v]) if v.sum()>20 else 1),np.nan); k=np.flatnonzero(~np.isnan(st)); F=np.interp(t,(k+0.5)/100,np.clip(median_filter(st[k],7),-9,12)) if len(k)>5 else np.zeros(n); F=smooth(F,0.06)/4
    V=np.zeros(n); A=np.zeros(n)
    for a,b,s,x,w in phones: V[max(0,int(a*HZ)):int(np.ceil(b*HZ))]=1
    m=[(a,b,x,w) for a,b,s,x,w in phones if x in(1,2)]
    for a,b,x,w in m:
        i=min(n-1,int((a+b)/2*HZ)); j=slice(max(0,i-2),i+3); q=(1.0 if w not in FUNC else 0.45)*(1 if x==1 else 0.6)*(0.55+0.45*np.clip(1+L[j].max()/1.4,0,1)+0.18*np.clip(F[j].max()-np.median(F),0,2)); A+=q*np.exp(-0.5*((np.arange(n)-(a+b)/2*HZ)/(0.075*HZ))**2)
    V=smooth(V,0.03); return np.stack([V,L,F,np.minimum(A,1.6)],1)
WT=np.array([1.0,0.65,0.30,1.15])
def ours(k):
    x=wavof(k); n=len(x)//160; lo=np.log(np.maximum(np.sqrt((x[:n*160].reshape(n,160)**2).mean(1)),1e-5)); import get as G; f,v=G.pitch(x); P=ROWS[k]['say']['p']; dur=len(x)/16000; q=[]
    for i,p in enumerate(P):
        nx=P[i+1]['t'] if i+1<len(P) else dur; q.append((p['t']-0.02,min(nx,p['t']+(0.30 if p.get('stress') else 0.16)),p['p'],p.get('stress') or 0,p['word']))
    return dur,feats(dur,lo,f,v,q),q
def theirs(r):
    q=[]; w=[x for x in r.words if x[2]]; j=0
    for a,b,c in r.phones:
        c=c.strip()
        if not c or c in('sil','sp','spn'): continue
        while j<len(w)-1 and w[j][1]<=a+1e-3: j+=1
        m=re.match(r'([A-Z]+)(\d)?',c); q.append((a,b,m[1],int(m[2] or 0) if m[2] else 0,w[j][2].lower() if w else ''))
    return feats(r.dur,r.lo,r.f0,r.vo,q),q
import ctypes; _L=ctypes.CDLL(HERE+'/libdtw.so')
def warp(U,X,free=None):                                        # U (n,4) ours, X (m,4) theirs: the cost of the best path at each end place, and the steps (dtw.c)
    U=np.ascontiguousarray(U,np.float32); X=np.ascontiguousarray(X,np.float32); n,m=len(U),len(X); w=WT.astype(np.float32); last=np.zeros(m,np.float32); B=np.zeros((n,m),np.int8); p=lambda a:a.ctypes.data_as(ctypes.c_void_p); _L.dtw(n,m,4,p(U),p(X),p(w),ctypes.c_float(0.14),p(last),p(B)); return last[None],B
def path(B,e):
    i,j=B.shape[0]-1,e; P=[(i,j)]
    while i>0:
        b=B[i,j]; i,j=(i-1,j-1) if b==0 else (i-1,j-2) if b==1 else (i-2,j-1); P.append((max(i,0),j))
    return P[::-1]
def flow(P,n):                                                  # our frame -> their time, smooth and always forward
    a=np.array(P,float); x=np.interp(np.arange(n),a[:,0],a[:,1]); q=np.pad(np.diff(x),(1,0),mode='edge'); q=np.clip(gaussian_filter1d(q,0.22*HZ,mode='nearest'),0.70,1.45); y=np.cumsum(q)-q[0]; y+=np.mean(x-y); return y/HZ
if __name__=='__main__':
    PER=int(os.environ.get('PER',7)); KEEP=int(os.environ.get('KEEP',60)); out=sys.argv[1]; WHO=dict(a.split('=') for a in sys.argv[2:]); only=os.environ.get('LINES'); only=only.split(',') if only else None; R=json.load(open(out)) if os.path.exists(out) else {}
    for who,pre in WHO.items():
        K=[k for k in ROWS if k.startswith(who) and (not only or k in only)]; O={k:ours(k) for k in K}; best={k:[] for k in K}
        for f in sorted(q for p in pre.split('+') for q in glob.glob('beat/%s*.npz'%p)):
            r=Rec(f)
            if not r.phones: continue
            X,_=theirs(r); bl=np.maximum(r.g('eyeBlinkLeft'),r.g('eyeBlinkRight'))
            free=np.zeros(len(X),np.float32)
            for k in K:
                n=len(O[k][1])
                if len(X)<n*1.6: continue
                C,B=warp(O[k][1],X.astype(np.float32),free); c=C[-1]/n; order=np.argsort(c); used=[]
                for e in order[:3000]:
                    if any(abs(e-u)<n*0.5 for u in used): continue
                    used.append(int(e)); P=path(B,int(e)); best[k].append((float(c[e]),r.n,flow(P,n).round(3).tolist()))
                    if len(used)>=PER: break
                best[k].sort(key=lambda q:q[0]); del best[k][KEEP:]
        for k in K: R[k]=dict(dur=O[k][0],best=[dict(cost=round(c,3),rec=n,at=fl[0],to=fl[-1],flow=fl) for c,n,fl in best[k]]); print(k,'%.1f s'%O[k][0],'|',' '.join('%.2f %s@%.0f'%(b['cost'],b['rec'],b['at']) for b in R[k]['best'][:4]),flush=True)
    json.dump(R,open(out,'w'))
