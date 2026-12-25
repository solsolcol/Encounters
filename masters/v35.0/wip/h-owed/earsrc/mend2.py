# mend2.py <raw folder> <out.png>: near a fold between hair and skin, or hair and cloth, every texel is painted as what its SHAPE is, the line between them smooth
import sys,json,numpy as np,time,cv2,ctypes
from PIL import Image
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix
sys.path.insert(0,sys.path[0]); import view as Vw
D,OUT=sys.argv[1:3]; U=830.0; M=dict(np.load(D+'/mesh.npz')); P,T,UV,TW=M['P'],M['T'],M['UV'],M['TW']; R=np.load(D+'/lab.npz'); sheet=np.asarray(Image.open(D+'/sheet.img').convert('RGB')).astype(np.float32); hh,ww=sheet.shape[:2]
HAIR,SKIN,CLOTH=0,1,2; nW=TW.max()+1; ss=lambda a,b,x: (lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
Nt=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); At=np.linalg.norm(Nt,axis=1)*U*U/2; Nt/=np.linalg.norm(Nt,axis=1,keepdims=True)+1e-12; C=P[T].mean(1); wp=np.zeros((nW,3)); wp[TW.ravel()]=P[T.ravel()]
f=ctypes.c_float; ci=ctypes.c_int; allt=np.ascontiguousarray(T.astype(np.int32)); x=np.ascontiguousarray((UV[:,0]*ww).astype(np.float32)); y=np.ascontiguousarray((UV[:,1]*hh).astype(np.float32)); n2=ww*hh; Z=np.full(n2,-1e9,np.float32); Q=np.full(n2,-1,np.int32); b0=np.zeros(n2,np.float32); b1=np.zeros(n2,np.float32); z0=np.zeros(len(P),np.float32)
Vw.L.ras(ww,hh,len(allt),Vw.p_(allt,ci),Vw.p_(x,f),Vw.p_(y,f),Vw.p_(z0,f),Vw.p_(Z,f),Vw.p_(Q,ci),Vw.p_(b0,f),Vw.p_(b1,f)); own=Q.reshape(hh,ww); b0=b0.reshape(hh,ww); b1=b1.reshape(hh,ww)
out=sheet.copy(); chg=np.zeros((hh,ww),bool)
def zone(key,other,near,okH,okO,rH,rO,limit,soften,fillO,capH,taper=None):
    """key: the piece in lab.npz; other: SKIN or CLOTH; near(points mm)->which of the folded border counts; okH/okO(colour): paint that is hair, paint that is the other; rH, rO: how far from the border (mm) each side is mended"""
    ids=R[key+'_ids']; lb=R[key+'_lab']; use=(lb==HAIR)|(lb==other); tw=TW[ids]; isH=(lb==HAIR).astype(float); a=At[ids]
    # a smooth yes-or-no over the surface: each corner's share of hair round it, evened over the neighbours
    num=np.zeros(nW); den=np.zeros(nW); [np.add.at(num,tw[use][:,k],(isH*a)[use]) for k in range(3)]; [np.add.at(den,tw[use][:,k],a[use]) for k in range(3)]; h=np.where(den>0,num/np.maximum(den,1e-12),0.5)
    e=np.concatenate([tw[use][:,[0,1]],tw[use][:,[1,2]],tw[use][:,[2,0]]]); e=np.unique(np.sort(e,1),axis=0); ln=np.linalg.norm(wp[e[:,0]]-wp[e[:,1]],axis=1)*U; w=1/(ln+0.2); A=coo_matrix((np.concatenate([w,w]),(np.concatenate([e[:,0],e[:,1]]),np.concatenate([e[:,1],e[:,0]]))),shape=(nW,nW)).tocsr(); s=np.asarray(A.sum(1)).ravel(); nb=s>0
    for _ in range(soften): g=np.zeros(nW); g[nb]=(A@h)[nb]/s[nb]; h=np.where(nb,0.5*h+0.5*g,h)
    # the border: edges between the two, where the surface folds inward
    E=np.concatenate([tw[:,[0,1]],tw[:,[1,2]],tw[:,[2,0]]]); ff=np.tile(np.arange(len(ids)),3); E.sort(1); k=E[:,0]*nW+E[:,1]; o=np.argsort(k,kind='stable'); k,ff,E=k[o],ff[o],E[o]; q=np.where(k[1:]==k[:-1])[0]; i,j=ff[q],ff[q+1]; ev=E[q]; m=((lb[i]==HAIR)&(lb[j]==other))|((lb[j]==HAIR)&(lb[i]==other)); i,j,ev=i[m],j[m],ev[m]
    d=C[ids[j]]-C[ids[i]]; bend=np.degrees(np.arccos(np.clip((Nt[ids[i]]*Nt[ids[j]]).sum(1),-1,1)))*((Nt[ids[i]]*d).sum(1)>0); mid=(wp[ev[:,0]]+wp[ev[:,1]])/2*U; med=np.array([np.median(bend[v]) for v in cKDTree(mid).query_ball_point(mid,3.0)]); mid=mid[(med>22)&near(mid)]
    # her texels there
    tl=np.zeros(len(T),bool); tl[ids[use]]=True; yy,xx=np.where((own>=0)&tl[np.maximum(own,0)]); t=own[yy,xx]; e0,e1=b0[yy,xx][:,None],b1[yy,xx][:,None]; e2=1-e0-e1; pos=(P[T[t,0]]*e0+P[T[t,1]]*e1+P[T[t,2]]*e2)*U; hv=(h[TW[t,0]][:,None]*e0+h[TW[t,1]][:,None]*e1+h[TW[t,2]][:,None]*e2)[:,0]
    dB=cKDTree(mid).query(pos)[0]; col=sheet[yy,xx]; H=hv>0.5; lim=limit(pos) if limit else np.ones(len(pos),bool)
    wrongH=H&(dB<rH)&lim&~okH(col); wrongO=~H&(dB<rO)&lim&~okO(col)
    gr=lambda sd,same,r: same&(cKDTree(pos[sd]).query(pos,distance_upper_bound=r)[0]<r) if sd.any() else sd
    bH=gr(wrongH,H&(dB<rH+2)&lim,1.1); bO=gr(wrongO,~H&(dB<rO+2)&lim,1.0); al=ss(0.5-0.16,0.5+0.16,hv); edge=(al>0.001)&(al<0.999)&(dB<4)&lim
    needH=bH|(edge&(~H|bH)); needO=bO|(edge&(H|bO))
    gH=np.where(H&~gr(bH|edge,H,0.7)&okH(col)&(dB<rH+45))[0]; gO=np.where(~H&~gr(bO|edge,~H,0.9)&okO(col)&(dB<rO+30))[0]
    def mirror(need,g):
        tr=cKDTree(pos[g]); p=pos[need]; d0,n0=tr.query(p); m_=2*pos[g[n0]]-p; d1,n1=tr.query(m_,k=4); w=1/(d1+0.05); w/=w.sum(1,keepdims=True); return (col[g[n1]]*w[...,None]).sum(1),d0,m_,tr
    ph=col.copy(); po=col.copy(); 
    if needH.any(): v,d0,_,_=mirror(needH,gH); ph[needH]=np.minimum(v,capH) if capH else v; print(key,'hair: texels',int(bH.sum()),'on the line',int(edge.sum()),'clean hair at',round(float(np.median(d0)),1),'to',round(float(d0.max()),1),'mm;',col[bH].mean(0).round() if bH.any() else '','->',ph[bH].mean(0).round() if bH.any() else '')
    if needO.any():
        v,d0,m_,tr=mirror(needO,gO)
        if fillO=='smooth': dk,nk=tr.query(pos[needO],k=min(200,len(gO))); w=np.exp(-(dk/(d0[:,None]*0.8+1.8))**2); w/=w.sum(1,keepdims=True); sm=(col[gO[nk]]*w[...,None]).sum(1); dg,ng=tr.query(m_,k=min(24,len(gO))); v=sm+(col[gO[ng[:,0]]]-col[gO[ng]].mean(1))*0.6
        po[needO]=v; print(key,('','skin:','cloth:')[other],'texels',int(bO.sum()),'clean at',round(float(np.median(d0)),1),'to',round(float(d0.max()),1),'mm;',col[bO].mean(0).round() if bO.any() else '','->',po[bO].mean(0).round() if bO.any() else '')
    todo=bH|bO|edge; new=ph*al[:,None]+po*(1-al[:,None]); wt=np.ones(len(pos)) if taper is None else taper(pos,H); wt=wt*np.where(H,1-ss(rH,rH+2,dB),1-ss(rO,rO+2,dB)); new=col+(new-col)*wt[:,None]; new=np.clip(new,0,255); put=todo&(np.abs(new-col).max(1)>0.6); out[yy[put],xx[put]]=new[put]; chg[yy[put],xx[put]]=True
lum=lambda c:c@np.array([.299,.587,.114]); rb=lambda c:c[:,0]-c[:,2]
okHe=lambda c:(lum(c)<74)&~((rb(c)>40)&(lum(c)>62)); okS=lambda c:(lum(c)>122)&(rb(c)>34)&~((lum(c)>186)&(rb(c)<52)); okHh=lambda c:(lum(c)<78)&((rb(c)>6)|(lum(c)<52)); okC=lambda c:(lum(c)>98)&(rb(c)<14)
# (each ear: how far forward its own outline runs, mm; the height, in the file's own measure, its front meets the hairline at, and where the mend is whole)
for key,FZ,y0,y1 in (('earL',-7.05,0.832,0.8405),('earR',-4.2,0.836,0.8435)):
    zone(key,SKIN,lambda p:p[:,2]<FZ,okHe,okS,11.0,5.0,lambda p:p[:,2]<FZ+9,6,'smooth',None,taper=lambda p,H:np.where(H,ss(FZ+9,FZ+3,p[:,2]),1.0)*np.where(H|(p[:,2]<FZ+1),1.0,0.0)*np.where((p[:,2]>FZ-3)&H,ss(y0*U,y1*U,p[:,1]),1.0))
zone('hem',CLOTH,lambda p:np.ones(len(p),bool),okHh,okC,40.0,16.0,None,3,'mirror',None)
Image.fromarray(np.clip(np.round(out),0,255).astype(np.uint8)).save(OUT+'.raw.png')
dt,ix=cv2.distanceTransformWithLabels((~(own>=0)).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); ly,lx=np.where(own>=0); lut=np.zeros(ix.max()+1,np.int64); lut[ix[ly,lx]]=ly*ww+lx; near=lut[ix]; ny,nx=near//ww,near%ww; m=(own<0)&(dt<=4.5)&chg[ny,nx]; out[m]=out[ny[m],nx[m]]; print('texels changed on her',int(chg.sum()),'and beside the islands',int(m.sum())); chg|=m
Image.fromarray(np.clip(np.round(out),0,255).astype(np.uint8)).save(OUT); np.save(OUT+'.chg.npy',chg)
