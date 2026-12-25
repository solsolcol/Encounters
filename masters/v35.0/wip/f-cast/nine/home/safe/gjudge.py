# gjudge.py <folder of the old's pictures> <folder of the new's> <out folder> : PAIRS BY LOT from the game's own pictures (heads.mjs), full phone pictures side by side, A and B; the key beside the folder, never in it
import cv2,numpy as np,os,sys,random
O,N,OUT=sys.argv[1:4]; os.makedirs(OUT,exist_ok=True); W='ryan lily rose benny jason meiling desmond mala ravi'.split(); ST=[('rest','at rest, from in front'),('restq','at rest, three quarters'),('a','speaking, an ah'),('o','speaking, an oh, three quarters'),('half','a blink half way'),('shut','a blink shut'),('fear','afraid')]
L=[(w,s,t) for w in W for s,t in ST]; rnd=random.Random(5404); rnd.shuffle(L); key=[]; n=0
for w,s,t in L:
    old='%s/%s-old-%s.jpg'%(O,w,'restq' if s in ('restq','o') else 'rest'); new='%s/%s-new-%s.jpg'%(N,w,s); a,b=cv2.imread(old),cv2.imread(new)
    if a is None or b is None: print('MISSING',old if a is None else new); continue
    n+=1; first=rnd.random()<.5; P=[b,a] if first else [a,b]; g=np.full((a.shape[0],24,3),255,np.uint8)
    for m,c in zip(P,'AB'): cv2.rectangle(m,(0,0),(64,66),(255,255,255),-1); cv2.putText(m,c,(12,52),0,1.7,(0,0,0),4,cv2.LINE_AA)
    cv2.imwrite('%s/%02d.jpg'%(OUT,n),np.hstack([P[0],g,P[1]]),[1,92]); key.append('%02d  %s, %s: the new head is %s, the head as it is today %s'%(n,w,t,'A' if first else 'B','B' if first else 'A'))
open(OUT.rstrip('/')+'.key.txt','w').write('\n'.join(key)+'\n'); print(n,'pairs in',OUT)
