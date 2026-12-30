# the edges of his sight worked out on a still, to set its numbers without a build
import numpy as np, cv2, glob, sys
W='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/sg/'
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def h21(ix,iy):
    h=((ix.astype(np.int64)+4096)*0x9E3779B1+(iy.astype(np.int64)+4096)*0x85EBCA77)&0xFFFFFFFF
    h^=h>>16; h=(h*0x85EBCA6B)&0xFFFFFFFF; h^=h>>13; h=(h*0xC2B2AE35)&0xFFFFFFFF; h^=h>>16; return (h&0xFFFFFF)/16777216.0
def vn(x,y):
    i,j=np.floor(x),np.floor(y); f,g=x-i,y-j; f=f**3*(f*(f*6-15)+10); g=g**3*(g*(g*6-15)+10); a,b,c,d=h21(i,j),h21(i+1,j),h21(i,j+1),h21(i+1,j+1); return (a*(1-f)+b*f)*(1-g)+(c*(1-f)+d*f)*g
def band(im):
    m=im.max(axis=(1,2)); r=np.where(m>14)[0]; return r[0],r[-1]+1
def run(img,kP,kC,kR,t=3.0,beat=0.0,cT=(104,158,232),rT=(190,20,16),pr=2,O=None):
    O=O or {}; g=lambda k,d: O.get(k,d); im=img[:,:,::-1].astype(np.float64)/255; H,Wd,_=im.shape; hs=np.array([Wd/2,H/2]); L=0.85*min(Wd,H)/2; yy,xx=np.mgrid[0:H,0:Wd]+0.5; dx,dy=xx-hs[0],hs[1]-yy; sx,sy=np.sign(dx),np.sign(dy)
    mx=np.clip(1-(hs[0]-abs(dx))/L,0,1); my=np.clip(1-(hs[1]-abs(dy))/L,0,1); nx,ny=dx/L,dy/L; e=(mx**3+my**3)**(1/3)
    b=e+g('n1',0.30)*(vn(nx*g('f1',0.9)+3.1,ny*g('f1',0.9)+t*0.10)-0.5)+g('n2',0.12)*(vn(nx*g('f2',2.1)-t*0.15,ny*g('f2',2.1)+7.7)-0.5)+0.035*np.sin(t*1.25)+0.10*beat
    vL=(im@np.array([.2126,.7152,.0722])).mean(); G=g('g0',0.40)+(1-g('g0',0.40))*ss(0.02,0.17,vL); P=0.20*min(1,kP)*L; mapx=(xx-0.5+sx*P*mx*mx).astype(np.float32); mapy=(yy-0.5-sy*P*my*my).astype(np.float32); was=cv2.remap(im.astype(np.float32),np.clip(mapx,0,Wd-1),np.clip(mapy,0,H-1),cv2.INTER_LINEAR).astype(np.float64); col=was.copy(); lw=np.array([.2126,.7152,.0722])
    tint=lambda c: 0.10+0.90*np.array(c,float)/max(c)
    if kC>0:
        w=ss(g('c0',0.10)-0.2*kC,g('c1',1.30)-0.25*kC,b)*min(1,0.35+kC); r=w*(4+13*kC)*pr; s1=cv2.GaussianBlur(was,(0,0),max(0.1,float((4+13*kC)*pr*0.45))); col=col*(1-w[...,None])+np.minimum(col,s1)*w[...,None]; lum=(col@lw)[...,None]; q=np.minimum(1,0.25*kC+g('des',0.85)*w)[...,None]; col=np.minimum(col,col*(1-q)+lum*q) if g('mn',0) else col*(1-q)+lum*q; tt=(w*min(1,g('t0',0.6)+0.6*kC))[...,None]; col=col*((1-tt)+tt*tint(cT))*(1-0.08*kC-G*g('cd',0.30)*w*kC)[...,None]
    if kR>0: q=(ss(0.15,1.25,b)*min(1,1.15*kR))[...,None]; col=col*((1-q)+q*tint(rT))*(1-G*0.35*kR*ss(0.4,1.3,b))[...,None]
    if kP>0: k=min(1,kP); a=ss(g('p0',0.12)-0.15*k,g('p1',1.40)-0.25*k,b); lum=(col@lw)[...,None]; col=col*(1-a[...,None]*0.5)+lum*a[...,None]*0.5; col=col*(1-G*min(1,0.5+0.75*k)*a)[...,None]
    col=np.minimum(col,was.max(axis=2,keepdims=True)); return (np.clip(col,0,1)*255+0.5).astype(np.uint8)[:,:,::-1],vL,G
if __name__=='__main__':
    F=[W+'was/C@eyes53/phone/04-eyes--1.jpg',W+'was/C@eyes53/phone/05-eyes--1.jpg',W+'was/D@eyes53/phone/04-eyes--1.jpg']; rows=[]
    for kP,kC,kR in ((0,0,0),(0.55,0.5,0),(0.8,0.5,0),(0.3,0.5,0.5)):
        row=[]
        for f in F:
            im=cv2.imread(f); a,z=band(im); a=int(im.shape[0]*0.11); z=int(im.shape[0]*0.885); q,vL,G=run(im[a:z],kP,kC,kR); row.append(cv2.resize(q,None,fx=0.62,fy=0.62,interpolation=cv2.INTER_AREA)); 
            if kP==0: print(f[-28:],'mean',round(vL,3),'G',round(G,2))
        rows.append(np.hstack(row))
    S=np.vstack([np.hstack(rows[:2]),np.hstack(rows[2:])]); cv2.imwrite(W+'sim.jpg',S,[1,93]); print(S.shape)
