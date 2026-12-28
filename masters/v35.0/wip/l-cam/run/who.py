# who.py <walk> <w/h> <film> <t0> <t1> [step]: every head in the picture: how far across (−1 left side, 1 right), its half width, how far off, its size, its face's turn from the lens; and the lens
import sys,json,math
A=json.load(open(sys.argv[1])); asp=float(sys.argv[2]); k,t0,t1=sys.argv[3],float(sys.argv[4]),float(sys.argv[5]); st=float(sys.argv[6]) if len(sys.argv)>6 else 0.5; last=-9
for r in A['films'][k]['rows']:
    if not t0<=r[0]<=t1 or r[0]-last<st: continue
    last=r[0]; m=r[3] or r[2]; th=math.tan(r[1]*math.pi/360); tw=th*asp; out=[]
    for q in (r[5][10] if r[5] and len(r[5])>10 else []):
        d=[q[1]-m[12],q[2]-m[13],q[3]-m[14]]; z=-(d[0]*m[8]+d[1]*m[9]+d[2]*m[10])
        if z<0.25: continue
        x=(d[0]*m[0]+d[1]*m[1]+d[2]*m[2])/z/tw; h=0.105*q[4]/z/tw
        if abs(x)-h>1.05: continue
        out.append('%d x %.2f±%.2f z %.2f size %.2f turn %.0f'%(q[0],x,h,z,0.19*q[4]/(2*z*th*0.78),math.degrees(math.acos(max(-1,min(1,q[5]*m[8]+q[6]*m[9]+q[7]*m[10]))))))
    print('%6.2f fov %.0f at %.2f %.2f %.2f | '%(r[0],r[1],m[12],m[13],m[14])+' | '.join(out))
