# pairs.py : the eight moments, phone and desktop, by lot, for a judge who does not know: judge/NN-<screen>.jpg (X left or above, Y right or below), the key beside the folder, not in it. Pictures at their own pixels.
import cv2,numpy as np,random,json,os,glob
H='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/'
M=[('bed','his room, from the bed'),('glass','his room, at the glass'),('r1203','the twelfth floor (nothing of mine there)'),('knock-18','the knock'),('mirror-3.6','the mirror film'),('endA-67','the exchange'),('endA-123.5','ending A'),('endD-127','ending D')]
J=H+'judge/'; os.makedirs(J,exist_ok=True); [os.remove(f) for f in glob.glob(J+'*')]
L=[(n,w,s) for n,w in M for s in 'PD']; rnd=random.Random(os.urandom(8)); rnd.shuffle(L); key={}
flip=[i%2==0 for i in range(len(L))]; rnd.shuffle(flip)
for i,(n,w,s) in enumerate(L,1):
    a=cv2.imread(H+f'fin/{s}-old-{n}.jpg'); b=cv2.imread(H+f'fin/{s}-new-{n}.jpg'); assert a is not None and b is not None,(n,s)
    X,Y=(b,a) if flip[i-1] else (a,b)
    def lab(m,t): m=m.copy(); cv2.rectangle(m,(0,0),(58,54),(0,0,0),-1); cv2.putText(m,t,(14,42),0,1.3,(255,255,255),3,cv2.LINE_AA); return m
    X,Y=lab(X,'X'),lab(Y,'Y'); gap=16
    m=np.hstack([X,np.zeros((X.shape[0],gap,3),np.uint8),Y]) if s=='P' else np.vstack([X,np.zeros((gap,X.shape[1],3),np.uint8),Y])
    f=f'{i:02d}.jpg'; cv2.imwrite(J+f,m,[1,94]); key[f]=dict(moment=w,name=n,screen='phone' if s=='P' else 'desktop',new='X' if flip[i-1] else 'Y')
json.dump(key,open(H+'judge-key.json','w'),indent=1); print(len(key),'pairs in',J,'; the key beside it:',H+'judge-key.json')
