# bsheet.py <ask> <film> <phone|desk> <from> <to> <out.jpg> [width of one]: the storyboard's pictures of an ask, laid in order, three a shot, without their bars
import cv2,numpy as np,glob,sys,re,os
ask,film,pg,a,b,out=sys.argv[1:7]; W=int(sys.argv[7]) if len(sys.argv)>7 else (330 if pg=='phone' else 860); P={}
for f in glob.glob('/tmp/enc-farm/%s/files/*%s_%s_*/**/%s/*.jpg'%(ask,film,pg,pg),recursive=True)+glob.glob('/tmp/enc-farm/%s/files/*%s_%s_*/**/*.jpg'%(ask,film,pg),recursive=True):
    m=re.match(r'0*(\d+)-(.+)-(\d)\.jpg$',os.path.basename(f))
    if m: P[(int(m[1]),int(m[3]))]=(f,m[2])
rows=[]; per=6 if pg=='phone' else 3
L=[k for k in sorted(P) if int(a)<=k[0]<=int(b)]
for i in range(0,len(L),per):
    r=[]
    for k in L[i:i+per]:
        m=cv2.imread(P[k][0]); h=m.shape[0]; m=m[int(h*.108):int(h*.892)]; m=cv2.resize(m,(W,int(m.shape[0]*W/m.shape[1])),interpolation=cv2.INTER_AREA); t='%d.%d'%k; cv2.putText(m,t,(8,28),0,.85,(0,0,0),5); cv2.putText(m,t,(8,28),0,.85,(255,255,255),2); r.append(m)
    while len(r)<per: r.append(np.zeros_like(r[0]))
    rows.append(np.hstack(r))
cv2.imwrite(out,np.vstack(rows),[1,88]); print(len(L),'pictures',np.vstack(rows).shape)
