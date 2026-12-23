import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames'); from live import *
from PIL import Image; import numpy as np
base()
def m(n):
    a=np.asarray(Image.open(OUT+n+'.jpg').convert('RGB')).astype(float); return [int(v) for v in a[1380:1460,20:100].reshape(-1,3).mean(0)],[int(v) for v in a[1300:1340,560:640].reshape(-1,3).mean(0)]
print(ev("WORLD.RL.G.L.street=1; return 1"))
for g,v in (('street',0),('down',0),('cove',0),('sconce',0),('desk',0)):
    ev("window.G0=Object.assign({},WORLD.RL.G.L); WORLD.RL.G.L.%s=%s; return 1"%(g,v)); pic('O',47.0,'t'); print(g,'off',m('t')); ev("Object.assign(WORLD.RL.G.L,window.G0); return 1")
pic('O',47.0,'t'); print('as is',m('t'))
print(put(LAB,"""(()=>{ const rc=new THREE.Raycaster(), out=[]; camera.updateMatrixWorld(true); rc.setFromCamera(new THREE.Vector2(-0.85,-0.70),camera); const vis=[]; scene.traverseVisible(o=>{ if(o.isMesh&&!o.isSkinnedMesh) vis.push(o); }); return JSON.stringify(rc.intersectObjects(vis,false).slice(0,7).map(q=>[q.distance.toFixed(2),(q.object.name||(q.object.parent&&('in '+q.object.parent.name))||'?').slice(0,40),q.object.material.type,q.object.material.color?q.object.material.color.getHexString():'',q.object.material.transparent?q.object.material.opacity:1,q.point.x.toFixed(2)+','+q.point.z.toFixed(2)])); })()""",60)[:1500])
