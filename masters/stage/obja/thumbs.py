import json,sys,subprocess,cv2,numpy as np,os
from concurrent.futures import ThreadPoolExecutor as T
W=int(sys.argv[2]); D={}
for f in sys.argv[3:]:
    for q,v in json.load(open(f)).items():
        for m in v: D.setdefault(m['uid'],m)
want=[l.split()[0] for l in open(sys.argv[1]+'.pick')] if os.path.exists(sys.argv[1]+'.pick') else [u[:8] for u in D]
L=[m for w in want for u,m in D.items() if u.startswith(w)]; os.makedirs('th',exist_ok=True)
def get(m):
    p='th/%s.jpg'%m['uid'][:8]
    if not os.path.exists(p): subprocess.run(['curl','-sS','-m','20','-L',m['thumb'],'-o',p])
list(T(12).map(get,L)); C=[]
for m in L:
    a=cv2.imread('th/%s.jpg'%m['uid'][:8]); a=np.zeros((180,320,3),np.uint8) if a is None else cv2.resize(a,(320,180)); 
    for t,y in ((m['uid'][:8]+' '+m['name'][:26],14),('%dk %s'%(m['faces']//1000,m['by'][:22]),174)): cv2.putText(a,t,(3,y),0,0.42,(0,0,0),3); cv2.putText(a,t,(3,y),0,0.42,(0,255,255),1,cv2.LINE_AA)
    C.append(a)
while len(C)%W: C.append(np.zeros_like(C[0]))
im=np.vstack([np.hstack(C[i:i+W]) for i in range(0,len(C),W)]); cv2.imwrite(sys.argv[1]+'.jpg',im,[1,86]); print(len(L),im.shape)
