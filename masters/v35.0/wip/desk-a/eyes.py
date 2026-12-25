# eyes.py <out.jpg> <set,set..> <name=x,y,w,h> ... : the eyes of each picture, a row a set, three times their size
import sys,cv2,numpy as np
out=sys.argv[1]; sets=sys.argv[2].split(','); D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-a/lid/'; R=[]
for s in sets:
    row=[]
    for a in sys.argv[3:]:
        n,b=a.split('='); x,y,w,h=[int(v) for v in b.split(',')]; m=cv2.imread(f'{D}{s}-{n}.jpg'); c=cv2.resize(m[y:y+h,x:x+w],(760,int(760*h/w)),interpolation=cv2.INTER_CUBIC); c=np.vstack([c,np.zeros((max(0,330-c.shape[0]),760,3),np.uint8)])[:330]
        cv2.putText(c,s+' '+n,(6,20),cv2.FONT_HERSHEY_SIMPLEX,0.6,(255,255,255),1,cv2.LINE_AA); row.append(c)
    R.append(np.hstack(row))
cv2.imwrite(out,np.vstack(R),[1,92]); print(np.vstack(R).shape)
