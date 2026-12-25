import json,cv2,numpy as np
O='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/tex/'
row=[]
for w in 'bcdfg':
    T=cv2.imread(O+f'dev{w}.webp'); A=np.array(json.load(open(O+f'dev{w}.json'))); h=A[:,1]*.5+.5; m=(h>.52)&(h<.80); U=A[m,3:5]; q=T.astype(np.float32); mn=cv2.erode(q.min(2),np.ones((7,7))); mx=cv2.dilate(q.max(2)-q.min(2),np.ones((7,7)))
    x=np.clip((U[:,0]*256).astype(int),0,255); y=np.clip((U[:,1]*256).astype(int),0,255); s=mn[y,x]-mx[y,x]*1.5; k=int(np.argmax(s)); print(w,'range h',round(h.min(),2),round(h.max(),2),'uv',U[k].tolist(),'texel (bgr)',T[y[k],x[k]].tolist(),'min in 7x7',float(mn[y[k],x[k]])); t=cv2.resize(T,(384,384),interpolation=cv2.INTER_NEAREST); cv2.circle(t,(int(x[k]*1.5),int(y[k]*1.5)),7,(0,0,255),2); cv2.putText(t,w,(6,24),0,.8,(0,255,255),2); row.append(t)
cv2.imwrite(O+'sheets.jpg',np.hstack(row),[1,88])
