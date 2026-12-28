# see.py <set> <lens x,y,z> <aim x,y,z> <vfov desk> <vfov phone>: who stands where in a picture (degrees right of the middle, metres, how high the head sits: share of the height), on both screens
import sys,math,json
SETS={'ring':{'benny':(-2.11,96.87,1.41,75),'rose':(-1.9,97.72,1.27,130),'lily':(1.49,96.71,1.25,265),'ryan':(2.34,96.58,1.45,168),'jason':(.68,100.89,1.42,205),'meiling':(-.12,100.75,1.36,140),'desmond':(1.1,98.9,1.45,262),'ravi':(-1.93,99.97,1.42,165),'mala':(-2.38,99.27,1.31,90),'zavier':(.2,94.1,1.52,0)},
'fence':{'jason':(-1.69,-174.17,1.42,-47),'rose':(-.54,-172.23,1.27,-64),'benny':(.24,-172.63,1.41,-87),'meiling':(-2.19,-173.45,1.36,-76),'lily':(.59,-170.56,1.25,-72),'desmond':(-2.17,-171.37,1.45,-71),'ryan':(1.36,-170.15,1.45,-22),'ravi':(2.17,-172.1,1.42,-68),'mala':(2.57,-171.37,1.31,-97),'zavier':(-3.39,-174.18,1.52,0)},
'vill':{'lily':(-.8,82.4,1.25,172),'ryan':(-1.55,82.8,1.45,158),'rose':(.65,82.5,1.27,180),'benny':(1.2,83.15,1.41,202),'jason':(-.35,84.6,1.42,170),'meiling':(.45,84.85,1.36,188),'desmond':(-2.1,84.4,1.45,157),'ravi':(1.7,84.75,1.42,188),'mala':(2.3,84.2,1.31,210),'zavier':(.18,79.0,1.52,0)},
'turn':{'desmond':(11.01,-8.11,1.45,178),'jason':(11.9,-7.76,1.42,178),'ravi':(10.88,-6.47,1.42,176),'benny':(11.77,-6.68,1.41,176),'mala':(10.89,-4.83,1.31,175),'meiling':(11.87,-5.05,1.36,175),'rose':(10.54,-3.39,1.27,174),'lily':(11.51,-3.05,1.25,174),'ryan':(11.1,-19.5,1.45,212),'zavier':(11.78,-10.58,1.52,180)}}
def see(st,L,A,vd,vp,show=True):
    P=SETS[st]; f=[A[0]-L[0],A[2]-L[2]]; h=math.hypot(*f); f=[f[0]/h,f[1]/h]; r=(-f[1],f[0]); pit=math.degrees(math.atan2(A[1]-L[1],h)); out=[]
    hd=math.degrees(2*math.atan(math.tan(math.radians(vd/2))*16/9)); hp=math.degrees(2*math.atan(math.tan(math.radians(vp/2))*390/844))
    print('lens %s aim %s · desk %.0f x %.0f, phone %.0f x %.0f'%(L,A,vd,hd,vp,hp))
    for n,(x,z,y,ry) in P.items():
        dx,dz=x-L[0],z-L[2]; al=dx*f[0]+dz*f[1]; la=dx*r[0]+dz*r[1]
        if al<0.25: continue
        a=math.degrees(math.atan2(la,al)); el=math.degrees(math.atan2(y+0.09-L[1],al))-pit; turned=(math.degrees(math.atan2(L[0]-x,L[2]-z))-ry+180)%360-180
        q=lambda v,hh:(math.tan(math.radians(a))/math.tan(math.radians(hh/2)), 0.5-0.5*math.tan(math.radians(el))/math.tan(math.radians(v/2)), 0.115/(2*al*math.tan(math.radians(v/2))))
        d=q(vd,hd); p=q(vp,hp); ind='D' if abs(d[0])<1.05 else ' '; inp='P' if abs(p[0])<1.1 else ' '
        if ind!=' ' or inp!=' ': out.append((al,'  %-8s %5.2f m %6.1f° turned %4.0f | desk x %5.2f y %.2f size %.3f %s| phone x %5.2f y %.2f size %.3f %s'%(n,al,a,turned,d[0],d[1],d[2],ind,p[0],p[1],p[2],inp)))
    for _,t in sorted(out): print(t)
if __name__=='__main__':
    v=[float(q) for q in ' '.join(sys.argv[2:]).replace(',',' ').split()]; see(sys.argv[1],v[0:3],v[3:6],v[6],v[7])
