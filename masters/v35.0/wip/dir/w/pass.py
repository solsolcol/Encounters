# pass.py <tracks file> <t0> <t1> phone|desk ex0,ey0,ez0 ex1,ey1,ez1 ax0,ay0,az0 ax1,ay1,az1 fov0 fov1 [starts ends]: a lens that moves and looks (eased), who stands where in its picture (-1..1 the side edges, .75 the bars) and how near each comes
import sys,re,math
f,t0,t1,k=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),sys.argv[4]; V=[[float(q) for q in a.split(',')] for a in sys.argv[5:9]]; F=[float(q) for q in sys.argv[9:11]]; E=[float(q) for q in sys.argv[11:13]] or [0,t1-t0]
A=.462 if k=='phone' else 1.778
smo=lambda u:(lambda x:x*x*(3-2*x))(max(0,min(1,u)))
for L in open(f):
    m=re.match(r'([\d.]+) \| (.*)',L)
    if not m: continue
    t=float(m[1]); 
    if t<t0-.1 or t>t1+.1: continue
    u=smo((t-t0-E[0])/(E[1]-E[0])); lp=lambda a,b:[x+(y-x)*u for x,y in zip(a,b)]; e=lp(V[0],V[1]); a=lp(V[2],V[3]); fov=F[0]+(F[1]-F[0])*u
    d=[a[i]-e[i] for i in range(3)]; yaw=math.atan2(d[0],d[2]); pit=math.atan2(d[1],math.hypot(d[0],d[2])); th=math.tan(math.radians(fov/2)); r=[]
    P=re.findall(r'(\w+) ~?(-?[\d.]+),(-?[\d.]+)/([\d.]+)',m[2]); lens=re.search(r'LENS (-?[\d.]+),([\d.]+),(-?[\d.]+)',m[2]); P=[(n,float(x),float(z),float(y)+.1) for n,x,z,y in P if n!='zavier']+[('ZAVIER',float(lens[1]),float(lens[3]),1.62)]
    for n,x,z,y in P:
        X,Y,Z=x-e[0],y-e[1],z-e[2]; fw=X*math.sin(yaw)+Z*math.cos(yaw); rt=-(X*math.cos(yaw)-Z*math.sin(yaw)); D=math.hypot(X,Z)
        f2=fw*math.cos(pit)+Y*math.sin(pit); up=Y*math.cos(pit)-fw*math.sin(pit)
        if f2<=0.05: r.append((D,'%s behind %.1f'%(n[:4],D))); continue
        nx=rt/f2/(th*A); ny=up/f2/th
        w=.25/f2/(th*A)
        r.append((D,'%s %.2f(%.2f),%.2f %.1fm%s'%(n[:4],nx,w,ny,D,' CUT' if abs(nx)-w<1<abs(nx)+w else ' out' if abs(nx)-w>=1 else '')))
    r.sort(); print('%.1f fov %.0f'%(t,fov),' · '.join(q[1] for q in r if ' out' not in q[1] and 'behind' not in q[1]),'| nearest %s'%r[0][1][:14])
