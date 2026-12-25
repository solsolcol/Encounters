# shim.py <dir P|D> <n> : (new only) the same window eight times, the eye turned a fiftieth of a degree a picture: does anything twinkle? and her mirror with the window in it; and how many compiled looks the page holds
import json,sys
d,n=sys.argv[1],int(sys.argv[2]); H=-1.5707963
lens=lambda nm,eye,yaw,pitch,fov: dict(film='mirror',t=1.0,lead=8,out=nm,lens=dict(eye=eye,yaw=yaw,pitch=pitch,fov=fov,hide=True))
S=[lens(f'shim-{i}',[6.0,1.6,-25.7],H+i*0.02*0.0174533,-0.10,60) for i in range(8)]
json.dump(dict(js="(() => { const m = ROOMS.r916.mirror, p = m.g.getWorldPosition(new THREE.Vector3()); return 'MIRROR ' + [p.x, p.y, p.z].map(v => v.toFixed(2)) + ' w ' + m.w + ' h ' + m.h + ' face ' + JSON.stringify(m.face) + ' | compiled looks ' + window.__enc.renderer.info.programs.length + ' geometries ' + window.__enc.renderer.info.memory.geometries + ' textures ' + window.__enc.renderer.info.memory.textures; })()",shots=S),open(f'/root/city/{d}/in/{n}.json','w'))
