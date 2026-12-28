"""slice.py: a body cut by planes: the lines of its skin there, coloured by the colour of its paint"""
import sys; sys.path.insert(0,'.'); import glb,inv,view,numpy as np,cv2
def cut(X,I,col,n,d):
    s=X@n-d; S=s[I]; m=(S.min(1)<0)&(S.max(1)>=0); T=I[m]; S=S[m]; seg=[]
    P=[];C=[]
    for a,b in ((0,1),(1,2),(2,0)):
        c=(S[:,a]<0)!=(S[:,b]<0); u=np.where(c,S[:,a]/(S[:,a]-S[:,b]+1e-30),np.nan)[:,None]; P.append(X[T[:,a]]*(1-u)+X[T[:,b]]*u); C.append(c)
    P=np.stack(P,1); C=np.stack(C,1); k=C.sum(1)==2; P,C,T=P[k],C[k],T[k]; o=np.argsort(~C,axis=1,kind='stable')[:,:2]; return np.take_along_axis(P,o[:,:,None],1),col[T].mean(1)
def pic(M,X,n,d,cen,ax,ay,span,W=700,H=700,col=None):
    im=np.full((H,W,3),255,np.uint8); seg,c=cut(X,M['idx'],col,n,d); q=W/span
    p=np.stack([(seg-cen)@ax*q+W/2,H/2-(seg-cen)@ay*q],2); 
    for (a,b),cc in zip(p,c):
        if abs(a).max()<5000 and abs(b).max()<5000: cv2.line(im,tuple((a*16).astype(int)),tuple((b*16).astype(int)),tuple(int(x) for x in cc),2,cv2.LINE_AA,4)
    return im
def vcol(M):
    t=view.img_of(M); h,w=t.shape[:2]; u=M['uv']; return t[np.clip((u[:,1]*h).astype(int),0,h-1),np.clip((u[:,0]*w).astype(int),0,w-1)].astype(float)
if __name__=='__main__':
    A='/tmp/claude-0/s/917798009212/scratchpad/ag/body/tree/assets/'; M=glb.load(A+'p53lilyh.glb'); inv.prep(M); X=M['X0']; J=M['joints']; G=M['G0']; col=vcol(M); rows=[]
    l=np.array([1.,0,0]) if G[J.index('LeftArm')][0,3]>G[J.index('RightArm')][0,3] else np.array([-1.,0,0]); f=np.cross(l,[0,1,0])
    for s,b in ((1,'LeftArm'),(-1,'RightArm')):
        row=[]
        for dy in (-.06,-.085,-.11,-.135):
            a=G[J.index(b)][:3,3]; c=a+np.array([0,dy,0])-l*s*0.0; im=pic(M,X,np.array([0,1.,0]),c[1],c,l,-f,.34,col=col); cv2.putText(im,f'{b} {dy*100:.1f} cm (from above, front down)',(8,20),0,.5,(0,0,0),1); row.append(im)
        rows.append(np.concatenate(row,1))
    cv2.imwrite('sl.png',np.concatenate(rows,0))
