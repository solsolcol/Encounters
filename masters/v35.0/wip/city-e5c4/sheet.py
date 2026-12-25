# sheet.py <out.jpg> <columns> <pictures...> : pictures at their own pixels, side by side
import sys,cv2,numpy as np
P='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city-e5c4/'; o,n=sys.argv[1],int(sys.argv[2]); I=[]
for f in sys.argv[3:]:
    m=cv2.imread(P+'pic/'+f+'.jpg'); cv2.putText(m,f,(12,m.shape[0]-14),0,0.9,(255,255,255),2,cv2.LINE_AA); I.append(m)
h,w=I[0].shape[:2]; I+= [np.zeros_like(I[0])]*((-len(I))%n); R=[np.hstack(I[i:i+n]) for i in range(0,len(I),n)]; m=np.vstack(R); cv2.imwrite(P+o,m,[1,88]); print(m.shape)
