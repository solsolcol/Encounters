# the village's third cut held against the second, X and Y by a coin and drawn on the sheet, the key apart
import cv2, numpy as np, json, random, os
S='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/OUT/'; F='/tmp/enc-farm/'; random.seed(28143351); K={}; n=0; os.makedirs(S+'judge3',exist_ok=True)
LIST=[('phone','06-wide--2'),('desk','06-wide--2'),('phone','03-wide--2'),('desk','07-wide--2'),('phone','05-wide--2'),('desk','05-wide--2'),('phone','07-wide--2'),('desk','10-wide--2'),('phone','10-wide--2'),('desk','01-wide--2'),('phone','01-wide--2'),('desk','12-wide--2'),('phone','12-wide--2'),('desk','04-wide--2'),('desk','03-wide--2'),('phone','04-wide--2')]
A='28143351'
for i,(side,name) in enumerate(LIST):
    p=[cv2.imread(F+q%(side,side,name)) for q in ('28133542-LENS/files/pairs_now_%s/board/opening@looks2/%s/%s.jpg',A+'-LENS/files/third_now_%s/board/opening@looks2/%s/%s.jpg')]
    if any(q is None for q in p): print('not yet',side,name); continue
    n+=1; new='Y' if random.random()<0.5 else 'X'; q=p if new=='Y' else p[::-1]
    def bar(w,t): b=np.zeros((46,w,3),np.uint8); cv2.putText(b,t,(16,35),cv2.FONT_HERSHEY_SIMPLEX,1.2,(255,255,255),3,cv2.LINE_AA); return b
    if side=='phone': q=[np.vstack([bar(780,t),x[180:1510]]) for x,t in zip(q,'XY')]; im=np.hstack([q[0],np.zeros((q[0].shape[0],12,3),np.uint8),q[1]])
    else: q=[np.vstack([bar(1280,t),x[78:642]]) for x,t in zip(q,'XY')]; im=np.vstack([q[0],np.zeros((10,1280,3),np.uint8),q[1]])
    cv2.imwrite(S+'judge3/%02d-%s.jpg'%(i+1,side),im,[1,93]); K[str(i+1)]={'still':side+' '+name,'new':new}
json.dump(K,open(S+'judge3-key.json','w'),indent=1); print(n,'pairs')
