# l55ict.py <keys>: our present lips (LIP55, as the game plays them) laid on the open face with the same opening in millimetres that they have on our own heads
import sys; sys.path.insert(0,'port'); from lib import *
L=lip55(); HC,HZ=OurHead('p55cherylh'),OurHead('p55zavh'); os.makedirs('out/l55',exist_ok=True); N=['jawOpen','mouthStretchLeft','mouthStretchRight','mouthSmileLeft','mouthSmileRight','mouthPucker','mouthFunnel','mouthPressLeft','mouthPressRight','browInnerUp']
for k in sys.argv[1:]:
    x=wav(k); t=np.arange(int(np.ceil(len(x)/16000*60)))/60; W=ours(L[k],t); h=HC if k.startswith('ch') else HZ; g=np.maximum(h.gap(W)-h.gap(np.zeros((1,4)))[0],0); lp=lipsAt(L[k],t); w,r,p=W[:,1],W[:,2],W[:,3]
    np.savez_compressed(f'out/l55/{k}.npz',w=np.stack([g/31.4,w*0.5,w*0.5,w*0.2,w*0.2,r*0.6,r*0.25,p*0.4,p*0.4,0.22*lp[:,0]**2],1).astype(np.float32),names=np.array(N),fps=60); print(k,'opens to %.1f mm'%g.max())
