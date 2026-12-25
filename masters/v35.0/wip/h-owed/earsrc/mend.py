# mend.py <raw folder> <out.png>: every texel near a border painted as what its SHAPE is
import sys,json,numpy as np,time,cv2
from PIL import Image
from scipy.spatial import cKDTree
sys.path.insert(0,sys.path[0]); import view as Vw
D,OUT=sys.argv[1:3]; U=830.0; M=dict(np.load(D+'/mesh.npz')); P,T,UV,TW=M['P'],M['T'],M['UV'],M['TW']; R=np.load(D+'/lab.npz'); sheet=np.asarray(Image.open(D+'/sheet.img').convert('RGB')).astype(np.float32); hh,ww=sheet.shape[:2]
HAIR,SKIN,CLOTH=0,1,2; lab=np.full(len(T),-1,np.int8); reg=np.full(len(T),-1,np.int8)
for i,k in enumerate(('hem','earL','earR')): lab[R[k+'_ids']]=R[k+'_lab']; reg[R[k+'_ids']]=i
# the sheet's texels: which triangle lies on each, and where on her
import ctypes
S=hh; Z=np.full(S*S,-1e9,np.float32); Q=np.full(S*S,-1,np.int32); b0=np.zeros(S*S,np.float32); b1=np.zeros(S*S,np.float32); sel=np.where(lab>=0)[0]; allt=np.ascontiguousarray(T.astype(np.int32)); f=ctypes.c_float; ci=ctypes.c_int; z0=np.zeros(len(P),np.float32)
x=(UV[:,0]*ww).astype(np.float32); y=(UV[:,1]*hh).astype(np.float32); x=np.ascontiguousarray(x); y=np.ascontiguousarray(y); Vw.L.ras(ww,hh,len(allt),Vw.p_(allt,ci),Vw.p_(x,f),Vw.p_(y,f),Vw.p_(z0,f),Vw.p_(Z,f),Vw.p_(Q,ci),Vw.p_(b0,f),Vw.p_(b1,f))
own=Q.reshape(hh,ww); tl=np.where(own>=0,lab[np.maximum(own,0)],-1); print('texels on her',round(float((own>=0).mean()),3),'in the borders',int((tl>=0).sum()))
yy,xx=np.where(tl>=0); q=own[yy,xx]; e0,e1=b0.reshape(hh,ww)[yy,xx][:,None],b1.reshape(hh,ww)[yy,xx][:,None]; pos=(P[T[q,0]]*e0+P[T[q,1]]*e1+P[T[q,2]]*(1-e0-e1))*U; Nt=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); Nt/=np.linalg.norm(Nt,axis=1,keepdims=True)+1e-12; nor=Nt[q]; l=tl[yy,xx]; rg=reg[q]; col=sheet[yy,xx]; lum=col@np.array([.299,.587,.114]); rb=col[:,0]-col[:,2]
# the borders that are folds: edges between two labels where the surface turns inward (a hairline drawn on smooth skin is not one, and is left)
e=np.concatenate([TW[sel][:,[0,1]],TW[sel][:,[1,2]],TW[sel][:,[2,0]]]); ff=np.tile(sel,3); e.sort(1); k=e[:,0]*(TW.max()+1)+e[:,1]; o=np.argsort(k,kind='stable'); k,ff,e=k[o],ff[o],e[o]; s=np.where(k[1:]==k[:-1])[0]; i,j=ff[s],ff[s+1]; ev=e[s]
C=P[T].mean(1); d=C[j]-C[i]; d/=np.linalg.norm(d,axis=1,keepdims=True)+1e-12; bend=np.degrees(np.arccos(np.clip((Nt[i]*Nt[j]).sum(1),-1,1))); inw=((Nt[i]*d).sum(1)>0)
wp=np.zeros((TW.max()+1,3)); wp[TW.ravel()]=P[T.ravel()]; df=lab[i]!=lab[j]; B={}
for a,b in ((HAIR,SKIN),(HAIR,CLOTH)):
    m=df&(((lab[i]==a)&(lab[j]==b))|((lab[i]==b)&(lab[j]==a))); mid=(wp[ev[m,0]]+wp[ev[m,1]])/2*U; bb=np.where(inw[m],bend[m],0); rr=reg[i[m]]
    # a stretch of border counts as a fold by the middle of the bends within 3 mm of it
    t=cKDTree(mid); nb=t.query_ball_point(mid,3.0); med=np.array([np.median(bb[n]) for n in nb]); B[(a,b)]=(mid[med>22],rr[med>22]); print('border',('hair','skin','cloth')[a],('hair','skin','cloth')[b],'edges',int(m.sum()),'folded',int((med>22).sum()))
def dist(key,r):
    p,rr=B[key]; p=p[np.isin(rr,r)]; return cKDTree(p).query(pos)[0] if len(p) else np.full(len(pos),1e9)
dEar=dist((HAIR,SKIN),(1,2)); dHem=dist((HAIR,CLOTH),(0,))
ear=np.isin(rg,(1,2)); hem=rg==0
bad=np.zeros(len(pos),bool)
H,Sn,Cl=l==HAIR,l==SKIN,l==CLOTH
seedH=H&(((ear)&(dEar<14)&((lum>84)|((rb>34)&(lum>66))))|((hem)&(dHem<22)&((lum>84)|((rb<9)&(lum>58)))))
seedS=Sn&ear&(dEar<5.0)&((lum<118)|(rb<26))
seedC=Cl&hem&(dHem<16)&((lum<96)|(rb>14))
def grow(seed,same,r):
    if not seed.any(): return seed
    d=cKDTree(pos[seed]).query(pos,distance_upper_bound=r)[0]; return same&(d<r)
bh=grow(seedH,H&(np.where(ear,dEar<16,dHem<24)),1.1); bs=grow(seedS,Sn&ear&(dEar<7),0.9); bc=grow(seedC,Cl&hem&(dHem<18),1.0); bad=bh|bs|bc
print('texels to mend: hair',int(bh.sum()),'skin',int(bs.sum()),'cloth',int(bc.sum()),'; texel about',round(float(np.sqrt(np.median(np.linalg.norm(np.cross(P[T[sel,1]]-P[T[sel,0]],P[T[sel,2]]-P[T[sel,0]]),axis=1)*U*U/np.maximum(1e-9,np.abs((UV[T[sel,1],0]-UV[T[sel,0],0])*(UV[T[sel,2],1]-UV[T[sel,0],1])-(UV[T[sel,2],0]-UV[T[sel,0],0])*(UV[T[sel,1],1]-UV[T[sel,0],1]))*ww*hh)))),2),'mm')
new=col.copy(); rngb=np.random.default_rng(7)
for name,b,same in (('hair',bh,H),('skin',bs,Sn),('cloth',bc,Cl)):
    if not b.any(): continue
    good=same&~grow(b,same,0.6)&(np.where(ear,dEar<45,dHem<70)); 
    if name=='hair': good&=(lum<78)
    if name=='skin': good&=(lum>125)&(rb>30)
    if name=='cloth': good&=(lum>110)&(rb<14)
    g=np.where(good)[0]; tr=cKDTree(pos[g]); p=pos[b]; d0,n0=tr.query(p); a=pos[g[n0]]; m=a+(a-p)*(1.0+0.0); d1,n1=tr.query(m,k=4); w=1/(d1+0.05); w/=w.sum(1,keepdims=True); mir=(col[g[n1]]*w[...,None]).sum(1)
    if name=='skin':      # smooth, from all the clean skin round it, with its own grain
        dk,nk=tr.query(p,k=min(160,len(g))); w=np.exp(-(dk/(d0[:,None]+1.5))**2); w/=w.sum(1,keepdims=True); sm=(col[g[nk]]*w[...,None]).sum(1); dg,ng=tr.query(m,k=min(24,len(g))); grain=col[g[ng[:,0]]]-col[g[ng]].mean(1); fill=sm+grain*0.7
    else: fill=mir
    new[b]=fill; print(name,'mended',int(b.sum()),'texels, from clean paint',round(float(np.median(d0)),1),'to',round(float(d0.max()),1),'mm away; colour before',col[b].mean(0).round(),'after',fill.mean(0).round())
out=sheet.copy(); out[yy,xx]=np.clip(new,0,255); chg=np.zeros((hh,ww),bool); chg[yy[bad],xx[bad]]=True
# the paint just outside an island's edge is read too (between four texels, and small): it takes its nearest mended neighbour's
free=(own<0); dt,ix=cv2.distanceTransformWithLabels((~(own>=0)).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); ly,lx=np.where(own>=0); lut=np.zeros(ix.max()+1,np.int64); lut[ix[ly,lx]]=ly*ww+lx; near=lut[ix]; ny,nx=near//ww,near%ww; m=free&(dt<=4.5)&chg[ny,nx]; out[m]=out[ny[m],nx[m]]; chg|=m
Image.fromarray(np.clip(np.round(out),0,255).astype(np.uint8)).save(OUT); np.save(OUT+'.chg.npy',chg); print('texels changed',int(chg.sum()),'of',hh*ww)
