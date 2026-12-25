# v.py <dir> <tag> <which> : the street by day, near: the judge's moments (film) and close looks (near)
import json,sys,math
d,tag,which=sys.argv[1:4]
film=lambda f,t: dict(film=f,t=t,out=f'{tag}-{f}-{t}')
def at(n,f,t,eye,look,fov):
    dx,dy,dz=[look[i]-eye[i] for i in range(3)]; return dict(film=f,t=t,out=f'{tag}-{n}',lens=dict(eye=eye,yaw=math.atan2(-dx,-dz),pitch=math.atan2(dy,math.hypot(dx,dz)),fov=fov,hide=True))
J=[film('endC',t) for t in (147.5,150,152.5,155)]+[film('endD',t) for t in (176.5,181.5,184)]
T=184
N=[at('taxi','endD',T,[-6,1.25,106.2],[-6,0.75,111.7],50), at('taxi34','endD',T,[-11.5,1.4,108.2],[-6.5,0.75,111.7],38), at('bus','endD',T,[14,1.7,97.5],[14,1.3,107.7],62), at('busfront','endD',T,[2.5,1.7,104.6],[9.5,1.6,107.7],46),
   at('red','endD',T,[-30,1.25,102.2],[-30,0.75,107.7],50), at('tuk','endD',T,[-71,1.3,108.2],[-71,0.85,111.7],46), at('tuk34','endD',T,[-75,1.45,109.0],[-71.4,0.85,111.7],36), at('tukhands','endD',T,[-73.2,1.62,110.4],[-71.55,1.15,111.7],40), at('lampnear','endD',T,[-9.6,1.05,109.6],[-8.2,0.7,111.2],40), at('busside','endD',T,[7.5,1.9,100.5],[6.2,1.8,107.7],50), at('rider','endD',T,[36,1.2,109.5],[36,0.8,113.3],40),
   at('meters','endD',T,[-9.6,1.65,84.1],[-12,1.72,85.05],58), at('pipe','endD',T,[-8.6,1.3,86.6],[-12,0.5,89.0],50), at('trolley','endD',T,[-1.5,0.95,86.2],[-2.9,0.75,84.3],52), at('cross','endD',T,[-1.5,2.0,108.5],[-6.0,4.4,117.0],40),
   at('lamp','endC',150,[1.0,1.55,77.0],[-5.7,3.2,78.8],40), at('table','endD',T,[-9.1,1.32,81.25],[-9.1,0.75,81.75],58), at('table2','endD',T,[-8.55,1.05,81.35],[-9.2,0.75,81.75],52), at('wash','endD',T,[-9.1,1.6,96.0],[-15.5,9.0,117.0],30), at('sign','endC',150,[3.1,1.5,77.4],[-27.0,6.2,116.8],9)]
S=J if which=='film' else N if which=='near' else J+N
json.dump(dict(shots=S),open(f'/root/city/{d}/in/1.json','w')); print(len(S))
