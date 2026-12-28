# mont.py <chapter> <film,film,...> <out.jpg> [phone scale] [desk scale] : H-BASE's sheets of a chapter's films laid smaller, phone over desktop, a film under a film: an index for reading, never a judgement of a detail
import cv2,sys,glob,os,numpy as np
B=os.path.dirname(os.path.abspath(__file__))+'/../h-base/'+sys.argv[1]+'/'; ps=float(sys.argv[4]) if len(sys.argv)>4 else .36; ds=float(sys.argv[5]) if len(sys.argv)>5 else .36; rows=[]
def trim(m):      # the empty foot and right of a sheet cut away
    g=(np.abs(m.astype(int)-24).max(axis=2)>10); r=np.where(g.any(axis=1))[0]; c=np.where(g.any(axis=0))[0]; return m[:r[-1]+4,:c[-1]+4]
for f in sys.argv[2].split(','):
    for v,s in (('phone',ps),('desk',ds)):
        for p in sorted(glob.glob(B+f+'-'+v+'-*.jpg')):
            m=cv2.imread(p); 
            if m is None: continue
            m=trim(m); rows.append(cv2.resize(m,None,fx=s,fy=s,interpolation=cv2.INTER_AREA))
W=max(r.shape[1] for r in rows); out=np.vstack([np.hstack([r,np.full((r.shape[0],W-r.shape[1],3),24,np.uint8)]) for r in rows]); cv2.imwrite(sys.argv[3],out,[1,86]); print(out.shape)
