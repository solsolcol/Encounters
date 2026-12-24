# carry.py · THE MOVEMENTS LAID ON THE HEAD'S OWN TRIANGLES: its face made finer where it folds (its surface unchanged), then each point moved as the shared skin under it moves
import sys,time; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from ictlib import *; import fit as FT; import scipy.sparse as sp; from scipy.spatial import cKDTree; from density import seg
smo=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def want(c,L):                                        # the longest edge a place may have, metres: by what folds there
    r=np.full(len(c),0.0045); lay=lambda ids,rad,v: np.where(seg(c,L[ids])<rad,np.minimum(r,v),r)
    for a,b in (([129,203,206,216,212,202],[358,423,426,436,432,422]),): 
        for ids in (a,b): r=lay(ids,0.011,0.0014)
    for ids in ([70,63,105,66,107],[300,293,334,296,336]): r=lay(ids,0.013,0.0020)
    for ids in ([107,9,336],[9,8,168,6]): r=lay(ids,0.013,0.0014)
    for ids in ([104,69,108,151,337,299,333],): r=lay(ids,0.020,0.0024)
    for ids in ([35,31,226],[265,261,446]): r=lay(ids,0.013,0.0015)
    for ids in ([110,24,23,22,26,112],[339,254,253,252,256,341]): r=lay(ids,0.008,0.0014)
    for ids in ([196,236,198,49],[419,456,420,279]): r=lay(ids,0.010,0.0017)
    for ids in ([50,205,187],[280,425,411]): r=lay(ids,0.018,0.0026)
    for ids in ([200,199,175],[18,200]): r=lay(ids,0.016,0.0018)
    for ids in ([61,185,40,39,37,0,267,269,270,409,291],[61,146,91,181,84,17,314,405,321,375,291]): r=lay(ids,0.009,0.0014)
    return r
class Face: pass
def load(who):
    h=head(who); q=h.P['face']; f=Face(); f.h=h; f.V=q['pos'].astype(float)*h.SC; f.T=q['ix'].astype(np.int64); f.N=q['nor'].astype(float); f.uv=q['uv'].astype(float); f.uv1=q['uv1'].astype(float); f.M=q['m'].astype(float)*h.SC; f.mn=q['mn'].astype(float) if q['mn'] is not None else None; f.L=h.LMU*h.SC; f.names=list(h.names); return f
def keys(f):                                           # one place, one number; the two lips kept apart by how the jaw takes them
    J=f.M[:,f.names.index('jaw')]; k=np.column_stack([np.round(f.V/3e-5).astype(np.int64),np.round(J[:,1]/4e-4).astype(np.int64)]); return np.unique(k,axis=0,return_inverse=True)[1].reshape(-1)
def places(f): return np.unique(np.round(f.V/f.h.SC*32767).astype(np.int64),axis=0,return_inverse=True)[1].reshape(-1)      # one place of the file's own grid, one number, whatever stands there
def border(f,Kp):                                      # the points on the piece's own open edge (an edge, by its places, that one triangle only has): the join with the body
    T=f.T; E=np.vstack([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]); k=np.sort(Kp[E],1); key=k[:,0]*(Kp.max()+1)+k[:,1]; key[k[:,0]==k[:,1]]=-1; u,i,c=np.unique(key,return_inverse=True,return_counts=True); e=(c[i.reshape(-1)]==1)&(key>=0); q=np.zeros(Kp.max()+1,bool); q[Kp[E[e]].ravel()]=True; return q[Kp],set(key[e].tolist())
def weld(f,near=3e-5):                                 # A POINT THAT LIES ON ANOTHER TRIANGLE'S EDGE AND IS NOT ONE OF ITS OWN: where the lips' cut ends, the corner's last edge was split on one side only (one such place at each corner of every mouth
    #  made so far, 0.005 to 0.016 mm at rest). As the mouth moves the two sides part by a third of a millimetre: a black hair beside the corner. The edge is given that very point, its own paint and light, the point's own movement
    b=f.h.P['body']; tb=cKDTree(b['pos'].astype(float)*f.h.SC); n0=len(f.V)
    for _ in range(24):
        K=places(f); T=f.T; E=np.vstack([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]); k=np.sort(K[E],1); key=k[:,0]*(K.max()+1)+k[:,1]; op=border(f,K)[1]; q=np.where(np.isin(key,np.fromiter(op,np.int64,len(op)))&(k[:,0]!=k[:,1]))[0]; far=tb.query(f.V)[0]>4e-5; q=q[far[E[q]].any(1)]
        if not len(q): break
        pv=np.unique(E[q]); hit=None
        for j in q:
            a,c=E[j]; ab=f.V[c]-f.V[a]; t=((f.V[pv]-f.V[a])@ab)/max(float(ab@ab),1e-18); d=np.linalg.norm(f.V[a]+t[:,None]*ab-f.V[pv],axis=1); g=np.where((d<near)&(t>0.02)&(t<0.98)&(K[pv]!=K[a])&(K[pv]!=K[c]))[0]
            if len(g): g=g[np.argmin(d[g])]; hit=(j,a,c,pv[g],float(t[g])); break
        if hit is None: break
        j,a,c,v,t=hit; i,r=j%len(T),j//len(T); o=T[i,(r+2)%3]; n=len(f.V); mix=lambda A:np.concatenate([A,((1-t)*A[a]+t*A[c])[None]]); f.V=np.concatenate([f.V,f.V[v][None]]); f.uv=mix(f.uv); f.uv1=mix(f.uv1); f.M=np.concatenate([f.M,f.M[v][None]]); f.mn=mix(f.mn) if f.mn is not None else None; f.N=mix(f.N); f.N[n]/=max(np.linalg.norm(f.N[n]),1e-9); T=T.copy(); T[i]=[a,n,o]; f.T=np.vstack([T,[[n,c,o]]])
    if len(f.V)>n0: print('   points that lay on a neighbour\'s edge, given to it: %d (at x %s mm)'%(len(f.V)-n0,', '.join('%.1f'%(x*1000) for x in f.V[n0:,0])))
def refine(f,rounds=4):
    # (24 Dec 2026, R180: AN EDGE IS SPLIT ON BOTH ITS SIDES OR ON NEITHER. It was told by a number of its own that took the jaw's pull into account, and the join with the body by the body's points near the head: two points of one place whose
    #  pull fell on either side of a rounding, and a neck the head's dump does not reach, were split on one side only: true cracks, black dots at her chin, along his neck and at the lips' corners)
    # (what is HELD STILL is the join with the body alone, `on`: the open edges include the generator's own cracks beside the lips and the chin, and with those held her mouth's corners stood still while her jaw fell: seen in its first picture)
    b=f.h.P['body']; Vb=b['pos'].astype(float)*f.h.SC; tb=cKDTree(Vb); n0=len(f.T); weld(f); rim=border(f,places(f))[1]
    for it in range(rounds):
        K=places(f); T=f.T; E=np.stack([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]],1); p=f.V[E]; l=np.linalg.norm(p[:,:,0]-p[:,:,1],axis=2); mid=(p[:,:,0]+p[:,:,1])/2; lim=want(mid.reshape(-1,3),f.L).reshape(l.shape)
        ke=np.sort(K[E],axis=2); key=ke[:,:,0]*(K.max()+1)+ke[:,:,1]; open_=border(f,K)[1]; own=~np.isin(key,np.fromiter(open_,np.int64,len(open_)))&(ke[:,:,0]!=ke[:,:,1]); mk=(l>lim*1.15)&own; mk=np.isin(key,np.unique(key[mk]))&own
        if mk.sum()<30: break
        ev=np.sort(E,axis=2); vk=ev[:,:,0]*len(f.V)+ev[:,:,1]; uk,ui=np.unique(vk[mk],return_inverse=True); a,c=uk//len(f.V),uk%len(f.V); n=len(f.V); half=lambda A:np.concatenate([A,(A[a]+A[c])/2])
        f.V=half(f.V); f.uv=half(f.uv); f.uv1=half(f.uv1); f.M=half(f.M); N=half(f.N); N[n:]/=np.maximum(np.linalg.norm(N[n:],axis=1,keepdims=True),1e-9); f.N=N; f.mn=half(f.mn) if f.mn is not None else None
        m=np.full(mk.shape,-1,np.int64); m[mk]=n+ui; out=[T[~mk.any(1)]]; cn=mk.sum(1)
        for r in range(3): s=(cn==1)&mk[:,r]; t,q=T[s],m[s,r]; out+=[np.stack([t[:,r],q,t[:,(r+2)%3]],1),np.stack([q,t[:,(r+1)%3],t[:,(r+2)%3]],1)]
        for r in range(3): s=(cn==2)&mk[:,r]&mk[:,(r+1)%3]; t=T[s]; q,w=m[s,r],m[s,(r+1)%3]; x,y,z=t[:,r],t[:,(r+1)%3],t[:,(r+2)%3]; out+=[np.stack([q,y,w],1),np.stack([x,q,w],1),np.stack([x,w,z],1)]
        s=cn==3; t=T[s]; q=m[s]; out+=[np.stack([t[:,0],q[:,0],q[:,2]],1),np.stack([q[:,0],t[:,1],q[:,1]],1),np.stack([q[:,2],q[:,1],t[:,2]],1),q]; f.T=np.vstack(out)
    f.K=keys(f); op=border(f,places(f))[1]; f.on=tb.query(f.V)[0]<4e-5; print('   finer where it folds: triangles %d to %d, points %d; open edges %d, as many as it came with: %s'%(n0,len(f.T),len(f.V),len(op),len(op)==len(rim))); return f
def eyeframe(f):                                       # each eye's opening by the face recipe's own lines: the painted edge under the upper lid, the painted edge on the lower
    out=[]
    for e in f.h.EY: x=np.linspace(e['xa'],e['xb'],81); r=np.interp(x,e['ex'],e['ey']); out.append((np.column_stack([x,r]),np.column_stack([x,np.minimum(np.interp(x,e['bx'],e['by']),r-0.0006)])))
    return out
SHUT={'mouthSmile_L','mouthSmile_R','mouthFrown_L','mouthFrown_R','mouthDimple_L','mouthDimple_R','mouthLeft','mouthRight','mouthStretch_L','mouthStretch_R','cheekSquint_L','cheekSquint_R','cheekPuff_L','cheekPuff_R','jawLeft','jawRight','mouthPress_L','mouthPress_R','mouthRollUpper'}
def seal(f):                                           # THE LIPS MEET: the kit's own stand a hair apart at rest, ours are shut. A movement that does not open the mouth leaves them touching; none may push one through the other; at the cut's two ends they are one
    V=f.V; pr=f.pairs; o=np.argsort(V[pr[:,0],0]); pr=pr[o]; x=V[pr[:,0],0]; XL,XR=f.ends; near=(V[:,0]>XL-0.004)&(V[:,0]<XR+0.004)&(np.abs(f.hv)<0.012)&(np.abs(V[:,2]-np.interp(V[:,0],f.line[0],f.line[2]))<0.012); i=np.where(near)[0]; fall=np.exp(-(np.abs(f.hv[i])/0.0042)**2); sd=np.where(f.tw[i],np.where(f.lowtw[i],-1,1),np.where(f.hv[i]>=0,1,-1)); f.gapwas=np.zeros(len(ENAME)); tap=smo(0,0.0030,np.minimum(x-XL,XR-x)); 
    for e,n in enumerate(ENAME):
        g=f.X[e,pr[:,0]]-f.X[e,pr[:,1]]; f.gapwas[e]=np.abs(g[:,1]).max()
        if n=='mouthRollLower' or n=='mouthClose': goal=g*tap[:,None]
        elif n in SHUT: goal=np.zeros_like(g); goal[:,1]=np.minimum(g[:,1],0)*tap      # (what it opens by a hair is shut; what it PRESSES is kept: settled when all is added, shapes.py lipmeet)
        else: goal=g*tap[:,None]
        c=goal-g; 
        if np.abs(c).max()<1e-6: continue
        xs=np.linspace(XL,XR,61); C=np.stack([np.interp(xs,x,np.convolve(np.pad(c[:,k],3,mode='edge'),np.ones(7)/7,mode='valid')) for k in range(3)],1); 
        f.X[e,i]+=0.5*sd[:,None]*fall[:,None]*np.stack([np.interp(V[i,0],xs,C[:,k],left=C[0,k],right=C[-1,k]) for k in range(3)],1)*(smo(-0.004,0.0005,np.minimum(V[i,0]-XL,XR-V[i,0])))[:,None]
        # what the smoothing left between a pair is closed exactly
        g2=f.X[e,pr[:,0]]-f.X[e,pr[:,1]]; r=(goal-g2)/2; f.X[e,pr[:,0]]+=r; f.X[e,pr[:,1]]-=r
    # copies of a place on the same lip keep one movement
    K=np.unique(np.column_stack([np.round(V/3e-5).astype(np.int64),np.where(f.tw,np.where(f.lowtw,-1,1),0)]),axis=0,return_inverse=True)[1].reshape(-1); f.K=K; n_=K.max()+1; cnt=np.bincount(K,minlength=n_)
    for e in range(len(ENAME)):
        for k in range(3): f.X[e,:,k]=(np.bincount(K,weights=f.X[e,:,k],minlength=n_)/cnt)[K]
def lipcurve(f,X):                                     # EACH LIP'S EDGE MOVES AS ONE SMOOTH CURVE, AND THE TWO MEET AT THE CORNER: beside the corner the nearest place on the kit flips from lip to cheek, and an opening mouth got steps there
    V=f.V; pr=f.pairs; XL,XR=f.ends; near=(np.abs(f.hv)<0.012)&(V[:,0]>XL-0.004)&(V[:,0]<XR+0.004)&(np.abs(V[:,2]-np.interp(V[:,0],f.line[0],f.line[2]))<0.012); i=np.where(near)[0]; low=np.where(f.tw[i],f.lowtw[i],f.hv[i]<0); fall=np.exp(-(np.abs(f.hv[i])/0.0022)**2); gx=np.linspace(XL,XR,161); out=X.copy()
    dc=np.minimum(gx-XL,XR-gx); h=np.interp(dc,[0,0.009],[0.0015,0.0006]); xu,xl=V[pr[:,0],0],V[pr[:,1],0]; W=[np.exp(-((gx[:,None]-x[None,:])/h[:,None])**2) for x in (xu,xl)]
    ends=[(np.abs(xu-e)<0.0009,np.abs(xl-e)<0.0009,e) for e in (XL,XR)]
    for j in range(len(X)):
        M=[X[j][pr[:,0]],X[j][pr[:,1]]]
        if max(np.abs(M[0]).max(),np.abs(M[1]).max())<2e-4: continue
        C_=[]
        for k in (0,1):
            num=W[k]@M[k]; den=W[k].sum(1)
            for a,b,e in ends:
                q=np.vstack([M[0][a],M[1][b]]); 
                if len(q): mc=q.mean(0); we=4*np.exp(-((gx-e)/0.0011)**2); num=num+we[:,None]*mc; den=den+we
            C_.append(num/np.maximum(den,1e-9)[:,None])
        raw=[np.stack([np.interp(gx,np.sort(x),M[k][np.argsort(x)][:,c]) for c in range(3)],1) for k,x in ((0,xu),(1,xl))]
        for k in (0,1):                              # the edge itself takes the curve; the skin over and under it takes the difference, dying away in two millimetres
            e=pr[:,k]; out[j][e]=np.stack([np.interp(V[e,0],gx,C_[k][:,c]) for c in range(3)],1); m=(low==(k==1))&~f.tw[i]; D_=C_[k]-raw[k]; out[j][i[m]]+=fall[m][:,None]*np.stack([np.interp(V[i[m],0],gx,D_[:,c]) for c in range(3)],1)
    K=f.K; s=np.zeros((K.max()+1,3)); c=np.bincount(K,minlength=K.max()+1).astype(float)      # (copies of a place keep one movement)
    for j in range(len(X)):
        for a in range(3): s[:,a]=np.bincount(K,weights=out[j][:,a],minlength=len(c))
        out[j]=(s/np.maximum(c,1)[:,None])[K]
    return out
def calm(f,X,lim=0.95,n=24):                           # NO SKIN IS TORN ALONG FROM ITS NEIGHBOUR: where the nearest place on the kit jumps (beside a flat nose, in a deep corner) two neighbours are given different movements; there, and only there, the movement is spread over the skin round it
    K=f.K; m=K.max()+1; T=f.T; e=np.unique(np.sort(np.vstack([K[T[:,[0,1]]],K[T[:,[1,2]]],K[T[:,[2,0]]]]),1),axis=0); e=e[e[:,0]!=e[:,1]]; P=np.zeros((m,3)); P[K]=f.V; ln=np.linalg.norm(P[e[:,0]]-P[e[:,1]],axis=1); el=np.maximum(ln,0.0006); w=1/np.maximum(ln,2e-4); A=sp.csr_matrix((np.r_[w,w],(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),shape=(m,m)); d=np.maximum(np.asarray(A.sum(1)).ravel(),1e-9); B_=sp.csr_matrix((np.ones(2*len(e)),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),shape=(m,m)); f.calmed={}; out=X.copy()
    first=np.zeros(m,int); first[K]=np.arange(len(K))
    for j in range(len(X)):
        if ENAME[j] in ('jawOpen','mouthClose') or ENAME[j].startswith(('eyeBlink','eyeLook')): continue      # (an open jaw stretches the corners as a real one does; the eyes' own movements are the shipped ones)
        U=X[j][first].copy(); s=np.linalg.norm(U[e[:,0]]-U[e[:,1]],axis=1)/el; b0=int((s>lim).sum())
        if not b0: continue
        # (only the torn places and two rings round them: averaging over an uneven mesh is itself a noise, seen as scratches when it was given more to do)
        for it in range(n):
            bad=s>lim; mk=np.zeros(m); mk[e[bad].ravel()]=1; mk=np.asarray(((B_@mk)>0),float); mk=np.asarray(((B_@mk)>0),float)>0; Q=np.asarray(A@U)/d[:,None]; U[mk]=0.4*U[mk]+0.6*Q[mk]; s=np.linalg.norm(U[e[:,0]]-U[e[:,1]],axis=1)/el
            if (s>lim).sum()<=b0*0.02: break
        f.calmed[j]=(b0,int((s>lim).sum()),it+1); out[j]=U[K]
    return out
def carry(who,f=None,quiet=False):
    t0=time.time(); f=f or refine(load(who)); z=np.load(F+'/move-%s.npz'%who); D=z['D'].astype(float); W=z['W']; V,L=f.V,f.L; shut=np.zeros(11248); shut[:9409]=np.load(F+'/ict/shut.npy'); TT=part('face','head'); TT=TT[shut[TT].max(1)<0.45]; TN=np.cross(W[TT[:,1]]-W[TT[:,0]],W[TT[:,2]]-W[TT[:,0]]); TN/=np.maximum(np.linalg.norm(TN,axis=1,keepdims=True),1e-15); C=W[TT].mean(1)
    # the lips' line, from the cut itself; which side of it a point or a triangle is
    # THE LIPS' CUT, by the very line it was made on (facerig.py: the tool's points between the lips, from corner to corner). Which lip a point on it belongs to: by how the jaw takes it, where the
    # two lips part by over 1.5 mm; toward the corners by the lip its own triangles lie on, slivers on the line itself taking their neighbours' word
    ids=[61,78,191,80,81,82,13,312,311,310,415,308,291]; q=L[ids]; q=q[np.argsort(q[:,0])]; lx,ly,lz=q[:,0],q[:,1],q[:,2]; XL,XR=lx[0],lx[-1]; hv=V[:,1]-np.interp(V[:,0],lx,ly); frz=np.interp(V[:,0],lx,lz); J=f.M[:,f.names.index('jaw')][:,1]
    on=(np.abs(hv)<6e-5)&(V[:,0]>XL-3e-5)&(V[:,0]<XR+3e-5)&(np.abs(V[:,2]-frz)<0.004)
    # (24 Dec 2026, Darren: the cut does not keep to that line everywhere; for 5 mm of his it ran up to 0.4 mm over it, along an old seam of the generator's, and there his lower lip's points were taken for the upper one's:
    #  seven threads of skin across his open mouth, which no limit read and a picture showed. A place within 0.7 mm of the line where two points stand together and the jaw takes them 3 mm apart IS the cut)
    from scipy.spatial import cKDTree as KD0
    cn=np.where((np.abs(hv)<7e-4)&(V[:,0]>XL)&(V[:,0]<XR)&(np.abs(V[:,2]-frz)<0.005))[0]; pr=KD0(V[cn]).query_pairs(2e-5,output_type='ndarray') if len(cn) else np.zeros((0,2),int); pr=cn[pr]; pr=pr[np.abs(J[pr[:,0]]-J[pr[:,1]])>0.003] if len(pr) else pr; was_=int(on.sum()); on[pr.ravel()]=True
    if on.sum()>was_ and not quiet: print('   the cut leaves its line by up to %.2f mm: %d points of it found by the jaw'%(np.abs(hv[on]).max()*1000,on.sum()-was_))
    T=f.T; cT=V[T].mean(1); hT=cT[:,1]-np.interp(cT[:,0],lx,ly); lab=np.where(np.abs(hT)>1.2e-4,np.sign(hT),0).astype(int); nT=np.where((np.abs(hT)<0.004)&(cT[:,0]>XL-0.004)&(cT[:,0]<XR+0.004)&(np.abs(cT[:,2]-np.interp(cT[:,0],lx,lz))<0.006))[0]
    Tn=T[nT]; e=np.sort(np.stack([Tn[:,[0,1]],Tn[:,[1,2]],Tn[:,[2,0]]],1),2); ke=e[:,:,0]*len(V)+e[:,:,1]; uq,iv=np.unique(ke,return_inverse=True); iv=iv.reshape(ke.shape); ln_=lab[nT]
    for _ in range(12):
        z_=ln_==0
        if not z_.any(): break
        sm=np.zeros(len(uq)); 
        for k in range(3): np.add.at(sm,iv[:,k],ln_)
        g=sm[iv].sum(1); ln_=np.where(z_,np.sign(g).astype(int),ln_)
    sT=np.zeros(len(V))
    for k in range(3): np.add.at(sT,Tn[:,k],ln_)
    mid=on&(np.abs(V[:,0]-(XL+XR)/2)<(XR-XL)*0.20); ju=np.percentile(J[mid],98); jl=np.percentile(J[mid],2); wx=np.clip(np.abs(V[:,0]-(XL+XR)/2)/((XR-XL)/2),0,1); 
    # the two lips' own readings along the cut
    bx=np.linspace(XL,XR,41); hi=np.full(41,np.nan); lo=hi.copy(); bi=np.clip(np.round((V[:,0]-XL)/(XR-XL)*40).astype(int),0,40)
    for b_ in range(41):
        m=on&(np.abs(V[:,0]-bx[b_])<0.0011)
        if m.sum()>1: hi[b_],lo[b_]=J[m].max(),J[m].min()
    ok_=~np.isnan(hi); gu,gl=np.interp(V[:,0],bx[ok_],hi[ok_]),np.interp(V[:,0],bx[ok_],lo[ok_]); f.tw=on; f.lowtw=on&np.where(gu-gl>0.0015,np.abs(J-gl)<np.abs(J-gu),sT<0); f.line=(lx,ly,lz); f.ends=(XL,XR)
    # (R180: and where two points of one place stand together, the one the jaw takes further is the lower lip's, however little they part: at her mouth's corner, its last edges split finer, five triangles of the lower lip had been given to the upper by their
    #  neighbours' word, and hung in the open mouth as a small flap)
    # and a point close by that is not on the cut takes its side from the cut itself, never from the marks' line: at that corner the cut runs 0.6 mm over the line, and one point between the two, under the cut, had gone with the upper lip
    cb=np.unique(np.round(V[on,0]*2e4)); cm=np.array([V[on&(np.abs(V[:,0]-c/2e4)<4e-5),1].mean() for c in cb]); cutY=lambda x:np.interp(x,cb/2e4,cm)
    pk=places(f); oi=np.where(on)[0]; a_=np.full(pk.max()+1,9.0); b_=np.full(pk.max()+1,-9.0); np.minimum.at(a_,pk[oi],J[oi]); np.maximum.at(b_,pk[oi],J[oi]); two=on&((b_-a_)[pk]>4e-5); f.lowtw=np.where(two,np.abs(J-a_[pk])<np.abs(J-b_[pk]),f.lowtw)
    from scipy.spatial import cKDTree as KD
    u_=np.where(f.tw&~f.lowtw)[0]; l_=np.where(f.lowtw)[0]; d_,k_=KD(V[l_]).query(V[u_]); m=d_<6e-5; f.pairs=np.stack([u_[m],l_[k_[m]]],1); f.hv=hv
    side=lambda P:np.sign(P[:,1]-np.interp(P[:,0],lx,ly)); near=lambda P:(P[:,0]>lx[0])&(P[:,0]<lx[-1])&(np.abs(P[:,1]-np.interp(P[:,0],lx,ly))<0.016)&(P[:,2]>L[61,2]-0.02); sv=side(V); sv[f.tw]=np.where(f.lowtw[f.tw],-1,1); sv[(sv==0)]=1; nl_=~f.tw&(np.abs(hv)<7e-4)&(V[:,0]>XL)&(V[:,0]<XR)&(np.abs(V[:,2]-frz)<0.005)&(gu-gl>0.003); sv[nl_]=np.where(np.abs(J-gl)[nl_]<np.abs(J-gu)[nl_],-1,1); nl2=~f.tw&~nl_&(V[:,0]>V[on,0].min())&(V[:,0]<V[on,0].max())&(np.abs(hv)<0.0015)&(np.abs(V[:,2]-frz)<0.005); sv[nl2]=np.where(V[nl2,1]<cutY(V[nl2,0]),-1,1); nv=near(V); st=side(C); nt=near(C); f.side=sv; f.nearlip=nv
    Q=np.zeros((len(V),3)); tri=np.zeros(len(V),int); bw=np.zeros((len(V),3)); off=np.zeros(len(V))
    for g,tt in ((~nv,np.ones(len(TT),bool)),(nv&(sv>=0),~(nt&(st<0))),(nv&(sv<0),~(nt&(st>=0)))):
        i=np.where(g)[0]; j=np.where(tt)[0]; tree=cKDTree(C[j]); q,t,b,d=FT.closest(V[i],tree,W,TT[j],TN[j],14); Q[i]=q; tri[i]=j[t]; bw[i]=b; off[i]=d
    f.tmap=(TT[tri],bw,off); X=np.einsum('vk,evkc->evc',bw,D[:,TT[tri]]); f.off=off; X=lipcurve(f,calm(f,X))
    # hair and cloth lie off the skin and stay; the join with the body never moves, nor the painted openings of the eyes
    h=f.h; H_,W_=h.T.shape[:2]; col=h.T[np.clip((f.uv[:,1]%1*H_).astype(int),0,H_-1),np.clip((f.uv[:,0]%1*W_).astype(int),0,W_-1)].astype(float)/255; f.col=col
    keep=1-smo(0.0018,0.0060,off); 
    from scipy.sparse.csgraph import dijkstra
    # distance along the skin from the join
    K=f.K; n=K.max()+1; E=np.vstack([f.T[:,[0,1]],f.T[:,[1,2]],f.T[:,[2,0]]]); PK=np.zeros((n,3)); PK[K]=V; w=np.linalg.norm(PK[K[E[:,0]]]-PK[K[E[:,1]]],axis=1)+1e-7; G=sp.csr_matrix((w,(K[E[:,0]],K[E[:,1]])),shape=(n,n)); src=np.unique(K[f.on]); dj=dijkstra(G,directed=False,indices=src,min_only=True) if len(src) else np.full(n,9.0); dj=np.where(np.isfinite(dj),dj,0.0); f.dj=dj[K]; edge=smo(0.0005,0.024,f.dj)
    em=np.ones(len(V)); f.eyes=eyeframe(f); f.eyeh=[]
    for u,l in f.eyes:
        x0,x1=u[0,0],u[-1,0]; xx=np.clip(V[:,0],x0,x1); yu,yl=np.interp(xx,u[:,0],u[:,1]),np.interp(xx,l[:,0],l[:,1]); dx=np.maximum(np.maximum(x0-V[:,0],V[:,0]-x1),0); up=np.hypot(np.maximum(V[:,1]-yu,0),dx); dn=np.hypot(np.maximum(yl-V[:,1],0),dx); ins=(V[:,1]<yu)&(V[:,1]>yl)&(dx==0); zf=V[:,2]>L[33,2]-0.03; out_=np.hypot(np.maximum(np.maximum(V[:,1]-yu,yl-V[:,1]),0),dx); rise=(V[:,1]-(yu+yl)/2)/np.maximum(out_,0.0008); far=0.0060+0.0042*smo(-0.55,0.75,rise); t_=np.clip((out_-0.0009)/(far-0.0009),0,1); d=0.55*t_+0.45*t_*t_*(3-2*t_)      # (ONE distance and one fall-off all the way round, longer toward the brow: two of them met in a line beyond the corners and the skin jumped there)
        d=np.where(ins,0,d); em=np.minimum(em,np.where(zf,d,1)); f.eyeh.append((yu,yl,dx,ins))
    f.eyemask=em; f.keep=keep*edge; f.raw=X; f.X=X*(f.keep*em)[None,:,None]; seal(f)
    if not quiet: print('   carried: the shared skin %.2f mm off in the middle, %.2f at the 90th (skin within 2 mm: %d of %d points) | %.1f s'%(np.median(off)*1000,np.percentile(off,90)*1000,(off<0.002).sum(),len(off),time.time()-t0))
    return f
