# supper5.py: THE SUPPER'S FIFTH STAGING, laid in my copy as a stand-in (MOVE, HIM and LENS carry it after the pictures)
import os
P='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def ed(f, pairs):
    s=open(P+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1, (f, s.count(a), a[:90]); s=s.replace(a,b)
    os.remove(P+f); open(P+f,'w',encoding='utf-8').write(s); print(f, len(pairs))
ed('b_zvillage.js',[
 ("setAt(-1.6, 98.2, Math.PI / 2, lit54v({ map: mTop.map, roughness: 0.4 }, 0.17, 0.50), 0.445); solidBox(1.76, 1.2, 1.24, -1.6, 0.6, 98.2);","setAt(-1.6, 98.2, 0, lit54v({ map: mTop.map, roughness: 0.4 }, 0.17, 0.50), 0.445); solidBox(1.24, 1.2, 1.76, -1.6, 0.6, 98.2);")])
ed('b_worldv_village.js',[
 ("tab(-1.6, 98.2, Math.PI / 2), Y, q, 2).plate(0.42, -0.02, 0, true).spoon(0.42, -0.03, 2.5).tissue(0.44, 0.03, 0.02).plate(0.10, 0.165).plate(0.102, 0.169, 0.0128).spoon(0.10, 0.165, 0.7, 0.034).cup(-0.12, 0.25, 5.4).cup(0.04, -0.245, 1.1).pack(0.16, -0.075, 0.5).tissue(0.27, 0.10).bowl(-0.19, -0.09).sticks(-0.19, -0.09, 0.9, 0.062).cup(-0.46, 0.06, 3.6);",
  "tab(-1.6, 98.2, 0), Y, q, 2).plate(0.33, 0.06).plate(0.332, 0.064, 0.0128).spoon(0.33, 0.06, 0.7, 0.034).cup(0.10, 0.13, 5.4).bowl(-0.34, 0.07).sticks(-0.34, 0.07, 0.9, 0.062).cup(-0.10, 0.10, 1.1).plate(0.02, -0.17, 0, true).spoon(0.02, -0.18, 2.5).tissue(0.05, -0.12, 0.02).pack(-0.24, -0.22, 0.5).tissue(0.24, -0.20).cup(0.45, -0.21, 3.6);")])
ed('c_yfilm.js',[
 ("const RINGFIRST = { benny: { x: -0.9, z: 97.84, ry: 270, sit: true }, rose: { x: -2.3, z: 97.84, ry: 90, sit: true }, ravi: { x: -0.95, z: 102.2, ry: 196 }, mala: { x: -1.5, z: 102.4, ry: 138 } };",
  "const RINGFIRST = { benny: { x: -1.24, z: 98.9, ry: 180, sit: true }, rose: { x: -1.96, z: 98.9, ry: 180, sit: true }, ravi: { x: -0.95, z: 102.2, ry: 184 }, mala: { x: -0.62, z: 101.55, ry: 166 } };"),
 ("const HECOMES = [[0.09, -1.6, 99.2], [1.14, -0.55, 99.25], [2.42, 0.45, 98.45], [3.24, 1.0, 97.9], [4.1, 1.72, 97.55]], HEGOES = [[1.48, 1.72, 97.55], [2.43, 0.6, 96.95], [3.48, 0.35, 95.55], [4.53, 0.2, 94.1]];",
  "const HECOMES = [[0.09, -1.6, 99.5], [1.10, -0.55, 99.3], [2.10, 0.12, 98.25], [3.20, 0.42, 96.85], [3.80, 0.70, 96.25], [4.40, 1.3, 95.95]], HEGOES = [[0.6, 1.3, 95.95], [3.45, 0.33, 92.6]];"),
 ("const HEWAY = [[0, 1.72, 97.55], [1.0, 0.64, 97.02], [2.05, 0.33, 95.5], [3.05, 0.2, 94.1]];","const HEWAY = [[0, 1.3, 95.95], [2.85, 0.33, 92.6]];"),
 ("{ I.benny.push({ a: T.bn54o1 + 1.8, b: T.bn54o1 + 3.4, to: 'me' }, { a: T.ly54o2 + 0.55, b: T.ly54o2 + 1.9, to: 'me' }); I.rose.push({ a: T.rs54o1 + 2.2, b: T.rs54o1 + 4.0, to: 'me' }, { a: T.ly54o2 + 0.35, b: T.ly54o2 + 5.2, to: 'me' }); }",
  "{ I.benny.push({ a: T.ly54o2 + 1.7, b: T.ly54o2 + 3.9, to: 'me' }); I.rose.push({ a: T.ly54o2 + 1.9, b: T.ly54o2 + 5.2, to: 'me' }); }"),
 ("if (T.zv54o3 != null) I.ryan.push({ a: T.zv54o3 + 1.6,","if (T.zv54o2 != null) I.ryan.push({ a: T.zv54o2 + 0.3, b: T.zv54o2 + 1.75, to: 'me' });      // (\"Welcome, Ryan.\": for a second he looks at him: whoever has seen that knows that he is there)\n      if (T.zv54o3 != null) I.ryan.push({ a: T.zv54o3 + 0.9,"),
 ("const RINGGIVE = { lily: [1.15, 0.85, 0.17, -0.13], desmond: [1.45, 0.9, 0.1, 0.24] };","const RINGGIVE = { desmond: [T => T.ds54o2 - 0.55, 1.3, -0.82, 0.55] };      // (stand-in: \"...I walk in the middle.\": he goes and stands there, between Jason and Mei Ling, before them)"),
 ("const k = smo(c01((t - T.zv54o3 - G[0]) / G[1])); x += G[2] * k; z += G[3] * k; }","const k = smo(c01((t - G[0](T)) / G[1])); x += G[2] * k; z += G[3] * k; }"),
])
ed('c_yhome.js',[
 ("[T.ly54o2 + 2.5, 2.5, 380], [T.js54o1 + 0.2, 2.9, 330]","[T.ly54o2 + 2.2, 2.4, 165], [T.js54o1 + 0.2, 2.9, 330]"),
 ("[T.js54o4 + 0.55, 1.7, 335], [T.zv54o3 + 1.6, 1.9, 250]","[T.js54o4 + 0.55, 1.9, 215], [T.zv54o3 + 1.6, 1.9, 200]"),
])
a="[[0, { x: -1.6, z: 99.2, ry: Math.PI }], [T.ly54o2 + 0.09, { cut: false, go: [[T.ly54o2 + 0.09, -1.6, 99.2], [T.ly54o2 + 1.14, -0.55, 99.25], [T.ly54o2 + 2.42, 0.45, 98.45], [T.ly54o2 + 3.24, 1.0, 97.9], [T.ly54o2 + 4.1, 1.72, 97.55]] }], [T.ly54o2 + 4.6, { cut: false, x: 1.72, z: 97.55, ry: 2.57 }], [T.js54o3 - 0.16, { x: 1.721, z: 97.55, ry: 2.57 }], [T.js54o4 - 0.16, { x: 1.72, z: 97.55, ry: 3.4 }], [T.zv54o3 + 1.2, { cut: false, go: [[T.zv54o3 + 1.48, 1.72, 97.55], [T.zv54o3 + 2.43, 0.60, 96.95], [T.zv54o3 + 3.48, 0.35, 95.55], [T.zv54o4 + 0.40, 0.20, 94.10]] }], [T.zv54o4 + 0.75, { x: 0.20, z: 94.10, ry: 0.08 }], [T.ds54o2 - 0.45, null]]"
b="[[0, { x: -1.6, z: 99.5, ry: Math.PI }], [T.ly54o2 + 0.09, { cut: false, go: [[T.ly54o2 + 0.09, -1.6, 99.5], [T.ly54o2 + 1.10, -0.55, 99.3], [T.ly54o2 + 2.10, 0.12, 98.25], [T.ly54o2 + 3.20, 0.42, 96.85], [T.ly54o2 + 3.80, 0.70, 96.25], [T.ly54o2 + 4.40, 1.30, 95.95]] }], [T.ly54o2 + 4.55, { cut: false, x: 1.30, z: 95.95, ry: 1.03 }], [T.js54o2 - 0.11, { x: 1.301, z: 95.95, ry: 1.9 }], [T.js54o3 - 0.16, { x: 1.30, z: 95.95, ry: 1.75 }], [T.ly54o3 - 0.16, { x: 1.301, z: 95.95, ry: 2.3 }], [T.js54o4 - 0.16, { x: 1.30, z: 95.95, ry: 3.35 }], [T.zv54o3 + 0.45, { cut: false, go: [[T.zv54o3 + 0.6, 1.30, 95.95], [T.zv54o3 + 3.45, 0.33, 92.60]] }], [T.zv54o3 + 3.6, { cut: false, x: 0.33, z: 92.60, ry: 0.12 }], [T.zv54o4 + 3.4, { x: 0.331, z: 92.60, ry: 0.12 }], [T.road + 0.3, null]]"
ed('c_zzahim.js',[(a,b),
 ("[T.js54o4 - 0.16, T.js54o4 + 0.95, 'ryan'], [T.js54o4 + 0.95, T.js54o4 + 2.5, [-0.2, 1.52, 96.8]], [T.js54o4 + 2.5, T.zv54o3 + 1.5, [0.6, 1.5, 90]], [T.zv54o3 + 1.5, T.zv54o4 - 0.19, [0.2, 1.42, 86]]]",
  "[T.js54o4 - 0.16, T.js54o4 + 0.95, [2.6, 1.3, 82]], [T.js54o4 + 0.95, T.js54o4 + 2.5, [-0.9, 1.5, 95.55]], [T.js54o4 + 2.5, T.zv54o3 + 3.4, [0.33, 1.45, 84]], [T.zv54o3 + 3.4, T.zv54o4 + 1.4, 'lily'], [T.zv54o4 + 1.4, T.zv54o4 + 3.4, 'jason'], [T.zv54o4 + 3.4, T.zv54o4 + 5.4, 'jason'], [T.zv54o4 + 5.4, T.ds54o2, 'lily'], [T.ds54o2, T.ds54o2 + 2.6, 'desmond']]")])
