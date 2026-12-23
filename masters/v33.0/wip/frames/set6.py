import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames'); from live import *
from PIL import Image; import numpy as np
base()
def m(n):
    a=np.asarray(Image.open(OUT+n+'.jpg').convert('RGB')).astype(float); return [int(v) for v in a[1380:1460,20:100].reshape(-1,3).mean(0)],[int(v) for v in a[1400:1440,640:740].reshape(-1,3).mean(0)]
print(ev("""const rc=new THREE.Raycaster(); rc.set(new THREE.Vector3(0.18,1,80.42),new THREE.Vector3(0,-1,0)); const vis=[]; scene.traverseVisible(o=>{ if(o.isMesh&&!o.isSkinnedMesh) vis.push(o); }); const h=rc.intersectObjects(vis,false)[0]; const mt=[].concat(h.object.material)[h.face&&h.face.materialIndex||0]; window.STN=mt; return JSON.stringify([h.object.name,mt.type,mt.roughness,mt.metalness,mt.envMapIntensity,!!mt.envMap,!!scene.environment,scene.environmentIntensity])"""))
for v in (0.45,0.2):
    ev("window.STN.envMapIntensity=%s; return 1"%v); pic('O',47.0,'O47env%d'%int(v*100)); print(v,m('O47env%d'%int(v*100)),flush=True)
ev("window.STN.envMapIntensity=1; return 1")
