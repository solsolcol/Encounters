# ac15.py: the pictures laid on the breaths of the recorded lines
import os
A='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/ac/'; S=A+'masters/v32.0/parts/'
def ed(p,L):
    s=open(p,encoding='utf-8').read()
    for a,b,*n in L:
        n=n[0] if n else 1; assert s.count(a)==n,(p[-22:],s.count(a),a[:170]); s=s.replace(a,b)
    open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p); print(p[-22:],len(L))
Z=S+'z_shots_ac.js'
ed(Z,[("{ t: T.zv54A15 + 1.75, wide:","{ t: T.zv54A15 + 2.05, wide:"),("{ t: T.zv54A5 + 3.45, wide:","{ t: T.zv54A5 + 3.85, wide:"),("{ t: T.ly54A5 + 3.45, wide:","{ t: T.ly54A5 + 3.2, wide:"),
 ("Object.assign({ t: T.zv54A19 + 2.75,","Object.assign({ t: T.zv54A19 + 3.05,"),("{ t: T.zv54A19 + 5.25, wide:","{ t: T.zv54A19 + 5.45, wide:"),("{ t: T.zv54A20 + 1.55, wide:","{ t: T.zv54A20 + 1.95, wide:"),
 ("{ t: T.zv54C6 + 1.72, wide:","{ t: T.zv54C6 + 1.05, wide:"),("{ t: T.ly54C3 + 2.0, wide:","{ t: T.ly54C3 + 2.35, wide:"),("{ t: T.zv54C10 + 3.3, wide:","{ t: T.zv54C10 + 2.72, wide:"),
 ("{ t: T.zv54C7 + 3.42, as: 'said',","{ t: T.zv54C7 + 5.15, as: 'said',"),("Object.assign({ t: T.zv54C7 + 6.9, push:","Object.assign({ t: T.zv54C7 + 7.35, push:"),("Object.assign({ t: T.zv54C7 + 10.95, out:","Object.assign({ t: T.zv54C7 + 13.2, out:"),
 ("Object.assign({ t: T.ry54C5 + 6.45, push: 1.14, starts: 0.3, ends: 6.2,","Object.assign({ t: T.zv54C11 - 2.25, push: 1.14, starts: 0.3, ends: 4.9,")])
ed(S+'c_yzac.js',[("[T.zv54C7 + 3.42, { x: HX + 0.76,","[T.zv54C7 + 5.15, { x: HX + 0.76,"),("(t >= T.zv54C7 + 3.42 && t < T.later ?","(t >= T.zv54C7 + 5.15 && t < T.later ?"),
 ("[T.zv54C10 + 3.3, { x: HX - 3.55, z: 0.40, ry: -Math.PI / 2 }]","[T.zv54C10 + 2.72, { x: HX - 3.55, z: 0.40, ry: -Math.PI / 2 }]"),("if (t >= T.zv54C10 + 3.3 && L && L.ready)","if (t >= T.zv54C10 + 2.72 && L && L.ready)"),
 ("lookIn('ryan', H, t, T.zv54C7 + 11.0, T.ry54C4 + 2.0, 1, 1.2, 0.7); lookIn('ryan', low, t, T.ry54C4 + 2.1, T.ry54C5 + 3.0, 0.9, 0.8, 0.7); lookIn('ryan', H, t, T.ry54C5 + 3.1, T.later + 1, 1, 0.8, 0.5);","lookIn('ryan', H, t, T.zv54C7 + 13.4, T.ry54C4 + 2.0, 1, 1.2, 0.7); lookIn('ryan', low, t, T.ry54C4 + 2.1, T.ry54C5 + 2.2, 0.9, 0.8, 0.7); lookIn('ryan', H, t, T.ry54C5 + 2.3, T.later + 1, 1, 0.8, 0.5);"),
 ("[T.ry54C5 - 0.3, T.ry54C5 + 7.1, 'ryan'], [T.ry54C5 + 7.1, T.zv54C11 - 0.4,","[T.ry54C5 - 0.3, T.zv54C11 - 1.5, 'ryan'], [T.zv54C11 - 1.5, T.zv54C11 - 0.4,"),
 ("{ t: T.ry54C5 + 4.2, to: T.later, a: 1.2,","{ t: T.ry54C5 + 3.0, to: T.later, a: 1.2,"),("{ t: T.ry54C5 + 6.9, name: 'swallow', k: 1 }","{ t: T.zv54C11 - 1.3, name: 'swallow', k: 1 }"),
 ("[T.zv54A19 + 2.8, Object.assign({ cut: false, ry: -74 * DEG, at: by }, RAILA)]","[T.zv54A19 + 2.7, Object.assign({ cut: false, ry: -74 * DEG, at: by }, RAILA)]")])
ed(S+'c_yhome.js',[("stoolC(k === 'C' && t >= T.zv54C7 + 3.42 && t < T.later);","stoolC(k === 'C' && t >= T.zv54C7 + 5.15 && t < T.later);"),
 ("T.ry54A9 - 0.9, T.zv54A19 + 3.2, 0.95, 0.9, 0.7)","T.ry54A9 - 0.9, T.zv54A19 + 3.6, 0.95, 0.9, 0.7)"),("t, T.zv54A19 + 3.3, T.ry54A10 - 0.1, 0.95, 0.8, 0.7)","t, T.zv54A19 + 3.7, T.ry54A10 - 0.1, 0.95, 0.8, 0.7)")])
ed(S+'c_zzface.js',[("['ry54C5', 3.0, 'frightened', 0.8]","['ry54C5', 2.3, 'frightened', 0.8]")])
