# curtain.py · THE SKIN UNDER A LOWERED BROW (R180, 24 Dec 2026). A brow that came down took its seven millimetres of descent out of the five or six millimetres of lid right under it: the skin there turned over itself (431 triangles on her in
#   anger, 95 in grief) and a dark line stood under the brow and ran on across the temple like a drawn stroke. The skin between brow and lid now goes down like a curtain gathered evenly: all of the brow's movement at its lower edge, less and less
#   down to a millimetre over the lid's own painted edge; past the eye's outer corner it hangs down to the cheekbone; and on a head whose brow stands nearer its lid than the brow comes down (the clerk, Zavier) it hangs from the brow's own lower half.
#   With the lid of a wide eye rising under it no height of it is pressed to under a fifth of itself.
import numpy as np
from scipy.spatial import cKDTree
smo=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def frame(V,L,sd):                                       # a side's own measures: x from the eye's inner corner toward the temple, the eye's width, the lid's edge and the brow's lower edge over it, the side's sign
    (ic,oc),lid,low=((133,33),(133,173,157,158,159,160,161,246,33),(55,65,52,53,46)) if sd=='R' else ((362,263),(362,398,384,385,386,387,388,466,263),(285,295,282,283,276)); sg=np.sign(L[oc,0]-L[ic,0]); x=(V[:,0]-L[ic,0])*sg; w=(L[oc,0]-L[ic,0])*sg
    lx=(L[list(lid),0]-L[ic,0])*sg; o=np.argsort(lx); bx=(L[list(low),0]-L[ic,0])*sg; o2=np.argsort(bx); return x,w,(lambda q:np.interp(q,lx[o],L[list(lid),1][o])),(lambda q:np.interp(q,bx[o2],L[list(low),1][o2])),sg
def ramp(t,e=0.10): t=np.clip(t,0,1); return np.clip(np.where(t<e,t*t/(2*e),np.where(t>1-e,1-e-(1-t)**2/(2*e),t-e/2))/(1-e),0,1)      # even all the way, its two ends rounded
def foot(x,w,edge=0.0010,out=0.0150,nose=0.0060): return np.where(x>w,edge-(out+edge)*smo(0,0.012,x-w),np.where(x<0,edge-(nose+edge)*smo(0,0.008,-x),edge))      # how low it hangs
def room(x,ylid,ybrow,need=0.0130): b=ybrow(x)-ylid(x); return b+np.clip(need-b,0,0.0045)      # from where: the brow's lower edge, or up in the brow itself
def rim(V,on): return np.ones(len(V)) if not on.any() else smo(0.0015,0.0120,cKDTree(V[on]).query(V)[0])      # nothing of it moves the join with the body
def curtain(V,X,L,sd,on,far=0.030):
    x,w,ylid,ybrow,sg=frame(V,L,sd); h=V[:,1]-ylid(x); hb=room(x,ylid,ybrow); oc=33 if sd=='R' else 263; front=V[:,2]>L[oc,2]-0.045; hl=foot(x,w); gx=np.linspace(-0.010,w+far+0.004,56); D=np.zeros((56,3)); got=np.zeros(56,bool); gb=room(gx,ylid,ybrow)
    for i,g in enumerate(gx):
        m=front&(np.abs(x-g)<0.0022)&(np.abs(h-gb[i])<0.0018)
        if m.sum()>2: D[i]=np.median(X[m],0); got[i]=True
    for k in range(3): D[:,k]=np.interp(gx,gx[got],D[got,k]); D[:,k]=np.convolve(np.pad(D[:,k],2,mode='edge'),np.ones(5)/5,mode='valid')
    N=np.stack([np.interp(x,gx,D[:,k]) for k in range(3)],1)*(ramp((h-hl)/np.maximum(hb-hl,1e-4))*rim(V,on))[:,None]; wx=smo(-0.010,-0.003,x)*(1-smo(w+far-0.010,w+far,x))*front*(1-smo(-0.001,0.0020,h-hb)); return X*(1-wx)[:,None]+N*wx[:,None]
def slide(V,N):                                          # the skin's own direction over a centimetre: the way it slides on the skull
    z=V[:,2]>V[:,2].max()-0.09; P=V[z]; t=cKDTree(P[::6]); d,i=t.query(P,k=24); n=(N[z][::6][i]*np.exp(-(d/0.006)**2)[...,None]).sum(1); M=N.astype(float).copy(); M[z]=n; M/=np.maximum(np.linalg.norm(M,axis=1),1e-6)[:,None]; dn=np.array([0,-1.0,0])[None]+M*M[:,1:2]; return dn/np.maximum(np.linalg.norm(dn,axis=1),1e-6)[:,None]
def tailDown(V,N,L,sd,on,much=0.0030):                   # A BROW'S OUTER END LET DOWN ALONG THE SKULL: `much` at the tail and past it, nothing at the brow's middle; the forehead over it follows less and less, the temple under it as the curtain hangs
    x,w,ylid,ybrow,sg=frame(V,L,sd); a,b,c=(107,105,70) if sd=='R' else (336,334,300); ic=133 if sd=='R' else 362; xa,xb,xc=[(L[i,0]-L[ic,0])*sg for i in (a,b,c)]; q=np.where(x<xb,(x-xa)/(xb-xa),1+(x-xb)/(xc-xb)); h=V[:,1]-ylid(x); hb=room(x,ylid,ybrow); top=np.interp(x,[xa,xb,xc],[L[a,1],L[b,1],L[c,1]])+0.003-ylid(x); hl=foot(x,w)
    A=smo(1.0,1.80,q)*(1-smo(xc+0.006,xc+0.024,x))*(1-smo(0,0.020,h-np.maximum(top,hb)))*ramp((h-hl)/np.maximum(hb-hl,1e-4))*smo(L[c,2]-0.040,L[c,2]-0.018,V[:,2])*rim(V,on); return slide(V,N)*(A*much)[:,None]
