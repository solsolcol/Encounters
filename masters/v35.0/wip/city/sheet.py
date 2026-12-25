# sheet.py <out> <screen> <tag> <names...> : an INDEX of moments (never a judgement): four a row, 480 wide
import sys,cv2,numpy as np
H='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/pic/'
o,s,t=sys.argv[1:4]; P=[]; W=470 if s=='D' else 230
for n in sys.argv[4:]:
    m=cv2.imread(H+f'{s}-{t}-{n}.jpg'); m=cv2.resize(m,(W,int(m.shape[0]*W/m.shape[1])),interpolation=cv2.INTER_AREA); cv2.putText(m,n,(6,18),0,.5,(255,255,255),1,cv2.LINE_AA); P.append(m)
k=4 if s=='D' else 8
while len(P)%k: P.append(np.zeros_like(P[0]))
cv2.imwrite(o,np.vstack([np.hstack(P[i:i+k]) for i in range(0,len(P),k)]),[1,90])
