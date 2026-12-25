# skinpairs.py: in the judge's own sheets, the same faces today and with mine: median hue, saturation and lightness of the skin in each of the eight pictures
import sys,json,cv2,numpy as np; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/run'); from skin import hsv
N='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/'; D=sys.argv[1]; K=json.load(open(N+D+'.key.json'))
for q in sys.argv[2:]:
    A={}
    for s in 'XY':
        im=cv2.imread(N+D+'/'+q+'/'+s+'.jpg')[...,::-1]/255.0; top=44 if im.shape[0]>1500 else 40; H=im.shape[0]-top; W=im.shape[1]; cols=4 if K[q]['moment'].split(':')[1]=='phone' else 4; rows=2; w,h=W/cols,H/rows; r=[]
        for i in range(8):
            c=im[int(top+(i//cols)*h)+4:int(top+(i//cols+1)*h)-4,int((i%cols)*w)+4:int((i%cols+1)*w)-4]; hh,ss,vv=hsv(c); m=(hh>6)&(hh<34)&(ss>0.2)&(ss<0.68)&(vv>0.38); m=cv2.erode(m.astype(np.uint8),np.ones((5,5),np.uint8)); n,lab,st,ct=cv2.connectedComponentsWithStats(m); 
            if n<2: r.append(None); continue
            # the face: the largest patch in the upper two thirds that is about as tall as wide
            b=max(range(1,n),key=lambda j: st[j,4]*(1 if ct[j,1]<0.7*c.shape[0] and 0.4<st[j,2]/max(1,st[j,3])<2.2 else 0.05)); g=lab==b; r.append((np.median(hh[g]),np.median(ss[g]),np.median(vv[g]),int(st[b,4]),[int(v) for v in ct[b]]))
        A['today' if K[q][s]=='before' else 'mine']=r
    print(q,K[q]['moment'])
    for i in range(8):
        a,b=A['today'][i],A['mine'][i]
        if a and b: print('   %d  hue %5.1f -> %5.1f (%+.1f)  sat %.3f -> %.3f (%+.3f)  light %.2f -> %.2f  | %d %d %s %s'%(i+1,a[0],b[0],b[0]-a[0],a[1],b[1],b[1]-a[1],a[2],b[2],a[3],b[3],a[4],b[4]))
