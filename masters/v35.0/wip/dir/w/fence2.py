p='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/z_shots.js'; s=open(p,encoding='utf-8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:110]); s=s.replace(a,b)
one("wide: [FN_(-10.9, -0.3, 1.45), FN_(-11.2, -1.3, 1.45)], at: [FN_(-8.03, 0.58, 1.22), FN_(-7.55, 0.33, 1.3)], fov: [42, 29],","wide: [FN_(-12.6, -1.0, 1.48), FN_(-11.2, -1.3, 1.45)], at: [FN_(-8.6, 0.3, 1.2), FN_(-7.55, 0.33, 1.3)], fov: [46, 29],")
one("wide: [FN_(-4.1, -1.45, 1.36), FN_(-5.7, -2.0, 1.34)], at: [FN_(-5.75, 0.5, 1.4), FN_(-5.72, 0.5, 1.42)], fov: [31, 21],","wide: [FN_(-3.7, -1.95, 1.4), FN_(-5.7, -2.0, 1.34)], at: [FN_(-5.7, 0.48, 1.32), FN_(-5.72, 0.5, 1.42)], fov: [39, 21],")
one("wide: [-22.9, 13.7, -157.7], at: [-0.2, 0.4, -172.3], fov: [30, 20],","wide: [-22.9, 13.7, -157.7], at: [[-0.2, 0.2, -172.3], [-0.2, 0.4, -172.3]], fov: [40, 20],")
i=s.index("        { t: F.js54f3 - 0.15, only: 'desktop',"); j=s.index("        { t: F.ds54f1 - 0.15,")
s=s[:i]+"        { t: F.js54f3 - 0.15, wide: [FN_(-2.95, -2.6, 1.42), FN_(-2.95, -1.75, 1.36)], at: [FN_(-2.97, 0.72, 1.3), FN_(-2.97, 0.7, 1.4)], fov: [45, 22], key: UPLIT(-28), focus: 'jason', why: 'one way to take it: he laughs at it, to her' },\n"+s[j:]
open(p,'w',encoding='utf-8').write(s); print('fence frames mended')
