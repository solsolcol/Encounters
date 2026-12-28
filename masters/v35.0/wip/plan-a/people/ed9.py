import os,sys
D=sys.argv[1]+'/'
def ed(f,pairs):
    s=open(D+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,a[:110],s.count(a)); s=s.replace(a,b)
    open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
ed('index.mjs',[
 ("import { stepsKit } from './steps.mjs';","import { stepsKit } from './steps.mjs'; import { rockKit } from './rock.mjs';"),
 ("STEPS = stepsKit(THREE, ENG);","STEPS = stepsKit(THREE, ENG), ROCK = rockKit(THREE, { smo, c01, clipOf, kindOf, lineOf, feet: FEET });"),
 ("SEAT.lay(X); shoulders(X); } if (X.carried","SEAT.lay(X); shoulders(X); } if (X.o.rock && !X.carried && ROCK.lay(X, d, c, F)) X.did = true; if (X.carried"),
 ("     open  [none]    {","     rock  [none]    true, or a share: who stands, stands: a standing take's rocking from side to side let through to that share (0.3), and now and then a change of leg (rock.mjs). For who is seen near and still\n     open  [none]    {"),
])
ed('feet.mjs',[
 ("  }, forget(X) {","  },\n  /* both feet as they stand now, and the legs laid to them again after something above them has moved (rock.mjs) */\n  keep(X) { const K = X.kept || (X.kept = [0, 1].map(() => ({ p: V(), q: new THREE.Quaternion() }))); for (const i of T2) { at(X.leg[i].foot, K[i].p); turnOf(X.leg[i].foot, K[i].q); } },\n  back(X) { const ry = X.facing(), sy = Math.sin(ry), cy = Math.cos(ry); for (const i of T2) { const l = X.leg[i]; legTo(l, X.kept[i].p, sy, cy); setTurn(l.foot, X.kept[i].q); } },\n  forget(X) {"),
])
print('nine')
