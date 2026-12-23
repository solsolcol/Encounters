# lp.py: pictures from my own lab, the canvas read in the frame it is drawn (no page screenshot: those time out when the machine is busy), of any film's moment, from its own lens or any other
import sys,json,re,base64,time; sys.path.insert(0,'/home/user/Encounters/tools/lab'); from hot import *
import os
LAB=os.environ.get('MYLAB','frames'); S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/'; OUT=S+'ag/frames/'+os.environ.get('OUTDIR','a')+'/'; os.makedirs(OUT,exist_ok=True)
SET=lambda x:"()=>{ const L=new Set(%s),T=endClock('%s',L); return FILMSAPI.end('%s',T,L); }"%(json.dumps(x[2:].split('+') if len(x)>2 else []),x[0],x[0])
MK={'K':"()=>{ yaw.position.set(2.3, EYE, -24.4); yaw.rotation.y = 3.1; pitch.rotation.x = 0; yaw.updateMatrixWorld(true); const T=knockClock(new Set(), FILMSAPI.films.knockLead()); return FILMSAPI.films.knock(T); }",
    'KB':"()=>{ const T=knockClockB(new Set()); return FILMSAPI.films.knockB(T); }",'M':"()=>FILMSAPI.films.mirror(MR55)",
    'MB':"()=>{ const T=mirrorClockB(new Set()); return FILMSAPI.films.mirrorB(T,false); }",'MX':"()=>{ const L=new Set(['X']),T=mirrorClockB(L); return FILMSAPI.films.mirrorB(T,true); }"}
def mk(k): return MK[k] if k in MK else SET(k)
def base():
    return put(LAB,"""(()=>{ if(!window.X0){ const C=F1.curFilm; window.X0=C; window.X0f=C.frame; window.X0b=C.begin; } window.FRMF=window.FRMF||{};
      if(!window.F1E0){ window.F1E0=f1Eased; f1Eased=(t,keys)=>{ window.F1E0(t,keys); const V=window.VIEW; if(!V) return; const e=new THREE.Vector3(...V.e), l=new THREE.Vector3(...V.l), d=l.clone().sub(e); yaw.position.copy(e); yaw.rotation.y=Math.atan2(-d.x,-d.z); pitch.rotation.x=Math.atan2(d.y,Math.hypot(d.x,d.z)); camera.position.set(0,0,0); camera.rotation.set(0,0,0); camera.fov=V.f; camera.updateProjectionMatrix(); }; } if(!window.RND0){ const R=window.__enc.renderer; window.RND0=R.render.bind(R); R.render=(...q)=>{ if(window.NODRAW) return; return window.RND0(...q); }; } window.NODRAW=1; return 'base'; })()""",60)
n_=[0]
def set_(k,t,V='null',pre=''):
    n_[0]+=1; tt=43.0+0.4*(n_[0]%2)
    if k=='O':       # the opening itself, on its own clock
        r=put(LAB,"(()=>{ window.ISO=1; const C=window.X0; C.frame=window.X0f; C.begin=window.X0b; window.VIEW=%s; F1.keysX=0; flLast=0; %s; return 'set'; })()"%(V,pre),60); return r,t
    r=put(LAB,"(()=>{ const X=FRMF['%s']||(FRMF['%s']=(%s)()); if(!X._b){ X._b=1; try{ filmLightSet(null); cabPeople(null); WORLD.cabAt(null); WORLD.taxiAt(null); WORLD.caseRoll(null); WORLD.packAt(null); WORLD.roadMirror(false); }catch(e){} try{ filmLightSet(null); WORLD.gradeOver(null,0); phoneLight(cast.cheryl,0); }catch(e){} if(X.begin) X.begin(F1.api,F1.s); } window.ISO=0; window.XX=X; window.XOFF=%s-(%s); window.VIEW=%s; const C=window.X0; C.frame=(q)=>window.XX.frame(q-window.XOFF); C.begin=null; F1.keysX=1; flLast=0; try{ filmLightSet(null); WORLD.gradeOver(null,0); phoneLight(cast.cheryl,0); }catch(e){} %s; return 'set'; })()"%(k,k,mk(k),tt,t,V,pre),200); return r,tt
JS2="""const raf=()=>new Promise(r=>requestAnimationFrame(r)); const t0=performance.now(); do { await raf(); } while(performance.now()-t0<1300);
window.__labEval("for(let i=0;i<8;i++){ flLast=0; filmLightTick(camera); } if(!window.ISO){ cabPeople(null); phoneLight(cast.cheryl,0); } window.NODRAW=0; 1"); const c=E.renderer.domElement;
const u=await new Promise(r=>requestAnimationFrame(()=>r(c.toDataURL('image/jpeg',%s)))); window.__labEval("window.NODRAW=1; 1"); return u;"""
def pic(k,t,name,e=None,l=None,f=None,pre='',q=0.92):
    V='null' if e is None else '{e:%s,l:%s,f:%s}'%(e,l,f); r,tt=set_(k,t,V,pre)
    if 'set' not in r: print(name,'SET',r[:300],flush=True); return
    a=ask(LAB,'p1',{'t':tt,'js2':JS2%q},300); m=re.search(r'data:image/jpeg;base64,([A-Za-z0-9+/=]+)',a)
    if m: b=base64.b64decode(m.group(1)); open(OUT+name+'.jpg','wb').write(b); print(name,len(b)//1024,'KB',a.split(' ')[0],flush=True)
    else: print(name,'NO PICTURE',a[:220],flush=True)
