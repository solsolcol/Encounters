import cv2,numpy as np,json,sys
# face3.py <out> <film> <t> <who> <phone|desk> [<dirs>...] : one face, eyes to chin, out of several takes, side by side at 520 wide
O,F,t,n,s=sys.argv[1:6]; D=sys.argv[6:] or ['in2/d1/p-','in1/c1/q-','in2/d1/q-']; NM={'opening':'open','fence':'fence','ending_A':'endA','ending_B':'endB','ending_C':'endC','ending_D':'endD'}
J=json.load(open('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/who9-%s.json'%s)); R=J[NM[F]]['R']; v=min(R,key=lambda r:abs(r[0]-float(t)))[1][n]; f='%s-%06.2f.jpg'%(F,float(t)); L=[]
for d in D:
    a=cv2.imread(d+s+'/'+f); H,W=a.shape[:2]; x,y,h=v[0]*W,v[1]*H,v[2]*H; y0,y1,x0,x1=[max(0,int(k)) for k in (y-0.22*h,y+0.50*h,x-0.42*h,x+0.42*h)]; c=a[y0:y1,x0:x1]; k=520/c.shape[1]; L.append(cv2.resize(c,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC))
cv2.imwrite(O,np.hstack(L)); print(O,np.hstack(L).shape,'head',int(h))
