import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames'); from live import *
base()
CW=lambda p: "WORLD.cabWorld([%s]).toArray()"%','.join(map(str,p)) if False else "(()=>{ const v=WORLD.cabWorld([%s]); return [v.x,v.y,v.z]; })()"%','.join(map(str,p))
pic('O',34.5,'O34.5')
# (the cab moves with the clock: the place is asked for in the frame itself, so these are laid as functions)
def cab(t,name,e,l,f):
    set_('O',t); ev("window.VCAB={e:[%s],l:[%s],f:%s}; if(!window.F1E1){ window.F1E1=f1Eased; f1Eased=(t,k)=>{ if(window.VCAB){ const a=WORLD.cabWorld(window.VCAB.e), b=WORLD.cabWorld(window.VCAB.l); window.VIEW={e:[a.x,a.y,a.z],l:[b.x,b.y,b.z],f:window.VCAB.f}; } window.F1E1(t,k); }; } return 1"%(','.join(map(str,e)),','.join(map(str,l)),f))
    a=ask(LAB,'p1',{'t':t,'js2':"const c=E.renderer.domElement; const g=()=>new Promise(r=>requestAnimationFrame(()=>r(c.toDataURL('image/jpeg',0.92)))); await g(); await g(); return await g();"},200); m=re.search(r'data:image/jpeg;base64,([A-Za-z0-9+/=]+)',a)
    b=base64.b64decode(m.group(1)); open(OUT+name+'.jpg','wb').write(b); print(name,flush=True); ev("window.VCAB=null; window.VIEW=null; return 1")
cab(21.6,'O21.6',(0.145,1.275,0.245),(-0.40,1.2275,0.922),49.3)
cab(24.0,'O24',(-0.205,1.255,0.25),(0.40,1.245,0.90),49.5)
cab(28.0,'O28',(-0.155,1.255,0.30),(0.40,1.248,0.92),50.5)
cab(36.8,'O36.8',(-0.185,1.26,0.215),(0.39,1.246,0.91),49.5)
print('done')
