# reader.py: an emotion reader trained on real faces (EmotiEffLib enet_b0_8_va_mtl, Apache 2.0; never seen this game), asked of the same face without and with its lines and blood, at the size his phone shows
import cv2; from wr import *
net=cv2.dnn.readNetFromONNX('../dl/hse/m.onnx'); NM=['anger','contempt','disgust','fear','happy','neutral','sad','surprise']
def read(im,box):
    x0,y0,x1,y1=box; c=im[max(y0,0):y1,max(x0,0):x1]; c=cv2.resize(c.astype(np.float32),(224,224),interpolation=cv2.INTER_AREA if c.shape[0]>224 else cv2.INTER_CUBIC); c=(c-[0.485,0.456,0.406])/[0.229,0.224,0.225]; net.setInput(c.transpose(2,0,1)[None].astype(np.float32)); o=net.forward().ravel(); e=np.exp(o[:8]-o[:8].max()); return e/e.sum(),o[8:]
E={'at rest':({},{}),'worry':({'worry':1.0,'lidUp':0.3},dict(g=1.0,f=(0.55,0.1,0.55,0.1),frown=1.0,n=(0.15,0.15))),'quiet worry':({'worry':0.5},dict(g=0.5,f=(0.25,0.05,0.25,0.05),frown=0.5)),'fear':({'browUp':0.8,'worry':0.6,'lidUp':1.0,'jaw':0.3},dict(f=(0.9,0.8,0.9,0.8),g=0.6,all=-0.4)),'surprise':({'browUp':1.0,'lidUp':0.8,'jaw':0.4},dict(f=(0.9,1.0,0.9,1.0))),'smile':({'smile':1.0},dict(n=(1.0,0.9),e=(0.9,0.9),flush=0.4)),'pressed lips':({'press':1.0,'worry':0.4},dict(c=0.9,press=1.0,g=0.4,n=(0.25,0.25)))}
if __name__=='__main__':
    for who,li in (('her','light_her_D_himD0_5.json'),('zav','light_zav_K-f0.json')):
        F=Face(who,li); L=np.load(W+who+'_lm.npy'); o=np.array(F.M['o'])
        for yaw in (0,24):
            K=2.38; A=dict(yaw=yaw,pitch=0,K=K,cy=-20,cx=0 if not yaw else 8,wmm=190,hmm=210,lash=True); a=np.radians(yaw); p=((L[:468]-np.append(o,0.06))*1000); p=p[np.isfinite(p).all(1)]; x=p[:,0]*np.cos(a)+p[:,2]*np.sin(a); y=p[:,1]; bx=(x-A['cx'])*K+A['wmm']*K/2; by=-(y-A['cy'])*K+A['hmm']*K/2; w=bx.max()-bx.min(); h=by.max()-by.min(); box=(int(bx.min()-.06*w),int(by.min()-.10*h),int(bx.max()+.06*w),int(by.max()+.04*h))
            print('==',who,'turned',yaw)
            for nm,(sh,wt) in E.items():
                r=[]
                for wrk in ((False,True) if wt else (False,)): im=F.draw(sh,wt if wrk else {},wr=wrk,blood=wrk,**A); e,va=read(im,box); t=np.argsort(-e)[:3]; r.append(' '.join('%s %.2f'%(NM[i],e[i]) for i in t)+' | valence %+.2f arousal %+.2f'%(va[0],va[1]))
                print('  %-13s'%nm,('shape alone: '+r[0]),('\n                with lines : '+r[1]) if len(r)>1 else '')
