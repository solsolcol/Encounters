# headq.py <lab> <who> <t,t,..>: where a person's head really is, where the film thinks it is, and the lens, at moments of the film in the lab
import sys; from hot import *
lab,who,ts=sys.argv[1],sys.argv[2],[float(q) for q in sys.argv[3].split(',')]
for t in ts:
    put(lab,"(()=>{ window.XOFF = 43 - %g; flLast = 0; return 'ok'; })()"%t,40); ask(lab,'xs',{'t':43.0,'out':'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/hq.jpg'},120)
    print(t, put(lab,"(()=>{ const P=cast['%s'], v=new THREE.Vector3(); P.head.updateWorldMatrix(true,false); P.head.getWorldPosition(v); const g=P.group.position, f=headAt('%s',-0.04)(), c=camera.getWorldPosition(new THREE.Vector3()), n=v.clone(); n.y+=0.08; n.project(camera); const r=(a)=>(a.toArray?a.toArray():Array.from(a)).map(q=>+q.toFixed(3)); return JSON.stringify({head:r(v),aim:r(f),grp:r(g),ry:+P.group.rotation.y.toFixed(2),cam:r(c),fov:+camera.fov.toFixed(1),ndc:[+n.x.toFixed(2),+n.y.toFixed(2)]}); })()"%(who,who),60)[:420])
