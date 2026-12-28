import re,math,itertools
f='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/w/A7.txt'; TR=[]
for L in open(f):
    m=re.match(r'([\d.]+) \| (.*)',L)
    if m:
        P={n:(float(x),float(z)) for n,x,z in re.findall(r'(\w+) ~?(-?[\d.]+),(-?[\d.]+)/',m[2])}; l=re.search(r'LENS (-?[\d.]+),([\d.]+),(-?[\d.]+)',m[2]); P['zavier']=(float(l[1]),float(l[3])); TR.append((float(m[1]),P))
smo=lambda u:(lambda x:x*x*(3-2*x))(max(0,min(1,u)))
best=[]
for ez in (4.2,4.6,5.0,5.4):
  for ex in (11.75,11.9):
    for ax1 in (9.6,9.9,10.2,10.5):
      for az1 in (0.8,1.4,2.0,2.6):
        for st in (1.0,2.0,3.0):
          for en in (8.6,9.4,10.4,11.6):
            for f1 in (50,54):
              c=0
              for t,P in TR:
                if t<26: continue
                u=smo((t-22.38-st)/(en-st)); ax=11.2+(ax1-11.2)*u; az=-4+(az1+4)*u; fo=40+(f1-40)*u; yaw=math.atan2(ax-ex,az-ez); th=math.tan(math.radians(fo/2))*.462
                nx=[]
                for n in ('ryan','zavier'):
                  X,Z=P[n][0]-ex,P[n][1]-ez; fw=X*math.sin(yaw)+Z*math.cos(yaw); rt=-(X*math.cos(yaw)-Z*math.sin(yaw)); nx.append(rt/fw/th)
                mid=sum(nx)/2; c+=(mid*mid)*(1 if t<28 else 3)+max(0,max(abs(q) for q in nx)-.62)**2*8
              best.append((c,ez,ex,ax1,az1,st,en,f1))
best.sort(); [print(b) for b in best[:8]]
