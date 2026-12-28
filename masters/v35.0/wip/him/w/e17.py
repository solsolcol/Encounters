import sys,re
R=sys.argv[1].rstrip('/')+'/'
p=R+'masters/v32.0/parts/c_zzahim.js'; s=open(p,encoding='utf-8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:160]); s=s.replace(a,b)
i=s.index("      /* THE SUPPER: HE BEGINS AMONG THEM"); j=s.index("turn: (T) => [[T.above, { out: true }]")
s=s[:i]+"""      /* THE SUPPER: HE BEGINS AMONG THEM (28 Dec 2026: two readers of the storyboard who heard nothing took the man who stood before them all from the first second for a stranger, or a ghost): in the light, a step behind the boy's shoulder and beside his aunt, one of ten people. He looks at whoever speaks; at the boy; and once where the boy looks. When it has fallen to him he makes up his mind,
         goes through them out onto the path, where the film's own eyes have stood all along, says the first word with his last step and the rest to their faces (DIR's places and seconds, ag/dir/TO-HIM.md) */
      marks: { open: (T) => [[0, { x: 1.72, z: 97.55, ry: -1.22, at: [-2.2, 1.1, 98.0] }], [T.zv54o3 + 1.2, { cut: false, go: [[T.zv54o3 + 1.48, 1.72, 97.55], [T.zv54o3 + 2.43, 0.60, 96.95], [T.zv54o3 + 3.48, 0.35, 95.55], [T.zv54o4 + 0.40, 0.20, 94.10]] }], [T.zv54o4 + 0.75, null]], """+s[j:]
i=s.index("looks: { open: (T) => ["); j=s.index("C: (T) => [[T.later, T.later + 2.6",i)
s=s[:i]+"""looks: { open: (T) => [[0, T.ly54o1 - 0.1, [-2.2, 1.1, 98.0]], [T.ly54o1 - 0.1, T.ry54o1, 'lily'], [T.ry54o1, T.ly54o2, 'ryan'], [T.ly54o2, T.zv54o2 - 0.65, 'lily'], [T.zv54o2 - 0.65, T.zv54o2 + 1.45, 'ryan'], [T.zv54o2 + 1.45, T.js54o1 + 0.3, [2.6, 1.3, 82]], [T.js54o1 + 0.3, T.js54o2, 'jason'], [T.js54o2, T.js54o2 + 2.0, [0.5, 1.4, 84]], [T.js54o2 + 2.0, T.ds54o1, 'ryan'], [T.ds54o1, T.js54o3 - 0.1, 'desmond'],
          [T.js54o3 - 0.1, T.ly54o3 - 0.1, 'jason'], [T.ly54o3 - 0.1, T.ly54o3 + 3.7, 'lily'], [T.ly54o3 + 3.7, T.js54o4, 'ryan'], [T.js54o4, T.zv54o3 - 0.1, 'jason'], [T.zv54o3 - 0.1, T.zv54o3 + 1.5, [-0.2, 1.6, 99.9]], [T.zv54o3 + 1.5, T.zv54o4 - 0.19, [0.2, 1.42, 86]]], A: himAltar54, B: himAltar54, D: himAltar54, """+s[j:]
one("[T.later + 2.6, T.later + 5.4, [HX + 0.2, 1.4, 6]]] }, places:","[T.later + 2.6, T.later + 5.4, [HX + 0.2, 1.4, 6]], ...himAltar54(T)] }, places:")
one("deeds: { open: (T) => [{ t: T.zv54o3 - 0.3,","deeds: { open: (T) => [/* (the old couple's joke; and the boy made welcome: his kindest face of this film) */ { t: T.rs54o1 + 0.55, to: T.rs54o1 + 2.7, a: 0.7, b: 0.9, v: { mouthSmileLeft: 0.17, mouthSmileRight: 0.17, cheekSquintLeft: 0.10, cheekSquintRight: 0.10 } }, { t: T.zv54o2 - 0.35, to: T.zv54o2 + 1.5, a: 0.5, b: 0.7, v: { mouthSmileLeft: 0.18, mouthSmileRight: 0.18, cheekSquintLeft: 0.10, cheekSquintRight: 0.10 } }, { t: T.zv54o3 - 0.3,")
one("    const himMorning54 = (name) => (T) =>","""    /* (at his altar in all four mornings he stands still and faces it: looks down at the bowl, and at half of it up at the Buddha) */
    const himAltar54 = (T) => (T.altar == null || T.balcony == null ? [] : [[T.altar, (T.altar + T.balcony) / 2, [HIS.altar.x + 0.2, HIS.altar.top + 0.08, HIS.altar.z - 0.03]], [(T.altar + T.balcony) / 2, T.balcony, [HX - 4.28, 1.35, 0.35]]]);
    const himMorning54 = (name) => (T) =>""")
one("[T.altar, null]];\n","[T.altar, null]], altar = [[T.altar, { x: HX - 3.55, z: 0.40, ry: -Math.PI / 2 }]];\n")
one("const first = [[T.morning, { x: name === 'B' ? HX - 4.02 : HX - 3.8, z: name === 'B' ? -0.4 : -0.45,","const first = [[T.morning, { x: name === 'B' ? HX - 3.85 : HX - 3.8, z: name === 'B' ? 0.05 : -0.45,")
one("[[inAt, { x: HX - 4.02, z: -0.4, cut: false,","[[inAt, { x: HX - 3.85, z: 0.05, cut: false,")
one("[...first, ...door, [T.balcony, Object.assign({ out: true }, by)]","[...first, ...door, ...altar, [T.balcony, Object.assign({ out: true }, by)]")
open(p,'w',encoding='utf-8').write(s); print('ok')
