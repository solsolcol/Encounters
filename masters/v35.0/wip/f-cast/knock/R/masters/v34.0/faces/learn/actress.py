# emo.py <actor> <line> [<strengths>]: what the actor-trained network's face does with each of its ten feelings while the same recording is spoken: every shape's middle and 90th over the line, less the line's own with nothing asked
import sys,json,time,numpy as np
sys.path.insert(0,'/home/user/Encounters/tools/face/voice'); import net
from net import *
sys.argv_=sys.argv; idn,key=sys.argv[1:3]; ks=[float(q) for q in (sys.argv[3] if len(sys.argv)>3 else '1').split(',')]
import importlib.util; sp=importlib.util.spec_from_file_location('speak','/home/user/Encounters/tools/face/voice/speak.py'); 
sys.argv=['x']; 
H=net.Head(idn); x=net.wav(net.take(key)); out={}
def shapes(Z):
    y=np.zeros(len(H.act)); Y=[]
    for i in range(0,len(Z['b']),2): y=H.solve(Z['b'][i].astype(np.float64),y,float(Z['lip'][i])); Y.append(y)
    W=np.zeros((len(Y),H.N)); W[:,H.act]=np.array(Y); return W
for e in [None]+EMO:
    for k in ([0] if e is None else ks):
        t=time.time(); Z=net.speak(idn,x,{e:k} if e else {},head=H,threads=3); W=shapes(Z); out['%s@%g'%(e or 'none',k)]=W.astype(np.float32); print(e,k,'%.0f s'%(time.time()-t),flush=True)
np.savez_compressed('emo-%s-%s.npz'%(idn,key),names=np.array(H.names),**out)
