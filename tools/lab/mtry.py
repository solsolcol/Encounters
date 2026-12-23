# mtry.py <lab> <out dir> <film>@<t> <name>|<e js array>|<l js array>|<fov> ...: a film's own moment through other lenses (arrays are JavaScript, so E6(..), FL9, CH may be used)
import sys,re,base64,os; sys.argv0=sys.argv; exec(open('/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/mfilm.py').read().split("n=0\nfor a in")[0].replace("lab,O=sys.argv[1:3]","lab,O=sys.argv[1:3]"))
HOOK=open('/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/view.py').read().split('put(lab,"""')[1].split('""",40)')[0]
put(lab,HOOK,60); k,t=sys.argv[3].split('@'); n=0
for a in sys.argv[4:]:
    nm,e,l,f=a.split('|'); n+=1; tt=43.0+0.4*(n%2)
    r=put(lab,"(()=>{ const CH=WORLD.LOBCHAIR.at, dz4=FL9.z+doorZ(B914); window.FRMF=window.FRMF||{}; if(window.LASTK && window.LASTK!=='%s'){ const Z=FRMF[window.LASTK]; try{ if(Z&&Z.end) Z.end(); }catch(e){} delete FRMF[window.LASTK]; } window.LASTK='%s'; const X=FRMF['%s']||(FRMF['%s']=(%s)()); if(X.begin&&!X._b){X._b=1; X.begin(F1.api, F1.s);} window.XX=X; window.XOFF=%s-(%s); window.VIEW={e:%s,l:%s,f:%s,who:''}; const C=window.X00; C.frame=(q)=>window.XX.frame(q-window.XOFF); C.begin=null; F1.keysX=1; flLast=0; return 'set'; })()"%(k,k,k,k,MK[k],tt,t,e,l,f),90)
    if 'set' not in r: print(nm,'SET',r[:260],flush=True); continue
    js="const c=E.renderer.domElement; const g=()=>new Promise(r=>requestAnimationFrame(()=>r(c.toDataURL('image/jpeg',0.92)))); await g(); await g(); return await g();"
    x=ask(lab,'p1',{'t':tt,'js2':js},200); m=re.search(r'data:image/jpeg;base64,([A-Za-z0-9+/=]+)',x)
    if m: open('%s/%s.jpg'%(O,nm),'wb').write(base64.b64decode(m.group(1))); print(nm,x[:6],flush=True)
    else: print(nm,'again',x[:160],flush=True)
put(lab,"(()=>{ window.VIEW=null; return 'ok'; })()",40)
