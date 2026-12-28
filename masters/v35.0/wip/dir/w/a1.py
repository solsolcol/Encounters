p='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/z_shots.js'; s=open(p,encoding='utf-8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:110]); s=s.replace(a,b)
one("{ t: T.ry54A1 - 0.1, wide: BOY, at: [[10.95, 1.42, -19.25], [10.61, 1.4, -19.2]],","{ t: T.ry54A1 - 0.1, wide: BOY, at: [[10.95, 1.42, -19.25], [10.7, 1.4, -19.2]],")
one("two: ['desmond', 'jason'], eye: [11.4, 1.6, -11.4], cut: 'waist', only: 'desktop', key: UPLIT(-55, -18), out: ['ryan', 'zavier'],","two: ['desmond', 'jason'], eye: [11.4, 1.6, -11.4], cut: 'waist', only: 'desktop', key: UPLIT(-55, -18), out: ['ryan', 'zavier', 'ravi'],")
one("{ t: T.ds54A1 - 0.12, only: 'phone', face: 'desmond', eye: [11.35, 1.55, -10.9], size: 0.2, key: UPLIT(-25), out: ['ryan', 'zavier'],","{ t: T.ds54A1 - 0.12, only: 'phone', face: 'desmond', eye: [11.35, 1.55, -10.9], size: 0.2, key: UPLIT(-25), out: ['ryan', 'zavier', 'ravi'],")
i=s.index("        { t: T.walk, wide: [[11.35, 2.2, -1.2]"); j=s.index("        { t: T.zv54A4 + 7.6,",i)
s=s[:i]+"        { t: T.walk, wide: [[11.9, 1.5, 4.8], [11.9, 1.5, 5.2]], at: [[11.2, 1.2, -4.0], [11.0, 1.2, -4.0]], fov: [40, 29], to: { at: [[9.9, 0.98, 2.2], [10.0, 1.1, 2.2]], fov: [54, 36] }, starts: 2.8, ends: 10.2, focus: null, key: { at: [10.93, 6.2, 19.21], far: 3.2, color: LAMP, wide: 75 }, why: 'before them on the path home, standing still: they come, and pass us one after another, eyes on the ground; and last of all, between them and the tree, he and the boy. Nobody looks round: we do, and nothing comes' },\n"+s[j:]
one("{ t: T.zv54A7 - 0.2, wide: [[296.85, 1.5, 0.6], [297.4, 1.5, 0.6]], at: [[296.4, 1.34, -2.3], [296.2, 1.36, -1.6]], fov: [44, 34], to: { at: [[296.72, 1.32, -2.0], [296.3, 1.35, -1.65]] }, starts: [1.1, 0.4], ends: [3.7, 3.0], focus: 'ryan',","{ t: T.zv54A7 - 0.2, wide: [[297.0, 1.5, 0.8], [297.2, 1.5, 0.9]], at: [[296.22, 1.3, -2.9], [296.4, 1.3, -2.2]], fov: [46, 34], to: { at: [[297.2, 1.28, -1.9], [296.85, 1.3, -1.9]] }, starts: 1.2, ends: 4.4, focus: 'ryan',")
one("{ t: T.zv54A8 - 0.15, face: 'zavier', eye: ATDOOR, size: [0.19, 0.23], why: 'and he means it' },","{ t: T.zv54A8 - 0.15, over: 'ryan', on: 'zavier', size: [0.18, 0.21], out: ['lily'], why: 'and he means it: over the boy\\'s shoulder' },")
open(p,'w',encoding='utf-8').write(s); print('A mended')
