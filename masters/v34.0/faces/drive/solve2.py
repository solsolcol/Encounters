# solve2.py: the fifty-two weights solved again so the lips meet: the same least squares, plus one strong row that says how far apart the inner lips are (the skin's own gap)
import sys; sys.path.insert(0,'port'); from lib import *; import a2f3
def solver(idn,lam=60.0,sym=None):
    cfg=H+f'bs_skin_config_{idn}.json'
    if sym is not None: c=json.load(open(cfg)); c['blendshape_params']['strengthSymmetry']=sym; cfg=F+f'/out/_cfg{os.getpid()}.json'; json.dump(c,open(cfg,'w'))
    sv=a2f3.Solve(H+f'bs_skin_{idn}.npz',cfg); A=Arkit(idn); act=sv.act; n=len(act)
    up=A.D[:,A.up,1]; lo=A.D[:,A.lo,1]; order=[A.names.index(sv.names[i]) for i in act]; return sv,A,order
def lipLocked(Z,idn,lam=4.0,passes=4,keep=1.0,sym=None):
    """b (the skin on the shapes) and the skin's gap -> weights whose own gap follows it. The gap is the least of many pairs, so its row is laid again at the pair that is nearest, a few times"""
    sv,A,order=solver(idn,sym=sym); M=sv.M; W=[]; prev=np.zeros(len(order)); g0s=float(Z['lip0'])*10; want=(Z['lip']*10-g0s)*keep; Du=A.D[order][:,A.up,1]; Dl=A.D[order][:,A.lo,1]; nu=A.n[A.up,1]; nl=A.n[A.lo,1]; r0=nu.min()-nl.max(); sc=(lam*sv.sc)
    B=Z['b'].astype(np.float64)
    for f in range(len(B)):
        b=B[f]+sv.T*sv.sc*prev*100; x=None; tgt=max(want[f],0.0) if want[f]<0.6 else want[f]
        L=sv.L; y=a2f3.lsq_linear(L.T,np.linalg.solve(L,b),(0,1),method='bvls',tol=1e-8).x; near=tgt<0.8; sf=sc*(6.0 if near else 1.0)      # a mouth that must shut is held to it harder
        for p in range(passes+(3 if near else 0)):
            u=nu+y@Du; l=nl+y@Dl; iu,il=int(np.argmin(u)),int(np.argmax(l)); row=(Du[:,iu]-Dl[:,il])/10; c=(tgt+r0-(nu[iu]-nl[il]))/10; M2=M+sf*np.outer(row,row)*100; b2=b+sf*row*c*100; L2=np.linalg.cholesky(M2); y=a2f3.lsq_linear(L2.T,np.linalg.solve(L2,b2),(0,1),method='bvls',tol=1e-8).x
        prev=y; w=np.zeros(52); w[[A.names.index(sv.names[i]) for i in sv.act]]=y; W.append(w)
    return np.array(W),A
if __name__=='__main__':
    PH=json.load(open('out/phones.json')); tot=[0,0,0]
    for key in sys.argv[2:]:
        f=f'{sys.argv[1]}/{key}.npz'; Z=np.load(f); idn='Claire' if key.startswith('ch') else 'James'; W,A=lipLocked(Z,idn); r0=A.gap(np.zeros((1,52)))[0]; g=A.gap(W)-r0; go=A.gap(np.stack([Z['w'][:,[str(q) for q in Z['names']].index(n)] for n in A.names],1))-r0; t=np.arange(len(W))/60; sk=(Z['lip']-Z['lip0'])*10; P=PH[key]['p']
        for p,tt,c in P:
            if bil(p): m=np.abs(t-tt)<0.07; a,b_,d=sk[m].min(),go[m].min(),g[m].min(); tot[0]+=1; tot[1]+=b_<1.0; tot[2]+=d<1.0; print(f'  {key} {p}@{tt:.2f} skin {a:5.1f}  as NVIDIA solves it {b_:5.1f}  with the lips row {d:5.1f} mm')
        e=np.sqrt(((g-sk)**2).mean()); e0=np.sqrt(((go-sk)**2).mean()); print(f'{key}: gap off the skin rms {e0:.2f} -> {e:.2f} mm; shut frames kept')
    print('lips shut on p b m within 1 mm: as solved %d of %d, with the row %d of %d'%(tot[1],tot[0],tot[2],tot[0]))
