# gain.py: how much further from her resting face each expression stands, seen on the phone, with the shape alone and with the lines and the blood on it (the eye's own steps, pooled over the face, power 3); and how many pixels a face covers
from see import *
def pooled(a,b): 
    A,B=lum(a),lum(b); r=(B-A)/np.maximum(A,2.0); H,W_=r.shape; ppd=60/1.03; fy=np.fft.fftfreq(H)[:,None]*ppd; fx=np.fft.rfftfreq(W_)[None]*ppd; o=np.abs(np.fft.irfft2(np.fft.rfft2(r)*csf(np.hypot(fx,fy)),s=r.shape)); return float((np.minimum(o,60)**3).mean()**(1/3))      # (60: beyond it an eye no longer sees more)
E={'worry':({'worry':1.0,'lidUp':0.6},dict(g=1.0,f=(0.55,0.1,0.55,0.1),frown=1.0,n=(0.15,0.15))),'fear':({'browUp':1.0,'lidUp':1.0,'jaw':0.25},dict(f=(0.9,1.0,0.9,1.0),all=-0.4)),'a quiet worry (0.4)':({'worry':0.4},dict(g=0.4,f=(0.2,0,0.2,0),frown=0.4)),'smile':({'smile':0.8},dict(n=(0.9,0.8),e=(0.8,0.8),flush=0.4)),'lips pressed':({'press':1.0},dict(c=0.8,press=1.0,n=(0.2,0.2)))}
for who,li,yaw in (('her','light_her_D_himD0_5.json',26),('zav','light_zav_K-f0.json',0)):
    F=Face(who,li)
    for K in (1.62,2.38):
        A=dict(yaw=yaw,pitch=0,K=K,cy=-30,cx=0 if not yaw else 8,wmm=170,hmm=190); r=F.draw({},{},wr=False,blood=False,**A); out=[]
        for nm,(sh,w) in E.items(): a=pooled(r,F.draw(sh,{},wr=False,blood=False,**A)); b=pooled(r,F.draw(sh,w,**A)); out.append('%s %.1f -> %.1f (x%.2f)'%(nm,a,b,b/a))
        print(who,K,'|',' | '.join(out))
    for K in (1.62,2.38,4.3): F.draw({},{'g':0.0},yaw=yaw,K=K,cy=-30,wmm=170,hmm=190); print('  face at %.2f px a mm covers %d pixels = %.1f %% of his 780 x 1688'%(K,F.npx,100*F.npx/(780*1688)))
