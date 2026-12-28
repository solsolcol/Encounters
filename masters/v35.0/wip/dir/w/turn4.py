import os
T='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def edit(f,pairs):
    p=T+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:140]); s=s.replace(a,b)
    os.remove(p); open(p,'w',encoding='utf-8').write(s); print(f,len(pairs))
edit('z_shots.js',[
 ("        { t: T.ry54t1 - 0.15, eyes: true, why: 'what he sees: the boy\\'s back on the path under the great limb: it is said without a face; then, the chapter\\'s own cut, from above, through the leaves' },",
  "        { t: T.ry54t1 - 0.15, eyes: true, why: 'what he sees: the boy\\'s back on the path under the great limb: it is said without a face' },\n        { t: T.above, wide: [9.62, 5.2, -22.4], at: [11.02, 1.34, -19.5], fov: [25, 16], hand: 0, focus: 'ryan', why: 'FROM WHERE IT SITS: the chapter\\'s own cut from above; and his face is lifted to us. Nothing moves' },"),
 ("key: Object.assign({}, HOMELAMP, { far: 22, wide: 50 }), focus: 'zavier',","key: Object.assign({}, HOMELAMP, { far: 22, wide: 50, k: 2.4 }), focus: 'zavier',"),
])
edit('c_zzface.js',[("fence: { ryan: [['js54f2', 0.9, 'js54f3', 0.4, HELD54, 0.7, 0.9],","turn: { ryan: [['ry54t1', 0.2, 'stop', 1.6, HELD54, 0.7, 0.6]] }, fence: { ryan: [['js54f2', 0.9, 'js54f3', 0.4, HELD54, 0.7, 0.9],")])
