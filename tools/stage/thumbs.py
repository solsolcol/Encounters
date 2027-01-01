"""thumbs.py <the search's name> [how many side by side] [more searches]: every model a search found, by its own small picture, on one sheet (<OBJA>/<name>.jpg); <name>.pick beside it, one line a model, lays only those"""
import json,sys,subprocess,cv2,numpy as np,os
from concurrent.futures import ThreadPoolExecutor as T
O=os.environ.get('OBJA','/home/user/obja/'); W=int((sys.argv+['5'])[2]) if len(sys.argv)>2 else 5; N=O+sys.argv[1]; D={}
for f in [O+x+'.json' for x in (sys.argv[3:] or [sys.argv[1]])]:
    for q,v in json.load(open(f)).items():
        for m in v: D.setdefault(m['uid'],m)
want=[l.split()[0] for l in open(N+'.pick')] if os.path.exists(N+'.pick') else [u[:8] for u in D]
L=[m for w in want for u,m in D.items() if u.startswith(w)]; os.makedirs(O+'th',exist_ok=True)
def get(m):
    p=O+'th/%s.jpg'%m['uid'][:8]
    if not os.path.exists(p): subprocess.run(['curl','-sS','-m','20','-L',m['thumb'],'-o',p])
list(T(12).map(get,L)); C=[]
for m in L:
    a=cv2.imread(O+'th/%s.jpg'%m['uid'][:8]); a=np.zeros((180,320,3),np.uint8) if a is None else cv2.resize(a,(320,180)); 
    for t,y in ((m['uid'][:8]+' '+m['name'][:26],14),('%dk %s'%(m['faces']//1000,m['by'][:22]),174)): cv2.putText(a,t,(3,y),0,0.42,(0,0,0),3); cv2.putText(a,t,(3,y),0,0.42,(0,255,255),1,cv2.LINE_AA)
    C.append(a)
while len(C)%W: C.append(np.zeros_like(C[0]))
im=np.vstack([np.hstack(C[i:i+W]) for i in range(0,len(C),W)]); cv2.imwrite(N+'.jpg',im,[1,86]); print(len(L),im.shape)
