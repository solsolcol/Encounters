# mfilm.py <lab> <out dir> <film>=<t,t,...> ...: any film of the finale photographed at its own seconds in an open page (after FRAMES' pic.py): read from the canvas in the frame it is drawn
import sys,re,base64,time,os; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad'); from hot import *
lab,O=sys.argv[1:3]; os.makedirs(O,exist_ok=True)
AT="yaw.position.set(2.3, EYE, -24.4); yaw.rotation.y = 3.1; pitch.rotation.x = 0; yaw.updateMatrixWorld(true); "
END=lambda k,l='': "()=>{ const L=new Set([%s]),T=endClock('%s',L); return FILMSAPI.end('%s',T,L); }"%(l,k,k)
MK={'A':END('A'),'Ap':END('A',"'P'"),'B':END('B'),'C':END('C'),'D':END('D'),'K':"()=>{ "+AT+"const T=knockClock(new Set(), FILMSAPI.films.knockLead()); return FILMSAPI.films.knock(T); }",'KB':"()=>{ const T=knockClockB(new Set()); return FILMSAPI.films.knockB(T); }",
 'M':"()=>FILMSAPI.films.mirror(MR55)",'MB':"()=>{ const T=mirrorClockB(new Set()); return FILMSAPI.films.mirrorB(T,false); }",'MX':"()=>{ const L=new Set(['X']),T=mirrorClockB(L); return FILMSAPI.films.mirrorB(T,true); }"}
for i in (1,2,3): MK['G%d'%i]="()=>{ "+AT+"return FILMSAPI.films.glimpse(%d,GL55); }"%i
MK['O']="()=>FILMSAPI.films.open(OP55)"      # (the opening)
n=0
for a in sys.argv[3:]:
    k,ts=a.split('=')
    for t in ts.split(','):
        n+=1; tt=43.0+0.4*(n%2); name='%s-%05.2f'%(k,float(t))
        r=put(lab,"(()=>{ window.FRMF=window.FRMF||{}; if(window.LASTK && window.LASTK!=='%s'){ const Z=FRMF[window.LASTK]; try{ if(Z&&Z.end) Z.end(); }catch(e){} delete FRMF[window.LASTK]; } window.LASTK='%s'; const X=FRMF['%s']||(FRMF['%s']=(%s)()); if(X.begin&&!X._b){X._b=1; try{ filmLightSet(null); cabPeople(null); WORLD.cabAt(null); }catch(e){} X.begin(F1.api, F1.s);} window.XX=X; window.XOFF=%s-(%s); window.VIEW=null; const C=window.X00; C.frame=(q)=>window.XX.frame(q-window.XOFF); C.begin=null; F1.keysX=1; flLast=0; return 'set'; })()"%(k,k,k,k,MK[k],tt,t),90)
        if 'set' not in r: print(name,'SET',r[:260],flush=True); continue
        js="const c=E.renderer.domElement; const g=()=>new Promise(r=>requestAnimationFrame(()=>r(c.toDataURL('image/jpeg',0.92)))); await g(); await g(); return await g();"
        for i in range(3):
            x=ask(lab,'p1',{'t':tt+0.001*i,'js2':js},200); m=re.search(r'data:image/jpeg;base64,([A-Za-z0-9+/=]+)',x)
            if m: b=base64.b64decode(m.group(1)); open('%s/%s.jpg'%(O,name),'wb').write(b); print(name,len(b)//1024,'KB',x[:7],flush=True); break
            print(name,'again',x[:200],flush=True)
print('FILMS_DONE')
