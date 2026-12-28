import os
T='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def edit(f,pairs):
    p=T+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    os.remove(p); open(p,'w',encoding='utf-8').write(s); print(f,len(pairs))
edit('z_shots.js',[
 ("at: [[-0.95, 1.2, 98.6], [-0.3, 1.25, 98.6]], fov: [44, 28], to: { at: [[1.2, 1.28, 95.95], [1.05, 1.3, 96.2]] }, starts: 0.35, ends: 4.75,","at: [[-0.95, 1.2, 99.6], [-0.75, 1.25, 99.6]], fov: [44, 28], to: { at: [[1.3, 1.28, 95.95], [1.2, 1.3, 96.1]] }, starts: -0.8, ends: 4.2,"),
 ("wide: [[3.05, 1.56, 96.72], [3.3, 1.55, 96.85]], at: [[1.35, 1.44, 96.12], [1.35, 1.42, 96.2]], fov: [46, 28],","wide: [[3.05, 1.56, 96.66], [3.3, 1.55, 96.72]], at: [[1.35, 1.42, 96.26], [1.35, 1.42, 96.14]], fov: [52, 28],"),
 ("at: [0.45, 1.36, 88.0], fov: 38, to: { eye: [0.32, 1.78, 102.7] }, why:","at: [0.45, 1.36, 88.0], fov: 38, to: { eye: [0.32, 1.78, 102.7] }, out: ['mala', 'ravi'], why:"),
 ("fov: 13.6, focus: 'desmond', why:","fov: 13.6, focus: 'desmond', out: ['zavier'], why:"),
])
edit('c_yfilm.js',[
 ("['desmond', S9('js54o1', 0.5), S9('js54o1', 3.2), 'jason'] ])","['desmond', S9('js54o1', 0.5), S9('js54o1', 3.2), 'jason'], ['jason', S9('ly54o3', 0.35), S9('ly54o3', 7.2), 'lily'] ])"),
])
