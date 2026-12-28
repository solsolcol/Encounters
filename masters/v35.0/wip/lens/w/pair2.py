# the village's second cut held against the first, for a judge who does not know which is which: X and Y by a coin, the key apart
import cv2, numpy as np, json, os, random, glob
S='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/OUT/'; F='/tmp/enc-farm/'; random.seed(28133542); K={}; n=0
LIST=[('phone','01-wide--2'),('desk','02-wide--2'),('phone','03-wide--2'),('desk','04-wide--2'),('phone','05-wide--2'),('desk','06-wide--2'),('phone','07-wide--2'),('desk','05-wide--2'),('phone','10-wide--2'),('desk','10-wide--2'),('phone','12-wide--2'),('desk','01-wide--2'),('phone','06-wide--2'),('desk','12-wide--2')]
for side,name in LIST:
    p=[cv2.imread(F+'%s-LENS/files/pairs_%s_%s/board/opening@looks2/%s/%s.jpg'%(a,w,side,side,name)) for a,w in (('28133554','was'),('28133542','now'))]
    if any(q is None for q in p): print('not yet',side,name); continue
    n+=1; new='Y' if random.random()<0.5 else 'X'; q=p if new=='Y' else p[::-1]
    if side=='phone': q=[x[180:1510] for x in q]; im=np.hstack([q[0],np.zeros((q[0].shape[0],12,3),np.uint8),q[1]])
    else: q=[x[78:642] for x in q]; im=np.vstack([q[0],np.zeros((10,q[0].shape[1],3),np.uint8),q[1]])
    cv2.imwrite(S+'judge2/%02d-%s.jpg'%(LIST.index((side,name))+1,side),im,[1,93]); K[str(LIST.index((side,name))+1)]={'still':side+' '+name,'new':new}
json.dump(K,open(S+'judge2-key.json','w'),indent=1); print(n,'pairs')
