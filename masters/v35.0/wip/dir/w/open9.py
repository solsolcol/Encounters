import os
T='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def edit(f,pairs):
    p=T+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    os.remove(p); open(p,'w',encoding='utf-8').write(s); print(f,len(pairs))
edit('z_shots.js',[
 ("wide: [[-1.5, 1.36, 94.8], [-1.3, 1.32, 95.6]], at: [[-1.6, 1.06, 98.9], [-1.6, 1.02, 98.9]], fov: [47, 27], to: { eye: [[-1.54, 1.34, 95.15], [-1.4, 1.3, 95.95]] },","wide: [[-1.5, 1.38, 94.62], [-1.3, 1.32, 95.6]], at: [[-1.6, 0.76, 98.9], [-1.6, 1.0, 98.9]], fov: [47, 27], to: { eye: [[-1.54, 1.36, 94.86], [-1.4, 1.3, 95.95]] },"),
 ("wide: [2.83, 1.5, 96.05], at: [1.48, 1.4, 97.0], fov: 56,","wide: [2.95, 1.5, 95.95], at: [1.65, 1.36, 96.89], fov: 56,"),
 ("to: { at: [[1.05, 1.28, 96.75], [0.75, 1.3, 96.9]] }, starts: 0.35, ends: 3.3, focus: 'zavier', out: ['desmond'], why: '\"This one my nephew.\": he is up, and comes to her, round behind Uncle Benny, and the lens goes with him: from the table he leaves, where two heads look after him, to her face: face to face, and he nods to her' },","to: { at: [[1.2, 1.28, 95.95], [1.05, 1.3, 96.2]] }, starts: 0.35, ends: 4.75, focus: 'zavier', out: ['desmond'], why: '\"This one my nephew.\": he is up, and comes, round behind Uncle Benny, and the lens goes with him: from the table he leaves, where two heads look after him, to her, face to face; he nods to her, and goes the two steps on to the boy' },"),
 ("{ t: O.ly54o2 + 4.25, wide:","{ t: O.ly54o2 + 4.85, wide:"),
 ("past the boy\\'s soft head to the kindest face of the film: the last two steps, and \"Welcome, Ryan.\"; and","past the boy\\'s soft head to the kindest face of the film: \"Welcome, Ryan.\"; and"),
 ("wide: [[1.78, 1.5, 95.75], [1.95, 1.48, 95.55]], at: [[0.86, 1.32, 100.6], [0.75, 1.34, 100.6]], fov: [27, 17], focus: 'jason', out: ['desmond', 'zavier', 'ryan'], why: '\"Don\\'t anyhow point, don\\'t anyhow say.\": past her shoulder, on whom it is said to: the grin goes;","wide: [[1.12, 1.45, 98.1], [1.2, 1.44, 97.95]], at: [[0.66, 1.36, 100.9], [0.4, 1.42, 100.9]], fov: [27, 16.5], focus: 'jason', out: ['desmond', 'zavier', 'ryan', 'lily'], why: '\"Don\\'t anyhow point, don\\'t anyhow say.\": on whom it is said to: the grin goes;"),
])
edit('c_zzahim.js',[
 ("[T.ly54o2 + 4.0, { cut: false, go: [[T.ly54o2 + 4.1, 0.74, 96.8], [T.ly54o2 + 4.95, 1.30, 95.95]] }], [T.ly54o2 + 5.05, { cut: false, x: 1.30, z: 95.95, ry: 1.03 }],","[T.ly54o2 + 3.9, { cut: false, go: [[T.ly54o2 + 3.95, 0.74, 96.8], [T.ly54o2 + 4.78, 1.30, 95.95]] }], [T.ly54o2 + 4.85, { x: 1.30, z: 95.95, ry: 1.03 }],"),
])
edit('c_yfilm.js',[("[3.65, 0.74, 96.8], [4.1, 0.74, 96.8], [4.95, 1.3, 95.95]],","[3.65, 0.74, 96.8], [3.95, 0.74, 96.8], [4.78, 1.3, 95.95]],")])
