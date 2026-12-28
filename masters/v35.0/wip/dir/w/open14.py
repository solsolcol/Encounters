import os
T='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def edit(f,pairs):
    p=T+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:140]); s=s.replace(a,b)
    os.remove(p); open(p,'w',encoding='utf-8').write(s); print(f,len(pairs))
edit('z_shots.js',[
 ("{ t: O.ly54o2 - 0.1, wide:","{ t: O.ly54o2 + 0.75, wide:"),
 ("starts: 0.05, ends: 5.05, focus: 'zavier', out: ['desmond'], why: '\"Brother,\": he hears it, and looks round to her; \"This one my nephew.\": and he is up,","starts: -0.8, ends: 4.2, focus: 'zavier', out: ['desmond'], why: '\"This one my nephew.\": he is up,"),
 ("fov: [52, 28], focus: 'zavier', out: ['desmond'], why: 'THE GREETING: two faces","fov: [52, 28], focus: 'zavier', soft: 0.45, out: ['desmond'], why: 'THE GREETING: two faces"),
 ("fov: [28.5, 24], focus: 'jason', soft: 0.3, out: ['desmond'],","fov: [28.5, 24], focus: 'jason', soft: 0.3, out: ['desmond', 'ravi', 'mala'],"),
 ("size: [0.2, 0.24], arc: 102, starts: 0.1, ends: 3.75,","size: [0.2, 0.24], arc: 112, starts: 0.1, ends: 3.75,"),
 ("only: 'phone', wide: [1.25, 1.5, 95.0], at: [0.92, 1.16, 99.99], fov: 22, to: { at: [1.512, 1.5, 99.99], fov: 34 }, starts: 4.35, ends: 5.75, focus: 'jason', rack: [[4.7, 'zavier']],",
  "only: 'phone', wide: [1.13, 1.5, 94.28], at: [1.0, 1.24, 99.28], fov: 24, to: { eye: [1.17, 1.51, 94.7], at: [1.5, 1.42, 99.7], fov: 30 }, starts: 4.2, ends: 5.7, focus: 'jason', rack: [[4.6, 'zavier']],"),
 ("secs: 1.85, why:","secs: 1.85, why:"),
])
p=T+'z_shots.js'; s=open(p,encoding='utf-8').read(); i=s.index("{ t: O.road + 0.35, into: 'eyes'"); j=s.index('\n',i); assert s[i:j].endswith("}"),s[i:j][-40:]
s=s[:j]+",\n        { t: O.road + 2.2, eyes: true, why: 'they are his own eyes now, and ours. The far lamp has gone out; the one before him goes. Real dark' }"+s[j:]
os.remove(p); open(p,'w',encoding='utf-8').write(s)
edit('c_zzahim.js',[
 ("[T.js54o4 - 0.16, { x: 1.30, z: 95.95, ry: 3.35 }],","[T.ly54o3 + 3.84, { x: 1.30, z: 95.95, ry: 3.35 }],"),
 ("[T.ly54o3 - 0.1, T.ly54o3 + 3.7, 'lily'], [T.ly54o3 + 3.7, T.js54o4 - 0.16, [2.6, 1.3, 82]], [T.js54o4 - 0.16, T.js54o4 + 0.95, [2.6, 1.3, 82]],","[T.ly54o3 - 0.1, T.ly54o3 + 3.3, 'lily'], [T.ly54o3 + 3.3, T.js54o4 + 0.95, [2.6, 1.3, 82]],"),
 ("[T.ml54o1 + 0.5, T.js54o2, [-2.04, 3.05, 110.3]],","[T.ml54o1 + 0.5, T.js54o2, [-1.2, 5.6, 109]],"),
])
