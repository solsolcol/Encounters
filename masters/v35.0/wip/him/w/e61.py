import sys,os
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p+'.new','w',encoding='utf-8').write(s); os.replace(p+'.new',p); print('ok',f)
n=open('/tmp/claude-0/s/917798009212/scratchpad/ag/him/w/floor/floorsit.mjs',encoding='utf-8').read().strip()
p=R+'src/people/himsit.mjs'; s=open(p,encoding='utf-8').read(); assert 'FLOORSIT' not in s
s=s.rstrip('\n')+"""
/* ON THE FLOOR, CROSS-LEGGED, HIS HANDS OVER HIS KNEES (28 Dec 2026: e5c2, the two of them spent on the cafe floor; e5c1, he alone inside the ring of thread): the library's own `Sit_Cross_Legged_on_Floor` (Meshy's; episode 4 chapter 1's Pong). Laid on him by how each man STANDS, not by how each was modelled (from the models' own poses his trunk fell back a quarter of a metre and his arms rose before him), then every limb brought to where Pong's own stands, joint by joint, the hands' and shoes' own turns kept: masters/v35.0/him/viastand.mjs, floorset.mjs, takenum.mjs. Read: seat, shins and shoes on the floor within 1.5 cm, the left palm on the knee's cloth, the right as high */
"""+n+"\n"; open(p+'.new','w',encoding='utf-8').write(s); os.replace(p+'.new',p); print('ok himsit')
ed('src/people/him.mjs',[
 ("(or `kneel: true`: on one knee,","(or `floor: true`: down on the floor, his legs crossed and his hands on his knees, the spot under his hips: on a cut; or `kneel: true`: on one knee,"),
 ("(m.sit ? N.eye - 0.42 : m.kneel ? N.eye - 0.62","(m.floor ? N.eye - 0.86 : m.sit ? N.eye - 0.42 : m.kneel ? N.eye - 0.62"),
 ("kn: m && m.kneel ? 1 : 0, po:","kn: m && m.kneel ? 1 : 0, fl: m && m.floor ? 1 : 0, po:"),
 ("m && (m.sit || m.kneel || m.bent) ? [0, 0]","m && (m.sit || m.kneel || m.bent || m.floor) ? [0, 0]"),
 ("else if (S.kn > 0.05 || S.be > 0.05) want = S.B;","else if (S.kn > 0.05 || S.be > 0.05 || S.fl > 0.05) want = S.B;"),
 ("S.kn += Math.max(-dt / 1.1, Math.min(dt / 1.25, a));","S.kn += Math.max(-dt / 1.1, Math.min(dt / 1.25, a)); S.fl += Math.max(-dt / 1.6, Math.min(dt / 1.6, (m && m.floor ? 1 : 0) - S.fl));"),
 ("M.kneel = c01(S.kn);","M.kneel = c01(S.kn); M.floor = c01(S.fl);"),
])
ed('src/people/himself.mjs',[
 ("import { SITUP, KNEEL } from './himsit.mjs';","import { SITUP, KNEEL, FLOORSIT } from './himsit.mjs';"),
 ("  function lay(P, M) {\n","  /* (his breath alone moves him there: the take's two seconds and a half, there and back, at half its speed) */\n  const floorAt = (t) => { const L = FLOORSIT.secs - 0.02, u = ((t * 0.5) % (2 * L) + 2 * L) % (2 * L); return u < L ? u : 2 * L - u; }, floors = () => { if (!P.acts.Floor_Sit && P.acts.Rest) adds('Floor_Sit', clipOf('Floor_Sit', FLOORSIT)); };\n  function lay(P, M) {\n"),
 ("    if (!P.letIn) walks();\n","    if (!P.letIn) walks(); const fl = M.floor > 0.004 && M.sit < 0.004 ? smo(M.floor) : 0; if (fl) floors();\n"),
 ("sat ? SIT : kn ? 'Kneel' : bk ?","sat ? SIT : fl ? 'Floor_Sit' : kn ? 'Kneel' : bk ?"),
 ("sat ? M.sit : kn ? smo(kn / 0.25) : bk ?","sat ? M.sit : fl ? fl : kn ? smo(kn / 0.25) : bk ?"),
 ("sat ? sitAt(M.t) : kn ? 0.10","sat ? sitAt(M.t) : fl ? floorAt(M.t) : kn ? 0.10"),
])
