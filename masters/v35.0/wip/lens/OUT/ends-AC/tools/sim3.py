# the mend of the edges of his sight (the judge's three): the colour goes with its light, no island, out of focus toward the edge
import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/lens/w'); from simsight import *
lw=np.array([.2126,.7152,.0722])
def new(img,kP,kC,kR,t=3.0,beat=0.0,cT=(104,158,232),rT=(190,20,16),pr=2,N=None):
    N=N or {}; g=lambda k,d:N.get(k,d); im=img[:,:,::-1].astype(np.float64)/255; H,Wd,_=im.shape; hs=np.array([Wd/2,H/2]); L=0.85*min(Wd,H)/2; yy,xx=np.mgrid[0:H,0:Wd]+0.5; dx,dy=xx-hs[0],hs[1]-yy; sx,sy=np.sign(dx),np.sign(dy)
    mx=np.clip(1-(hs[0]-abs(dx))/L,0,1); my=np.clip(1-(hs[1]-abs(dy))/L,0,1); nx,ny=dx/L,dy/L; e=(mx**3+my**3)**(1/3)
    b=e+0.34*(vn(nx*0.8+3.1,ny*0.8+t*0.10)-0.5)+0.10*(vn(nx*1.9-t*0.15,ny*1.9+7.7)-0.5)+0.035*np.sin(t*1.25)+0.10*beat
    vL=(im@lw).mean(); G=0.30+0.70*ss(0.02,0.17,vL); P=0.20*min(1,kP)*L; mapx=(xx-0.5+sx*P*mx*mx).astype(np.float32); mapy=(yy-0.5-sy*P*my*my).astype(np.float32); was=cv2.remap(im.astype(np.float32),np.clip(mapx,0,Wd-1),np.clip(mapy,0,H-1),cv2.INTER_LINEAR).astype(np.float64); col=was.copy(); lim=was.max(axis=2,keepdims=True)
    tint=lambda c: 0.10+0.90*np.array(c,float)/max(c)
    if kC>0:
        w=ss(g('c0',-0.45),g('c1',1.25),b)*min(1,0.45+kC); cap=g('capk',2.4)*vL+0.05; q=np.minimum(was,cap); s1=cv2.GaussianBlur(q,(0,0),max(0.1,float((3+11*kC)*pr*0.45))); f=ss(g('b0',0.18),g('b1',0.75),w)[...,None]
        col=col*(1-f)+s1*f; lim=np.maximum(lim,s1.max(axis=2,keepdims=True)*(f>0)); lum=(col@lw)[...,None]; d=np.minimum(1,g('d0',0.45)*kC+g('d1',0.85)*w)[...,None]; col=col*(1-d)+lum*d; tt=(w*w*g('tt',0.30))[...,None]; col=col*((1-tt)+tt*tint(cT))*(1-0.08*kC-G*g('cd',0.24)*w*kC)[...,None]
    if kR>0: q=(ss(-0.1,1.25,b)*min(1,1.15*kR))[...,None]; col=col*((1-q)+q*tint(rT))*(1-G*0.35*kR*ss(0.4,1.3,b))[...,None]
    if kP>0: k=min(1,kP); a=ss(g('p0',0.05)-0.15*k,1.45-0.25*k,b); lum=(col@lw)[...,None]; col=col*(1-a[...,None]*0.5)+lum*a[...,None]*0.5; col=col*(1-G*min(1,0.42+0.62*k)*a)[...,None]
    col=np.minimum(col,lim); return (np.clip(col,0,1)*255+0.5).astype(np.uint8)[:,:,::-1],vL,G
if __name__=='__main__':
    D=[W+'was/C@eyes53/phone/04-eyes--1.jpg',W+'was/D@eyes53/phone/04-eyes--1.jpg',W+'was/D@eyes53/phone/01-eyes--1.jpg',W+'was/C@eyes53/phone/02-eyes--1.jpg']
    O={'g0':0.30,'c0':0.12,'c1':1.35,'des':0.80,'t0':0.55,'cd':0.18,'p0':0.18,'p1':1.45,'n1':0.34,'n2':0.10,'f1':0.8,'f2':1.9}
    crop=lambda f:(lambda im:im[int(im.shape[0]*0.112):int(im.shape[0]*0.876)])(cv2.imread(f))
    K=((0.45,0.55,0),(0.45,0.55,0),(0.3,0.5,0.45),(0.0,0.6,0)); rows=[]
    for m in range(3): rows.append(np.hstack([cv2.resize(crop(f) if m==0 else run(crop(f),*k,O=O)[0] if m==1 else new(crop(f),*k)[0],None,fx=0.62,fy=0.62,interpolation=cv2.INTER_AREA) for f,k in zip(D,K)]))
    S=np.vstack(rows); G=np.clip(255*(S/255.0)**0.75,0,255).astype(np.uint8); cv2.imwrite('/tmp/claude-0/s/917798009212/scratchpad/ag/lens/sim3.jpg',S,[1,93]); print(S.shape)
