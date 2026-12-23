# pos.py <film> <t> ...: where the lens, and everyone's head and feet are (room coordinates e, n in room 916; world x, z)
import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames'); from lp import *
a=sys.argv[1:]; base()
for i in range(0,len(a),2):
    k,t=a[i],float(a[i+1])
    r=put(LAB,"""(()=>{ window.FRMF=window.FRMF||{}; const X= '%s'==='O' ? {frame:window.X0f} : (FRMF['%s']||(FRMF['%s']=(%s)())); X.frame(%s); camera.updateMatrixWorld(true); const V=THREE.Vector3, e=camera.getWorldPosition(new V()), d=camera.getWorldDirection(new V()); const out={shot:F1.shot,eye:[e.x-1.07,e.y,-27.86-e.z].map(v=>+v.toFixed(2)),eyeW:[e.x,e.y,e.z].map(v=>+v.toFixed(2)),dir:[d.x,d.y,d.z].map(v=>+v.toFixed(3)),fov:+camera.fov.toFixed(1)}; for(const n of ['cheryl','zavier','clerk']){ const P=cast[n]; if(!P||!P.ready||!P.group.visible||P.hidden) continue; P.head.updateWorldMatrix(true,false); const h=P.head.getWorldPosition(new V()), g=P.group.position; out[n]={head:[h.x,h.y,h.z].map(v=>+v.toFixed(2)),en:[h.x-1.07,-27.86-h.z].map(v=>+v.toFixed(2)),feet:[g.x,g.z].map(v=>+v.toFixed(2)),ry:+P.group.rotation.y.toFixed(2)}; } return JSON.stringify(out); })()"""%(k,k,k,mk(k) if k!='O' else "()=>null",t),60)
    print(k,t,r[:1200].replace('\\"',''))
