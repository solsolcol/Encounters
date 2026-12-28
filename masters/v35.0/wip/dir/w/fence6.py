import os
T='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def edit(f,pairs):
    p=T+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    os.remove(p); open(p,'w',encoding='utf-8').write(s); print(f,len(pairs))
edit('a_head.js',[("hemi: [0x9098b0, 0x1c1b1a, 0.44], key: [0x9aa4c4, 0.30, -1.6, 3.0, -0.4], fill: [0x4a5068, 0.22] });","hemi: [0x9098b0, 0x24231f, 0.80], key: [0x9aa4c4, 0.50, -1.6, 3.0, -0.4], fill: [0x4a5068, 0.36] });")])
edit('c_yfilm.js',[
 ("Math.min(1, 40 / (far * far)), Math.min(4.5, 0.7 + 0.34 * far));","Math.min(1, 140 / (far * far)), Math.min(4.5, 0.8 + 0.30 * far));"),
 ("[T.js54f2 + 1.05, up], [T.js54f2 + 1.35, up], [T.ly54f1 + 0.1, wall],","[T.js54f2 + 0.95, up], [T.js54f2 + 1.75, up], [T.ly54f1 + 0.1, wall],"),
])
edit('z_shots.js',[
 ("at: [-24.5, 11.5, -160.2], fov: [13, 8.5], to: { at: [-22.75, 12.0, -157.45] }, starts: 0.1, ends: 1.5, key: { at: [-1.2, 1.35, -173.2], far: 40, wide: 6, color: PHONE },","at: [-25.0, 10.9, -161.4], fov: [13, 8.5], to: { at: [-23.2, 11.2, -158.4] }, starts: 0.1, ends: 1.5, key: { at: [-1.2, 1.35, -173.2], far: 40, wide: 6, k: 2.4, color: PHONE },"),
 ("fov: [44, 28], key: UPLIT(-30, 2), focus: 'zavier',","fov: [44, 28], key: Object.assign({}, HOMELAMP, { far: 9, wide: 50, k: 1.6 }), focus: 'zavier',"),
])
