import json,numpy as np
J=json.load(open('m.json')); print(J['parts']); jn=J['joints']; print(jn)
for n,p in enumerate(J['parts']):
    pos=np.fromfile('m.%d.pos'%n,np.float32).reshape(-1,3); j=np.fromfile('m.%d.j'%n,np.uint16 if False else np.float32) if False else None
    print(n,pos.shape,pos.min(0),pos.max(0))
