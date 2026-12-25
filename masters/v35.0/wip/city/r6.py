# r5.py <P|D> <tag> : the finals of round two: every place the judge named, the wide views, and what must not change
import json,sys
d,tag=sys.argv[1:3]; H=-1.5707963
lens=lambda n,eye,yaw,pitch,fov: dict(film='mirror',t=1.0,lead=20,out=f'{tag}-{n}',lens=dict(eye=eye,yaw=yaw,pitch=pitch,fov=fov,hide=True)); film=lambda f,t: dict(film=f,t=t,out=f'{tag}-{f}-{t}')
A=[film('knock',18),film('mirror',3.6),film('endA',58),film('endA',61),film('knock',9),film('mirror',25),film('endA',123.5),film('endD',127),film('mirrorB',28.5),film('endC',15.5),film('endB',118),film('endD',71),lens('bed',[4.45,1.22,-27.05],H-0.42,-0.05,72),lens('glass',[7.30,1.62,-25.2],H-0.10,-0.17,72),lens('w914',[6.0,1.6,-25.7],H,-0.10,60),lens('raised',[5.0,2.25,-29.7],H-0.05,-0.30,50),lens('r1203',[-6.3,1.6,-84.7],-H,-0.08,72),film('open',22),film('open',92),film('endC',146),film('bridge',20)]
json.dump(dict(shots=A),open(f'/root/city/{d}/in/1.json','w')); json.dump(dict(js="JSON.stringify(ABOVE55.mid, (k, v) => k === 'g' ? undefined : v)"),open(f'/root/city/{d}/in/2.json','w')); print(len(A))
