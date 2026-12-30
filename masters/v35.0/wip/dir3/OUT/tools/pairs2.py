# pairs2.py <film folder>: the live opening held against the new, twelve moments (seven on a phone, five on a wide screen), X and Y by a coin and drawn on the sheet, the key apart
import cv2, numpy as np, json, random, os, sys, subprocess
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/'; F=D+'w/'+sys.argv[1]+'/'; O=D+'OUT/judge-opening'; os.makedirs(O,exist_ok=True)
for f in os.listdir(O): os.remove(O+'/'+f)
random.seed(28165017); K={}; LIST=[('phone',7.2),('desk',4.5),('phone',10.6),('desk',7.2),('phone',12.7),('desk',10.6),('phone',14.3),('desk',12.7),('phone',17.4),('desk',18.5),('phone',26.2),('desk',31.0)]
def bar(w,t): b=np.zeros((46,w,3),np.uint8); cv2.putText(b,t,(16,35),cv2.FONT_HERSHEY_SIMPLEX,1.2,(255,255,255),3,cv2.LINE_AA); return b
def grab(which,side,t):
    v=F+'old-'+side+'.mp4' if which=='old' else F+'opening-'+side+'.mp4'; p=F+'fr/%s-%s-%s.png'%(which,side,t)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(t),'-i',v,'-frames:v','1',p],check=True); return cv2.imread(p)
n=0
for i,(side,t) in enumerate(LIST):
    old,new=grab('old',side,t),grab('new',side,t); assert old is not None and new is not None and old.shape==new.shape,(side,t,None if old is None else old.shape,None if new is None else new.shape)
    N='Y' if random.random()<0.5 else 'X'; q=[old,new] if N=='Y' else [new,old]; h=old.shape[0]
    if side=='phone': q=[np.vstack([bar(x.shape[1],l),x[int(h*.10):int(h*.90)]]) for x,l in zip(q,'XY')]; im=np.hstack([q[0],np.zeros((q[0].shape[0],14,3),np.uint8),q[1]])
    else: q=[np.vstack([bar(x.shape[1],l),x]) for x,l in zip(q,'XY')]; im=np.vstack([q[0],np.zeros((12,q[0].shape[1],3),np.uint8),q[1]])
    cv2.imwrite(O+'/%02d-%s.jpg'%(i+1,side),im,[1,93]); K[str(i+1)]={'still':'%s %s s'%(side,t),'new':N}; n+=1
json.dump(K,open(D+'OUT/judge-opening-key.json','w'),indent=1); print(n,'pairs', im.shape)
