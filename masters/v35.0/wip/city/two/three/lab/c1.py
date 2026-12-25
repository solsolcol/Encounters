# c1.py <dir> <P|D> : piece three's places: the walk in, the taxi, the stallholder, the woman at the cart, the pole; free lenses close to each
import json,sys,math
d,scr=sys.argv[1:3]; film=lambda f,t: dict(film=f,t=t,out=f'{scr}-{f}-{t}')
def at(n,f,t,eye,look,fov,hide=False):
    dx,dy,dz=[look[i]-eye[i] for i in range(3)]; return dict(film=f,t=t,out=f'{scr}-{n}',lens=dict(eye=eye,yaw=math.atan2(-dx,-dz),pitch=math.atan2(dy,math.hypot(dx,dz)),fov=fov,hide=hide))
soles=open('/root/city/three/lab/soles.js').read()
Q=[dict(shots=[film('open',t) for t in ((3,5) if scr=='P' else (5,40,44))])]
if scr=='D':
    Q+=[dict(js=soles)]+[x for t in (43.4,43.7,44.3,44.7) for x in (dict(shots=[film('open',t)]),dict(js=soles))]
    Q+=[dict(shots=[at('ramp','open',44,[1.6,1.0,86.6],[0,0.1,83.6],50),at('ramp2','open',42.6,[-1.7,0.9,81.2],[0.1,0.2,84.6],56),at('man','open',5,[-112.2,1.5,94.6],[-109.6,1.0,92.4],46),at('mancam','open',5,[-115.2,1.35,94.0],[-109.65,1.1,92.4],30),at('girl','open',25,[-44.6,1.2,92.0],[-47.55,1.05,92.46],46),at('pole','open',25,[-41.5,1.7,95.5],[-49.7,6.6,92.4],46),at('pole2','open',25,[-49.7,2.0,99.5],[-49.7,6.6,92.4],52)])]
for i,j in enumerate(Q): json.dump(j,open(f'/root/city/{d}/in/{i+1}.json','w'))
print(len(Q))
