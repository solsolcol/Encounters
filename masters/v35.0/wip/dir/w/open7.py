# open7.py: the opening's final staging (MAIN, 13:05): he sits with them; the table turned; his way; the pictures
import os
T='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def edit(f,pairs):
    p=T+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    os.remove(p); open(p,'w',encoding='utf-8').write(s); print(f,len(pairs))
edit('c_yfilm.js',[
 ("const RINGFIRST = { benny: { x: -1.24, z: 98.9, ry: 180, sit: true }, rose: { x: -1.96, z: 98.9, ry: 180, sit: true },","const RINGFIRST = { benny: { x: -0.9, z: 98.56, ry: 270, sit: true }, rose: { x: -2.3, z: 98.56, ry: 90, sit: true },"),
 ("const HECOMES = [[0.09, -1.6, 99.5], [1.10, -0.55, 99.3], [2.10, 0.12, 98.25], [3.20, 0.42, 96.85], [3.80, 0.70, 96.25], [4.40, 1.3, 95.95]],","const HECOMES = [[0, -1.6, 99.05], [0.74, -1.6, 99.05], [0.75, -1.05, 99.42], [1.35, -0.42, 99.2], [2.2, 0.08, 98.3], [3.0, 0.42, 97.35], [3.65, 0.74, 96.8], [4.1, 0.74, 96.8], [4.95, 1.3, 95.95]],"),
 ("      if (T.ly54o2 != null) { I.benny.push({ a: T.ly54o2 + 1.7, b: T.ly54o2 + 3.9, to: 'me' }); I.rose.push({ a: T.ly54o2 + 1.9, b: T.ly54o2 + 5.2, to: 'me' }); }",
  "      if (T.ly54o2 != null) { I.benny.push({ a: T.ly54o2 + 0.4, b: T.ly54o2 + 3.4, to: 'me' }); I.rose.push({ a: T.ly54o2 + 0.6, b: T.ly54o2 + 4.6, to: 'me' }); }\n      /* (three friends at one supper: the joke is told to HIM as well, who sits between them at the table's head) */\n      if (T.bn54o1 != null && T.rs54o1 != null) { I.benny.push({ a: T.bn54o1 + 1.3, b: T.bn54o1 + 4.7, to: 'me' }); I.rose.push({ a: T.rs54o1 + 1.6, b: T.ly54o1 + 1.4, to: 'me' }); I.benny.push({ a: T.rs54o1 + 2.4, b: T.ly54o1 + 1.8, to: 'me' }); }"),
])
edit('c_zzahim.js',[
 ("marks: { open: (T) => [[0, { x: -1.6, z: 99.5, ry: Math.PI }], [T.ly54o2 + 0.09, { cut: false, go: [[T.ly54o2 + 0.09, -1.6, 99.5], [T.ly54o2 + 1.10, -0.55, 99.3], [T.ly54o2 + 2.10, 0.12, 98.25], [T.ly54o2 + 3.20, 0.42, 96.85], [T.ly54o2 + 3.80, 0.70, 96.25], [T.ly54o2 + 4.40, 1.30, 95.95]] }], [T.ly54o2 + 4.55, { cut: false, x: 1.30, z: 95.95, ry: 1.03 }],",
  "marks: { open: (T) => [[0, { x: -1.6, z: 99.05, ry: Math.PI, sit: 0.445, eye: 1.2 }], [T.ly54o2 + 0.75, { go: [[T.ly54o2 + 0.75, -1.05, 99.42], [T.ly54o2 + 1.35, -0.42, 99.2], [T.ly54o2 + 2.2, 0.08, 98.3], [T.ly54o2 + 3.0, 0.42, 97.35], [T.ly54o2 + 3.65, 0.74, 96.8]] }], [T.ly54o2 + 3.75, { cut: false, x: 0.74, z: 96.8, ry: 1.7 }], [T.ly54o2 + 4.0, { cut: false, go: [[T.ly54o2 + 4.1, 0.74, 96.8], [T.ly54o2 + 4.95, 1.30, 95.95]] }], [T.ly54o2 + 5.05, { cut: false, x: 1.30, z: 95.95, ry: 1.03 }],"),
 ("[T.zv54o3 + 3.6, { cut: false, x: 0.33, z: 92.60, ry: 0.12 }], [T.zv54o4 + 3.4, { x: 0.331, z: 92.60, ry: 0.12 }],","[T.zv54o3 + 3.6, { cut: false, x: 0.33, z: 92.60, ry: 3.45 }], [T.zv54o4 - 0.15, { x: 0.331, z: 92.60, ry: 0.12 }],"),
 ("[T.js54o4 + 2.5, T.zv54o3 + 3.4, [0.33, 1.45, 84]], [T.zv54o3 + 3.4, T.zv54o4 + 1.4, 'lily'],","[T.js54o4 + 2.5, T.zv54o4 - 0.16, [1.6, 1.5, 82]], [T.zv54o4 - 0.16, T.zv54o4 + 1.4, 'lily'],"),
])
edit('b_zvillage.js',[
 ("0.445); solidBox(1.76, 1.2, 1.24, -1.6, 0.6, 98.2);","0.445); solidBox(1.76, 1.2, 1.24, -1.6, 0.6, 98.2);\n      { const mR = lit({ color: 0xa3231c, roughness: 0.5 }, 0.26, 0.85); lathe(mR, [[0.158, 0.405], [0.170, 0.412], [0.172, 0.432], [0.164, 0.446], [0.120, 0.450], [0.022, 0.446], [0.001, 0.446]], -1.6, 0, 99.07, 18); for (const [a, b] of [[-0.12, -0.12], [0.12, -0.12], [-0.12, 0.12], [0.12, 0.12]]) bar(mR, [-1.6 + a * 1.15, 0, 99.07 + b * 1.15], [-1.6 + a, 0.42, 99.07 + b], 0.017, 5); }      // (stand-in, DIR 13:20: the stool he pulled up to the head of their table: LENS makes it one of his red ones)"),
])
edit('b_worldv_village.js',[
 ("tab(-1.6, 98.2, Math.PI / 2), Y, q, 2).plate(0.42, -0.02, 0, true)","tab(-1.6, 98.2, Math.PI / 2), Y, q, 2).plate(-0.40, -0.03, 0, true).spoon(-0.40, -0.04, 1.3).plate(0.42, -0.02, 0, true)"),
])
