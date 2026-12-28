import cv2,numpy as np,json,os,random
S='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/'; random.seed(28134615); K={}; os.makedirs(S+'OUT/judge-sight',exist_ok=True)
L=[('phone','C','05-eyes--3'),('desk','C','06-eyes--1'),('phone','C','06-eyes--1'),('desk','D','05-eyes--1'),('phone','D','05-eyes--1'),('desk','D','03-eyes--1'),('phone','D','03-eyes--1'),('desk','D','06-eyes--1')]
for i,(side,f,n) in enumerate(L):
    p=[cv2.imread(S+'sg2/%s/%s@eyes53/%s/%s.jpg'%(w,f,side,n)) for w in ('was','now')]; new='Y' if random.random()<0.5 else 'X'; q=p if new=='Y' else p[::-1]
    if side=='phone': q=[x[180:1510] for x in q]; im=np.hstack([q[0],np.zeros((q[0].shape[0],12,3),np.uint8),q[1]])
    else: q=[x[78:642] for x in q]; im=np.vstack([q[0],np.zeros((10,q[0].shape[1],3),np.uint8),q[1]])
    cv2.imwrite(S+'OUT/judge-sight/%d-%s.jpg'%(i+1,side),im,[1,93]); K[str(i+1)]={'still':side+' '+f+' '+n,'new':new}
json.dump(K,open(S+'OUT/judge-sight-key.json','w'),indent=1); print(len(K),'pairs of the edges of his sight')
