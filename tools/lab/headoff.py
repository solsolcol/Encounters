# headoff.py <lab> <A|B|C|D> <who> <moments>: how far the drawn head is from where the shots aim for it
import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from hot import *
lab,k,who,ms=sys.argv[1:5]
print(put(lab,"(()=>{ const T=endClock('%s',new Set([])); const X=FILMSAPI.end('%s',T,new Set([])); X.begin(F1.api,F1.s); window.HX={T,X}; return 'ok'; })()"%(k,k),120))
for q in ms.split(';'):
    r=put(lab,"(()=>{ const {T,X}=window.HX; const t=(%s); for (let i=8;i>=0;i--) X.frame(t-i*0.05); const P=cast['%s']; P.group.updateWorldMatrix(true,true); const v=new THREE.Vector3(); P.head.getWorldPosition(v); const a=headAt('%s',0)(), g=P.group.position, H=HEADM['%s'], ry=P.group.rotation.y; const f=[Math.sin(ry),Math.cos(ry)], r2=[Math.cos(ry),-Math.sin(ry)]; const d=[v.x-a[0],v.y+0.085-a[1],v.z-a[2]]; return JSON.stringify({t:+t.toFixed(1), take:P.cur||P.take||'', aside:+(d[0]*r2[0]+d[2]*r2[1]).toFixed(3), up:+d[1].toFixed(3), ahead:+(d[0]*f[0]+d[2]*f[1]).toFixed(3), H:H&&H.map(q=>+q.toFixed(3)), g:[+g.x.toFixed(2),+g.z.toFixed(2)], ry:+ry.toFixed(2)}); })()"%(q,who,who,who),120)
    print(q,r[:330])
