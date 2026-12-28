# facelum.py <board> <film> [desk|phone] : how light every face is that a picture holds. Skin found by the plan's own places: at each named head in the plan's rows (start -> panel 1, end -> panel 3) a patch of a third of the face's height is read: its middle luminance of 255, and which head is the brightest
import sys,re,cv2,numpy as np,glob,os
S='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/'
b,film=sys.argv[1:3]; plan={'fence':'fence','turn':'turn','A':'endA','B':'endB','C':'endC','D':'endD','opening':'intro'}[film]
t=open(S+'plan/%s.txt'%plan).read(); parts=re.split(r'\n(?=\d+\. )','\n'+t)
seen={'desk':{}, 'phone':{}}
files={sc:sorted(glob.glob(S+'%s/%s/%s/*.jpg'%(b,film,sc))) for sc in ('desk','phone')}
idx={'desk':0,'phone':0}; rows=[]
for p in parts:
    m=re.match(r'\s*(\d+)\. ([\d.]+) to ([\d.]+) s · (.*)',p)
    if not m: continue
    n=int(m.group(1)); L=p.split('\n')
    for sc in ('phone','desk'):
        if not re.search(r'^\s+%s '%sc,p,re.M): continue
        idx[sc]+=1; k=idx[sc]; cur=None
        for i,l in enumerate(L):
            q=re.match(r'\s+(phone|desk)\s+(end )?\s*lens',l)
            if not q or q.group(1)!=sc: continue
            f=[x for x in files[sc] if os.path.basename(x).startswith('%02d-'%k) and x.endswith('-%d.jpg'%(3 if q.group(2) else 1))]
            if not f or i+1>=len(L): continue
            im=cv2.imread(f[0]); H,W=im.shape[:2]
            if sc=='desk': y0,y1=80,640
            else: y0,y1=186,1502
            g=im[y0:y1].astype(np.float32); Y=0.114*g[...,0]+0.587*g[...,1]+0.299*g[...,2]; h,w=Y.shape; out=[]
            for q2 in L[i+1].split(' · '):
                r=re.match(r'\s*(\w+) ([\d.]+) at ([-\d.]+),([-\d.]+) ([\d.]+) m turned (\d+)',q2)
                if not r: continue
                nm,sz,x,y,d,turn=r.group(1),float(r.group(2)),float(r.group(3)),float(r.group(4)),float(r.group(5)),int(r.group(6))
                if abs(x)>0.95 or abs(y)>0.95 or turn>75: continue
                cx,cy=(x+1)/2*w,(1-y)/2*h; R=max(3,sz*h*0.16); A=Y[int(max(0,cy-R*0.2)):int(cy+R*1.6),int(max(0,cx-R)):int(cx+R)]
                if A.size<20: continue
                out.append((nm,int(np.percentile(A,60)),sz))
            rows.append((n,sc,'end' if q.group(2) else 'beg',out))
for r in rows:
    if r[3]: print('%2d %-5s %s  %s'%(r[0],r[1],r[2],'  '.join('%s %d'%(a,b) for a,b,c in sorted(r[3],key=lambda q:-q[2])[:6])))
