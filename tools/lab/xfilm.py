# xfilm.py <lab> <prefix> <film expr (T defined by it)> <moments: name=js expression of T, ...>: another film of the chapter played in an open lab: its pictures at moments of its own clock
import sys,json; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from hot import *
lab,pre,expr,ms=sys.argv[1:5]; S=__import__('os').environ['LABHOME']+'/'
for i in range(30):
    r=put(lab,'1+1',60)
    if '2' in r: break
print(put(lab,"(()=>{ yaw.position.set(WORLD_AT.spawn.x, EYE, WORLD_AT.spawn.z); yaw.rotation.y = WORLD_AT.spawn.ry; pitch.rotation.x = 0; yaw.updateMatrixWorld(true); const C = window.X0 || (window.X0 = F1.curFilm); const R = (%s); window.XF = R.X; window.XT = R.T; window.XOFF = 30; C.frame = (t) => R.X.frame(t - window.XOFF); C.begin = R.X.begin; filmLightSet(null); cabPeople(null); WORLD.cabAt(null); flLast = 0; R.X.begin(F1.api, F1.s); return JSON.stringify(Object.fromEntries(Object.entries(R.T).map(([k,v])=>[k,typeof v==='number'?+v.toFixed(2):v]))); })()"%expr,90)[:900],flush=True)
k=0
for q in ms.split(';'):
    n,e=q.split('=',1); k+=1; t=43.0+0.4*(k%2)     # (the opening's own captions and its fade to black never lie over another film's picture: the lab's clock stays at 43 s, the film's moment set by the offset)
    r=put(lab,"(()=>{ const T = window.XT; const m = (%s); window.XOFF = %g - m; flLast = 0; return String(m); })()"%(e,t),40)
    m=re.search(r'"(?:\\")?(-?[\d.]+)',r)
    if not m: print(n,r[:200],flush=True); continue
    r=ask(lab,'xs',{'t':t,'out':S+'lab/%s/pic/%s%s.jpg'%(lab,pre,n)},100); print(n,round(float(m.group(1)),2),r[:120],flush=True)
