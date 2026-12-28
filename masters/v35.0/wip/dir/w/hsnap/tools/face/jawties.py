#!/usr/bin/env python3
# jawties.py <body or head .glb> [<out .glb>] [--look=<picture.png>] [--read] · THE SKIN UNDER THE JAW FOLLOWS THE HEAD AS ONE PIECE (HEADS, 28 Dec 2026)
#   WHY: "white nicks along the jaw" (a reader who knew nothing, of Mei Ling at 35 s of episode 5 chapter 4's new opening). A made body's jaw hangs on the head altogether and the neck beside it by three quarters, and where the two meet under the jaw's corner the maker's ties jump from the one to the other
#   from point to point: as she turns and bows her head the skin there tears into shards, their edges lit from behind.
#   WHAT IS DONE: how much a point hangs on the head becomes a smooth function of where it is (the mean of the skin within a centimetre, both sheets of a fold alike), from the throat to the ear, let go toward the chin and toward the collar; which other bones hold it, and how they share the rest, stays. Two lists of the file change, nothing else
#   (tools/clothio.mjs, BODY's). The moving face is sewn to the neck by places the two have in common: both take the same function there, so the seam stays shut.
#   AND THE PIT OF THE THROAT HANGS ON THE CHEST (28 Dec 2026). There each shoulder held a fifth to a third of the skin, up to the middle line and over it: as an arm is lifted to speak the two halves were pushed over one another, and the fold's back stood there as a black slit (Uncle Benny 9.2 s, Auntie Rose 13.8 s of the new opening:
#   found by standing the skin on the game's own bones). A collar bone's end moves the skin over it and nothing at the notch between the two: the shoulders' share goes to nothing toward the middle line, over fifteen centimetres each side (shorter, the skin folds farther out), and to the spine. In front only, from the chin's shade to the breast bone.
#   Skin turned over that one sees, 12 moments of 7 people: 321 square millimetres, now 50
#   --read: only say how far the skin is torn with the head turned 35 degrees either way and bowed 20 (square millimetres of skin stretched to more than twice its size, before and after). PY: numpy, scipy, cv2
import sys,os,json,subprocess,tempfile,numpy as np; from scipy.spatial import cKDTree
ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..')); A=[a for a in sys.argv[1:] if not a.startswith('--')]; opt=lambda k: next((a.split('=',1)[1] if '=' in a else '1' for a in sys.argv if a.startswith('--'+k)),None); SRC=os.path.abspath(A[0]); OUT=os.path.abspath(A[1]) if len(A)>1 else None; TMP=tempfile.mkdtemp(prefix='jawties-'); P=TMP+'/b'; env={**os.environ,'AGAIN':'1'}
subprocess.run(['node',ROOT+'/tools/clothio.mjs','read',SRC,P],check=True,env=env); J=json.load(open(P+'.json')); jn=J['joints']; ix=lambda n: jn.index(n); HD=[jn.index(k) for k in ('Head','head_end','headfront') if k in jn]
raw=open(SRC,'rb').read(); G=json.loads(raw[20:20+int.from_bytes(raw[12:16],'little')]); ibm=np.fromfile(P+'.ibm',np.float32).reshape(-1,4,4); at=lambda n: np.linalg.inv(ibm[ix(n)].T)[:3,3]; EXTRA=G['asset'].get('extras') or {}
if EXTRA.get('jaw') and not opt('read'): sys.exit('it has been through this already')
V,W,T,N,o=[],[],[],[],0
for n,p in enumerate(J['parts']):
    pos=np.fromfile('%s.%d.pos'%(P,n),np.float32).reshape(-1,3); w=np.fromfile('%s.%d.w'%(P,n),np.float32).reshape(-1,4); z=os.path.getsize('%s.%d.j'%(P,n))//(len(pos)*4); j=np.fromfile('%s.%d.j'%(P,n),{1:np.uint8,2:np.uint16,4:np.float32}[z]).reshape(-1,4).astype(int); D=np.zeros((len(pos),len(jn))); [np.add.at(D,(np.arange(len(pos)),j[:,c]),w[:,c]) for c in range(4)]; V.append(pos); W.append(D/np.maximum(D.sum(1,keepdims=True),1e-9)); T.append(np.fromfile('%s.%d.idx'%(P,n),np.uint32).reshape(-1,3).astype(int)+o); N.append(len(pos)); o+=len(pos)
V,W,T=np.vstack(V).astype(float),np.vstack(W),np.vstack(T); part=np.repeat(np.arange(len(N)),N); C,K=at('Head'),at('neck'); MM=1000*1.0/ (1/ (0.082/np.linalg.norm(C-K)) ) if False else None      # (a neck bone is about eight centimetres in a grown body)
hgt=V[:,1].max()-V[:,1].min(); mm=1700.0/hgt; h=W[:,HD].sum(1); sst=lambda a,b,x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1)); y=(V[:,1]-C[1])*mm; r=np.hypot(V[:,0]-C[0],V[:,2]-C[2])*mm
skin=np.array([J['parts'][q]['name'] not in ('mouth','lid') for q in part]); zone=skin&(y>-45)&(y<150)&(r<150); i=np.where(zone)[0]
# places evenly, one a cell of two millimetres, so that a finely cut piece does not speak louder than a coarse one
c=np.round(V[i]*mm/2.0).astype(np.int64); _,u,inv=np.unique(c,axis=0,return_index=True,return_inverse=True); inv=inv.ravel(); cnt=np.bincount(inv); hv=np.bincount(inv,h[i])/cnt; pv=np.stack([np.bincount(inv,V[i][:,k]*mm)/cnt for k in range(3)],1); tr=cKDTree(pv); d,q=tr.query(pv,k=min(160,len(pv)),distance_upper_bound=26); g=np.exp(-d**2/(2*10.0**2)); g[~np.isfinite(d)]=0; q[~np.isfinite(d)]=0; hs=(g*hv[q]).sum(1)/g.sum(1)
new=h.copy(); step=np.abs(hs[inv]-h[i]); k=sst(-40,-15,y[i])*(1-sst(105,140,y[i])); new[i]=h[i]*(1-k)+hs[inv]*k
# round the mouth and the lids the face is one piece with the skull: what lies behind the lips and what stands before the eyes is right to a millimetre, and a skin that hangs a tenth on the neck there slides over it as the head turns (Uncle Benny, turned 40 degrees: 27 sq mm of the mouth's inside before his cheek). All of it on the head within two centimetres of the lips' piece and of the lashes, let go over the next four and a half
nm_=np.array([J['parts'][q]['name'] for q in part]); mo_=nm_=='mouth'; hard=np.zeros(len(V))
if mo_.any(): m_=mo_&(V[:,2]>V[mo_][:,2].max()-18/mm); d_,_q=cKDTree(V[m_|(nm_=='lid')]*mm).query(V*mm,distance_upper_bound=70); hard=1-sst(20,65,np.where(np.isfinite(d_),d_,99)); hard[mo_|(nm_=='lid')]=1; new=new+(1-new)*hard
def torn(hh,yaw,pit):
    a,b=np.radians(yaw),np.radians(pit); R=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]])@np.array([[1,0,0],[0,np.cos(b),-np.sin(b)],[0,np.sin(b),np.cos(b)]]); Q=((V-C)@R.T+C)*hh[:,None]+V*(1-hh[:,None]); t=T[zone[T].all(1)]; ar=lambda X: np.linalg.norm(np.cross(X[t[:,1]]-X[t[:,0]],X[t[:,2]]-X[t[:,0]]),axis=1)*mm*mm/2; A0,A1=ar(V),ar(Q); m=(A1>2*A0)&(A1>0.02); return float((A1-A0)[m].sum()),Q
say=[(yaw,round(torn(h,yaw,20)[0]),round(torn(new,yaw,20)[0])) for yaw in (-35,35)]; print('%s: torn skin with the head turned: '%os.path.basename(SRC)+', '.join('%d degrees %d sq mm, now %d'%s for s in say)+'; the ties moved by %.2f at the most'%np.abs(new-h).max())
if opt('look'):
    import cv2; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair'); from draw import raster,shade; R=[]
    for yaw in (-35,35):
        r_=[]
        for hh in (h,new): X=torn(hh,yaw,20)[1]*mm; t=T[zone[T].any(1)]; n=np.zeros_like(X); f=np.cross(X[t[:,1]]-X[t[:,0]],X[t[:,2]]-X[t[:,0]]); [np.add.at(n,t[:,j],f) for j in range(3)]; n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-12; cx,cy=C[0]*mm,C[1]*mm; I=raster(X,t,6,cx-90,cx+90,cy-60,cy+130); r_.append(shade(n,t,I[1],I[2],L=(-0.3,0.55,0.6)))
        R.append(np.hstack(r_))
    cv2.imwrite(opt('look'),np.vstack(R))
if OUT:
    W2=W.copy(); oth=1-h; res=np.where((oth>1e-4)[:,None],W/np.maximum(oth,1e-4)[:,None],0); res[:,HD]=0; res[oth<=1e-4]=0; res[oth<=1e-4,ix('neck')]=1; top=np.where((h>1e-4)[:,None],W/np.maximum(h,1e-4)[:,None],0); m=np.ones(len(jn),bool); m[HD]=False; top[:,m]=0; top[h<=1e-4]=0; top[h<=1e-4,ix('Head')]=1; ch=np.abs(new-h)>0.003; W2[ch]=(res*(1-new)[:,None]+top*new[:,None])[ch]; o=0
    SH=[jn.index(k) for k in ('LeftShoulder','RightShoulder') if k in jn]; SP=[jn.index(k) for k in ('Spine','Spine01','Spine02') if k in jn]; k=(1-sst(0,150,np.abs((V[:,0]-K[0])*mm)))*sst(-260,-180,y)*(1-sst(-45,-10,y))*sst(-10,30,(V[:,2]-C[2])*mm)*skin; tk=W2[:,SH]*k[:,None]; t=tk.sum(1); hv=W2[:,SP].sum(1); g=t>0.003; one=np.zeros(len(SP)); one[0]=1
    W2[g]=W2[g]-0; W2[np.ix_(g,SH)]-=tk[g]; W2[np.ix_(g,SP)]+=(np.where((hv>0.02)[:,None],W2[:,SP]/np.maximum(hv,1e-6)[:,None],one[None])*t[:,None])[g]; ch|=g
    for n,cn in enumerate(N):
        w=W2[o:o+cn]; m_=ch[o:o+cn]; o+=cn
        if not m_.any(): continue
        jo=np.argsort(-w,1)[:,:4]; ww=np.take_along_axis(w,jo,1); ww/=ww.sum(1,keepdims=True); b=np.floor(ww*255+0.5).astype(int); b[:,0]+=255-b.sum(1); z=os.path.getsize('%s.%d.j'%(P,n))//(cn*4); j0=np.fromfile('%s.%d.j'%(P,n),{1:np.uint8,2:np.uint16,4:np.float32}[z]).reshape(-1,4).astype(int); w0=np.fromfile('%s.%d.w'%(P,n),np.float32).reshape(-1,4); b0=np.round(w0*255).astype(int); jo=np.where(m_[:,None],jo,j0); b=np.where(m_[:,None],b,b0); jo.astype(np.uint8).tofile('%s.%d.newj'%(P,n)); b.astype(np.uint8).tofile('%s.%d.neww'%(P,n))
    subprocess.run(['node',ROOT+'/tools/clothio.mjs','write',SRC,P,OUT],check=True,env=env); subprocess.run(['node',ROOT+'/tools/face/skinmend.mjs',OUT,OUT,'--mark=jaw'],check=True)
subprocess.run(['rm','-rf',TMP])
