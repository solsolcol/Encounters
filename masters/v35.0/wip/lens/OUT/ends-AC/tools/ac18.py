# ac18.py: A and C stand on their own: their places in a table of their own, their walk home and morning put together by themselves; the shared film of B and D is not touched
import os,re
A='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/ac/'; S=A+'masters/v32.0/parts/'
def ed(p,L):
    s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(p[-22:],s.count(a),a[:170]); s=s.replace(a,b)
    open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p); print(p[-22:],len(L))
Y=S+'c_yzac.js'; s=open(Y,encoding='utf-8').read(); L=s.split('\n')
drop=[i for i,l in enumerate(L) if l.startswith('    MORNAT.')]; assert len(drop)==5,(len(drop),[L[i][:60] for i in drop])
first=drop[0]; L=[l for i,l in enumerate(L) if i not in drop]
tab="""    const INAC = {      // (A's and C's own places in his doorway and his room, over MORNAT's: the first name is the table there. He had stopped a step past the door, in her way, and she stood in the room till it shut: both go on along the corridor)
      door: { ryan: [HX - 3.58, -3.52, -0.1] }, inside: { lily: [HX - 3.52, -1.24, 0.06], ryan: [HX - 3.10, -1.90, -0.30] },
      via: { lily: [[HX - 3.8, -2.7], [HX - 3.74, -2.2], [HX - 3.62, -1.7]], ryan: [[HX - 3.7, -3.0], [HX - 3.8, -2.66], [HX - 3.72, -2.3], [HX - 3.42, -2.06]] },
      leave: { lily: [HX - 3.02, -1.62, -0.42], ryan: [HX - 3.72, -1.86, 0.18] }, out0: { ryan: [], lily: [[HX - 3.5, -1.98]] }, out: { ryan: [HX + 1.6, -3.5], lily: [HX + 0.4, -3.35] } };"""
L.insert(first,tab); s='\n'.join(L)
rest="""    /* THE WALK HOME AND THE MORNING OF ENDINGS A AND C (what picEnd is to the other two): his own eyes under the pictures, the looks, and everybody in his place */
    function restAC(k, T) {
      const s0 = RS.lampA - (k === 'A' ? 0.9 : 2), v = 1.4, wo = k === 'A' ? aWalkEye(T) : roadWalk(s0 + v * HOMEOUT, s0 - v * (T.village - T.walk + HOMEOUT), 0.1, 0.1, T.walk - HOMEOUT, T.village + HOMEOUT, HOMEEVEN), woAt = () => P3(wo.s() - 12, 0.2, 1.2), vEye = P3(RS.spawn + 4, 0.1, EYE), vAt = P3(RS.spawn - 1, 0, 1.4);
      const keys = [keyAt(T.walk, 'walk out', wo, woAt, { cut: true, fp: 66, fd: 56 }), keyAt(T.village - 0.01, 'walk out', wo, woAt, { fp: 66, fd: 56 }), keyAt(T.village, 'village', vEye, vAt, { cut: true, fp: 64, fd: 54 }), keyAt(T.morning - 0.01, 'village', vEye, vAt, { fp: 62, fd: 52 }), ...morningKeys(k, T)];
      morningWays(k, T); const z = keys.reduce((p, q) => (q.t >= p.t ? q : p)); keys.push(keyAt(T.end, 'last', z.eye, z.at, { fp: z.fp, fd: z.fd }));
      return { keys, looks: [[0, 'TREE'], [T.walk, 'ROAD'], [T.village, 'VILLAGE'], ...looksAC(k, T)], onFrame: (t) => { if (t < T.walk) turnF(t); else if (t < T.village) homeF(k, T, t); else if (t < T.morning) villageF(k, T, t); else morningFrame(k, T, t); if (t < T.morning) morningOff(); } };
    }
"""
m="    /* WHERE MASTER ZAVIER IS, seconds and places"; assert s.count(m)==1; s=s.replace(m,rest+m)
for a,b in [("const AC54 = { door:","const AC54 = { on: ['A', 'C'], door:"),("const isAC = (k) => k === 'A' || k === 'C';","const isAC = (k) => AC54.on.includes(k);"),("const p = MORNAT.insideIn.A.ryan, from","const p = INAC.inside.ryan, from"),
 ("[T.zv54A20 + 1.55, 'MORNING']","[T.zv54A20 + 1.95, 'MORNING']"),("[[T.morning, 'MORNIN'], [T.zv54C7 + 3.42, 'MORNING'], [T.zv54C7 + 10.95, 'MORNIN']]; }","[[T.morning, 'MORNIN'], [T.zv54C7 + 5.15, 'MORNING'], [T.zv54C7 + 13.2, 'MORNIN'], [T.ry54C4 - 0.2, 'MORNING'], [T.ry54C5 - 0.25, 'MORNIN'], [T.zv54C11 - 2.25, 'MORNING'], [T.later, 'MORNIN'], [T.zv54C9 - 3.3, 'MORNING'], [T.zv54C9 - 0.27, 'MORNIN']]; }")]:
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
open(Y+'.n','w',encoding='utf-8').write(s); os.replace(Y+'.n',Y)
ed(S+'c_ymorning.js',[("const PL = (what, n) => (MORNAT[what + 'In'] &&","const PL = (what, n) => (isAC(k) && INAC[what] && INAC[what][n]) || (MORNAT[what + 'In'] &&")])
ed(S+'c_yfilm.js',[("const rest = picEnd('A', T, true);","const rest = restAC('A', T);"),("const rest = picEnd('C', T, true);","const rest = restAC('C', T);")])
