import os
T='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def edit(f,pairs):
    p=T+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:140]); s=s.replace(a,b)
    os.remove(p); open(p,'w',encoding='utf-8').write(s); print(f,len(pairs))
edit('z_shots.js',[
 ("only: 'phone', wide: [0.11, 1.36, 97.5], at: [1.89, 1.3, 96.59], fov: 38,","only: 'phone', wide: [0.5, 1.36, 98.0], at: [1.877, 1.3, 96.55], fov: 38,"),
 ("only: 'phone', wide: [1.22, 1.5, 95.0], at: [0.889, 1.12, 99.99], fov: 22, to: { at: [1.525, 1.5, 99.99], fov: 34 },","only: 'phone', wide: [1.25, 1.5, 95.0], at: [0.92, 1.16, 99.99], fov: 22, to: { at: [1.512, 1.5, 99.99], fov: 34 },"),
 ("wide: [0.395, 1.52, 102.33], at: [2.0, 1.36, 96.55], fov: 25,","wide: [0.395, 1.52, 102.33], at: [1.85, 1.36, 96.52], fov: 25,"),
 # ENDING A: the walk
])
p=T+'z_shots.js'; s=open(p,encoding='utf-8').read(); i=s.index("        { t: T.ds54A1 - 0.12, two: ['desmond', 'jason'],"); j=s.index("        { t: T.zv54A4 + 7.6, wide: [10.3, 1.2, -17.5]",i)
N=["        { t: T.ds54A1 - 0.12, wide: [[9.75, 1.52, -4.2], [9.75, 1.5, -4.2]], at: [[10.93, 1.12, -9.1], [11.1, 1.22, -9.1]], fov: [30, 19], to: { eye: [[9.35, 1.5, -1.4], [9.35, 1.48, -1.4]], at: [[10.12, 1.16, -5.0], [10.35, 1.24, -5.0]] }, starts: 1.2, ends: 4.1, focus: 'desmond', out: ['ravi'], key: { at: [10.93, 6.2, 19.21], far: 26, color: LAMP, wide: 40 }, why: '\"Come, come.\": the first to turn his back on it is the one who never wanted to see it: he comes away from the two of them and at the others, eyes on the ground, and herds them; and the lens goes before him, home' },",
"        { t: T.js54A1 - 0.3, with: 'zavier', from: 'before', far: [2.6, 2.7], aside: [-2.0, -2.0], up: -0.05, fov: [41, 25], x: [0.48, 0.3], focus: 'jason', rack: [[2.95, 'zavier']], out: ['desmond', 'benny', 'ravi', 'meiling', 'mala', 'rose', 'lily'], key: { at: [10.93, 6.2, 19.21], far: 22, color: LAMP, wide: 40 }, why: 'SAID WALKING: Jason, who waited for them, over his shoulder: \"What was it? You saw?\"; behind him the two it is asked of, and behind them the tree, getting smaller. \"Walk first.\"' },",
"        { t: T.zv54A4 - 0.1, wide: [11.1, 1.5, 9.4], at: [[10.45, 1.15, 2.2], [10.4, 1.2, 2.2]], fov: [40, 27], to: { at: [[9.7, 1.2, 6.2], [9.75, 1.24, 6.2]] }, starts: 2.6, ends: 6.2, focus: 'ryan', key: { at: [10.93, 6.2, 19.21], far: 13, color: LAMP, wide: 75 }, why: 'before them on the way home, standing still: they come, and pass us one after another, eyes on the ground; and last, between them and the tree, he and the boy. The boy\\'s head begins to go round to it; he only looks at him, and it comes back. They have gone by; nothing comes after them' },"]
s=s[:i]+'\n'.join(N)+'\n'+s[j:]
os.remove(p); open(p,'w',encoding='utf-8').write(s); print('A laid')
# the wordless sheets: a picture of six moments is two rows, never one row twice as wide (the wide screen's third sheet had been lost to it: MAIN's eleventh)
p='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/w/silent.py'; s=open(p,encoding='utf-8').read()
a="        while len(row)<3: row.append(np.full_like(row[0],70))"; assert s.count(a)==1
s=s.replace(a,"        if len(row)==6: extra=row[3:]; row=row[:3]\n        else: extra=None\n"+a)
a="        tiles.append(np.hstack([c for r in row for c in (r,np.full((row[0].shape[0],4,3),18,np.uint8))][:-1]))"; assert s.count(a)==1
s=s.replace(a,a+"\n        if extra: tiles.append(np.hstack([c for r in extra for c in (r,np.full((extra[0].shape[0],4,3),18,np.uint8))][:-1]))")
open(p,'w',encoding='utf-8').write(s); print('sheets mended')
