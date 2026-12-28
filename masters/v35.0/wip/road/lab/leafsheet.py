# leafsheet.py : the leaf sheet drawn here with other numbers, to read its coverage and its look before the game draws it
import numpy as np,cv2,sys
W=512
def sheet(seed,N,steps,step,L0,L1,w0,w1,ang=(0.85,1.2),taper=0.045):
    r=np.random.RandomState(seed); S=4; A=np.zeros((W*S,W*S),np.uint8); B=np.full((W*S,W*S),96,np.uint8); tot=sum(n for n,_,_ in N); nth=0
    def leaf(px,py,a,L,w,sh,lv):
        t=np.linspace(0,1,9)[:,None]; P=lambda s: (1-t)**2*np.array([0,0])+2*(1-t)*t*np.array([L*0.32,s*w])+t**2*np.array([L,0]); q=np.vstack([P(-1),P(1)[::-1]]); R=np.array([[np.cos(a),np.sin(a)],[-np.sin(a),np.cos(a)]]); q=q@R+[px,py]
        for ox in (-W,0,W):
            for oy in (-W,0,W):
                z=np.round((q+[ox,oy])*S*16).astype(np.int32); cv2.polylines(B,[z],True,int(sh*0.34),int(2.6*S),cv2.LINE_AA,4); cv2.fillPoly(B,[z],int(min(255,sh)),cv2.LINE_8,4); cv2.fillPoly(A,[z],int(lv),cv2.LINE_8,4)
    for n,s0,s1 in N:
        for k in range(n):
            x,y,a=r.rand()*W,r.rand()*W,r.rand()*6.2832; bend=(r.rand()-0.5)*0.16; sh=s0+r.rand()*(s1-s0); lv=146+109*nth/(tot-1); nth+=1
            for i in range(steps):
                L=L0+r.rand()*(L1-L0); w=L*(w0+r.rand()*(w1-w0))
                for sd in (-1,1): leaf(x,y,a+sd*(ang[0]+r.rand()*(ang[1]-ang[0])),L*(1-i*taper),w,sh*(0.82+r.rand()*0.36),lv)
                x+=np.cos(a)*step; y+=np.sin(a)*step; a+=bend
            leaf(x,y,a,L1*0.8,L1*0.8*(w0+w1)/2,sh,lv)
    a=cv2.resize(A,(W,W),interpolation=cv2.INTER_AREA).astype(float)/255; b=cv2.resize(B,(W,W),interpolation=cv2.INTER_AREA).astype(float)
    return a,b
def show(a,b,o): 
    m=a-o>=0.5; g=(0.30+1.40*b/255)[...,None]*np.array([40,150,60])*0.9; im=np.where(m[...,None],np.clip(g,0,255),[70,50,60]).astype(np.uint8); return im,m.mean()
if __name__=='__main__':
    R=[]
    for nm,kw in (('now',dict(N=[(19,34,80),(18,62,130),(15,105,215)],steps=9,step=13,L0=30,L1=48,w0=0.27,w1=0.35)),('airy',dict(N=[(24,30,74),(22,58,126),(18,105,225)],steps=8,step=17,L0=32,L1=50,w0=0.21,w1=0.28)),('airy2',dict(N=[(26,30,74),(24,58,126),(20,105,225)],steps=7,step=20,L0=36,L1=56,w0=0.20,w1=0.27))):
        a,b=sheet(54601,**kw); row=[]
        for o in (-0.08,0.02,0.2,0.38):
            im,c=show(a,b,o); im=cv2.resize(im,(390,390),interpolation=cv2.INTER_AREA); cv2.putText(im,f'{nm} open {o}: {c:.2f}',(8,380),0,0.6,(255,255,255),2); row.append(im)
        R.append(np.hstack(row))
    cv2.imwrite('/tmp/claude-0/s/917798009212/scratchpad/ag/road/pic/leafsheet.png',np.vstack(R))
