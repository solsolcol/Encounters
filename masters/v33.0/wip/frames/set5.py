import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames'); from live import *
from PIL import Image; import numpy as np
base(); set_('O',47.0)
print(ev("const o=[]; scene.traverse(l=>{ if(l.isLight&&l.visible&&l.intensity>0){ const p=l.getWorldPosition(new THREE.Vector3()); let vis=true; for(let q=l;q;q=q.parent) if(!q.visible) vis=false; o.push([l.type,l.name,p.toArray().map(v=>+v.toFixed(1)).join(','),+l.intensity.toFixed(2),l.color.getHexString(),l.distance||0,l.angle?+l.angle.toFixed(2):0,vis]); } }); return JSON.stringify(o)")[:2500].replace('\\"',"'"))
