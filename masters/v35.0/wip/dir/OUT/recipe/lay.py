# lay.py: a lens tried on paper. python3 lay.py <pos.json> <moment> <ex,ey,ez> <ax,ay,az> <fov> [phone|desk]: where every head falls (percent of the width and of the picture between the bars), how tall a face is (percent), how far, and which way each faces as the lens sees it (0 straight at us, 90 profile to the picture's right, -90 left, 180 back)
import sys,json,math
F,mo,e,a,fov,sc=(sys.argv[1:]+['phone'])[:6]; D=json.loads(open(F).read().split('DONE')[0]); P=D[mo]; e=[float(q) for q in e.split(',')]; a=[float(q) for q in a.split(',')]; fov=float(fov)
W,H=(780,1688) if sc=='phone' else (1920,1080); BAR=0.1066 if sc=='phone' else 0.1105; asp=W/H; f=[a[i]-e[i] for i in range(3)]; n=math.sqrt(sum(q*q for q in f)); f=[q/n for q in f]; r=[-f[2],0,f[0]]; k=math.hypot(r[0],r[2]); r=[r[0]/k,0,r[2]/k]; u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]]; th=math.tan(math.radians(fov)/2); R=[]
for w,q in P.items():
    if w=='t': continue
    d=[q[i]-e[i] for i in range(3)]; z=sum(d[i]*f[i] for i in range(3)); 
    if z<0.1: continue
    x=sum(d[i]*r[i] for i in range(3))/z/th/asp; y=sum(d[i]*u[i] for i in range(3))/z/th; X=50+50*x; Y=50-50*y; Y=(Y/100-BAR)/(1-2*BAR)*100; s=0.22/z/th/2/(1-2*BAR)*100; hd=q[4] if q[4] is not None else q[3]; to=math.degrees(math.atan2(-d[0],-d[2])); fa=(hd-to+180)%360-180; R.append((z,w,X,Y,s,-fa,q[3]))
for z,w,X,Y,s,fa,b in sorted(R): print('%-8s x %4.0f y %4.0f face %4.1f%% %5.2f m faces %4.0f'%(w,X,Y,s,z,fa),'' if 0<X<100 else '(out)')
