# sway.py <walk.json> ...: how far and how fast what is laid moves the picture, in hundredths of its height (a phone's own 1688 pixels beside it): the slow placing left out. Read beside the finale's own hand (knock 1.6, open 1.0), which a viewer feels and does not see
import json,math,sys
for fn in sys.argv[1:]:
  D=json.load(open(fn)); dt=D['ms']/1000
  for f,X in D['films'].items():
    A=[]; last=None; V=[]; 
    for r in X['rows']:
      L=r[5]
      if not L or not r[3] or L[9]: last=None; continue
      b,d,th=r[2],r[3],math.tan(math.radians(r[1])/2); ya=math.atan2(d[8],d[10])-math.atan2(b[8],b[10]); pa=math.asin(-d[9])-math.asin(-b[9]); ya=(ya+math.pi)%(2*math.pi)-math.pi; pl=L[8] or [0,0]
      x=(ya+pl[0])/(2*th)*100; y=(pa-pl[1])/(2*th)*100; A.append((x,y))
      if last and last[0]==L[0]: V.append(math.hypot(x-last[1],y-last[2])/dt)
      last=(L[0],x,y)
    if len(A)<30: continue
    n=len(A); mx=sum(a[0] for a in A)/n; my=sum(a[1] for a in A)/n; V.sort()
    print('%-6s %-7s aside rms %.2f  up rms %.2f  most %.2f (= %d px)   pace: half the time under %.2f a second, 95 %% under %.2f'%(D['ch'],f,(sum((a[0]-mx)**2 for a in A)/n)**.5,(sum((a[1]-my)**2 for a in A)/n)**.5,max(math.hypot(a[0]-mx,a[1]-my) for a in A),round(max(math.hypot(a[0]-mx,a[1]-my) for a in A)*16.88),V[len(V)//2],V[int(len(V)*.95)]))
