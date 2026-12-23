# pic.py: a film's moment in my own lab, from its own lens or any other, its picture read from the canvas in the frame it is drawn (no page screenshot: those time out when the machine is busy)
import sys,json,re,base64,time; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames'); from frm import *
S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/'
MK['K']="()=>{ yaw.position.set(2.3, EYE, -24.4); yaw.rotation.y = 3.1; pitch.rotation.x = 0; yaw.updateMatrixWorld(true); const T=knockClock(new Set(), FILMSAPI.films.knockLead()); return FILMSAPI.films.knock(T); }"
n_=[0]
def view0():
    return put('frames',"""(()=>{ if(!window.F1E0){ window.F1E0=f1Eased; f1Eased=(t,keys)=>{ window.F1E0(t,keys); const V=window.VIEW; if(!V) return; const e=new THREE.Vector3(...V.e), l=new THREE.Vector3(...V.l), d=l.clone().sub(e); yaw.position.copy(e); yaw.rotation.y=Math.atan2(-d.x,-d.z); pitch.rotation.x=Math.atan2(d.y,Math.hypot(d.x,d.z)); camera.position.set(0,0,0); camera.rotation.set(0,0,0); camera.fov=V.f; camera.updateProjectionMatrix(); }; } return 'ok'; })()""",60)
def pic(k,t,name,e=None,l=None,f=None,pre='',tries=2):
    n_[0]+=1; tt=43.0+0.4*(n_[0]%2)
    V='null' if e is None else '{e:%s,l:%s,f:%s}'%(e,l,f)
    r=put('frames',"(()=>{ window.FRMF=window.FRMF||{}; const X=FRMF['%s']||(FRMF['%s']=(%s)()); if(X.begin&&!X._b){X._b=1; filmLightSet(null); cabPeople(null); WORLD.cabAt(null); X.begin(F1.api, F1.s);} window.XX=X; window.XOFF=%s-(%s); window.VIEW=%s; const C=window.X0||(window.X0=F1.curFilm); C.frame=(q)=>window.XX.frame(q-window.XOFF); C.begin=null; F1.keysX=1; flLast=0; %s; return 'set'; })()"%(k,k,MK[k],tt,t,V,pre),60)
    if 'set' not in r: print(name,'SET',r[:200]); return
    js="const c=E.renderer.domElement; const g=()=>new Promise(r=>requestAnimationFrame(()=>r(c.toDataURL('image/jpeg',0.9)))); await g(); await g(); return await g();"
    for i in range(tries):
        a=ask('frames','p1',{'t':tt+0.001*i,'js2':js},170); m=re.search(r'data:image/jpeg;base64,([A-Za-z0-9+/=]+)',a)
        if m: b=base64.b64decode(m.group(1)); open(S+'ag/frames/'+name+'.jpg','wb').write(b); print(name,len(b),a[:8],time.strftime('%H:%M:%S',time.gmtime()),flush=True); return
        print(name,'again',a[:160],flush=True)
