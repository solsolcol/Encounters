import os
p='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/z_shots.js'; s=open(p,encoding='utf-8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:110]); s=s.replace(a,b)
one("const ALTAR = { wide: [295.98, 1.36, 1.6], at: [[296.12, 1.3, 0.35], [296.26, 1.32, 0.35]], fov: [62, 40],","const ALTAR = { wide: [295.98, 1.36, 1.6], at: [[296.19, 1.3, 0.35], [296.26, 1.41, 0.35]], fov: [62, 40],")
one("{ t: T.zv54A8 - 0.15, over: 'ryan', on: 'zavier', size: [0.18, 0.21], out: ['lily'], why: 'and he means it: over the boy\\'s shoulder' },","{ t: T.zv54A8 - 0.15, only: 'desktop', over: 'ryan', on: 'zavier', size: 0.21, out: ['lily'], why: 'and he means it: past the boy, who stands before him' },\n        { t: T.zv54A8 - 0.15, only: 'phone', face: 'zavier', eye: [297.2, 1.52, -2.05], size: 0.2, out: ['lily', 'ryan'], why: 'and he means it' },")
one("{ t: T.zv54A13 - 0.3, wide: [300.3, 1.5, -2.2], at: [[299.0, 1.2, 1.4], [299.1, 1.25, 1.4]], fov: [60, 36],","{ t: T.zv54A13 - 0.3, wide: [[298.5, 1.55, -2.5], [300.3, 1.5, -2.2]], at: [[299.86, 1.22, 1.9], [299.1, 1.25, 1.4]], fov: [48, 36],")
os.remove(p); open(p,'w',encoding='utf-8').write(s); print('A mended again')
